using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Data;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Integrations.Logging;
using GenHTTP.Lambda.Services.Agents;
using GenHTTP.Lambda.Services.Connectivity;
using GenHTTP.Lambda.Services.Data;
using GenHTTP.Lambda.Services.Deployment;
using GenHTTP.Lambda.Services.Deployment.Model;
using GenHTTP.Lambda.Services.Diagnostics;
using GenHTTP.Lambda.Services.Logging;
using GenHTTP.Lambda.Services.Meta.Model;
using GenHTTP.Lambda.Services.Settings;
using GenHTTP.Lambda.Services.Storage;

using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Services.Meta;

/// <summary>
/// Manages versions, compilation checks, deployments, activation history and
/// version facts of lambdas.
/// </summary>
public sealed class LambdaVersioning(IDbContextFactory<LambdaDbContext> databases, IStorageService storage, IDeploymentService deployments,
                                     LambdaOptions options, ILimitsService limits, ILogService log, LambdaHistory history, LambdaDescriber describer,
                                     VersionFactsCache facts, LambdaTurns turns, IAgentJournal journal, ILogger<LambdaVersioning> logger)
    : ILambdaVersioning
{

    #region Reading

    public async ValueTask<IReadOnlyList<LambdaVersionInfo>> GetVersionsAsync(string privateKey, CancellationToken cancellation = default)
    {
        await using var database = await databases.CreateDbContextAsync(cancellation);

        var lambda = await LambdaGuard.RequireAsync(database, privateKey, cancellation);

        var rows = await database.Deployments.AsNoTracking()
                                 .Where(d => d.LambdaId == lambda.Id)
                                 .OrderByDescending(d => d.Version)
                                 .Select(d => new { d.Version, d.Created, d.Specification, d.Change, d.Origin, d.Writer, d.AgentOptions, d.AgentModel, d.AgentEffort })
                                 .ToListAsync(cancellation);

        return [.. rows.Select(d =>
        {
            var authorOptions = AuthorOptions(d.Writer, d.AgentOptions, d.AgentModel, d.AgentEffort);

            return new LambdaVersionInfo(d.Version, d.Created, d.Specification, d.Change, VersionOriginNames.Name(d.Origin), VersionWriterNames.Name(d.Writer),
                                         authorOptions?.GetValueOrDefault(AgentModelNames.ModelOption), authorOptions?.GetValueOrDefault(AgentModelNames.EffortOption), authorOptions);
        })];
    }

    public async ValueTask<LambdaVersionContent> GetVersionAsync(string privateKey, int version, CancellationToken cancellation = default)
    {
        await using var database = await databases.CreateDbContextAsync(cancellation);

        var lambda = await LambdaGuard.RequireAsync(database, privateKey, cancellation);

        var deployment = await database.Deployments.AsNoTracking()
                                       .FirstOrDefaultAsync(d => d.LambdaId == lambda.Id && d.Version == version, cancellation)
                      ?? throw LambdaException.NotFound($"Version {version} does not exist.");

        var files = storage.Read(lambda.Id, version)
                 ?? throw LambdaException.NotFound($"The code of version {version} is no longer available.");

        return new LambdaVersionContent(deployment.Version, deployment.Created, files, deployment.Specification, deployment.Change, VersionOriginNames.Name(deployment.Origin),
                                        VersionWriterNames.Name(deployment.Writer), Author(deployment)?.GetValueOrDefault(AgentModelNames.ModelOption),
                                        Author(deployment)?.GetValueOrDefault(AgentModelNames.EffortOption), Author(deployment));
    }

    public async ValueTask<IReadOnlyList<VersionFile>> GetLatestFilesAsync(string privateKey, CancellationToken cancellation = default)
    {
        await using var database = await databases.CreateDbContextAsync(cancellation);

        var lambda = await LambdaGuard.RequireAsync(database, privateKey, cancellation);

        var latest = await database.Deployments.AsNoTracking()
                                   .Where(d => d.LambdaId == lambda.Id)
                                   .MaxAsync(d => (int?)d.Version, cancellation);

        if (latest is not { } version)
        {
            return [];
        }

        return storage.Read(lambda.Id, version)
            ?? throw LambdaException.NotFound($"The code of version {version} is no longer available.");
    }

    public async ValueTask<IReadOnlyList<LambdaActivation>> GetActivationsAsync(string privateKey, CancellationToken cancellation = default)
    {
        await using var database = await databases.CreateDbContextAsync(cancellation);

        var lambda = await LambdaGuard.RequireAsync(database, privateKey, cancellation);

        return await database.Activations.AsNoTracking()
                             .Where(a => a.LambdaId == lambda.Id)
                             .OrderByDescending(a => a.Started)
                             .ThenByDescending(a => a.Id)
                             .Select(a => new LambdaActivation(a.Version, a.Started, VersionOriginNames.Name(a.Origin), a.Ended, ActivationEndingNames.Name(a.EndedBy)))
                             .ToListAsync(cancellation);
    }

    public VersionFacts GetFacts(long lambdaId, int? version) => facts.Of(lambdaId, version);

    #endregion

    #region Editing and deploying

    /// <remarks>
    /// Kept before the lambda's turn is taken, and written once it is: what a
    /// version holds that the lambda does not keep yet can be a hundred
    /// megabytes, which a save of the same lambda would otherwise wait for
    /// (see <see cref="LambdaTurns"/>). What would be refused is refused before
    /// anything is kept, and checked again in the turn.
    /// </remarks>
    public async ValueTask<LambdaVersionInfo> SaveAsync(string privateKey, IReadOnlyList<VersionFile> files, VersionNote? note = null, int? after = null,
                                                        CancellationToken cancellation = default)
    {
        VersionInput.Validate(files);

        note ??= new VersionNote(Origin: VersionOrigin.Api);

        long id;

        await using (var database = await databases.CreateDbContextAsync(cancellation))
        {
            var lambda = await LambdaGuard.RequireAsync(database, privateKey, cancellation);

            LambdaGuard.EnsureEditable(lambda, limits.PolicyOf(lambda.Tier), note.Origin);

            VersionInput.ValidateAllowance(files, lambda.Tier, limits);

            id = lambda.Id;
        }

        var kept = await storage.KeepAsync(id, files, cancellation);

        await using var context = await databases.CreateDbContextAsync(cancellation);

        var (locked, held) = await turns.TakeAsync(context, privateKey, cancellation);

        using var turn = held;

        LambdaGuard.EnsureEditable(locked, limits.PolicyOf(locked.Tier), note.Origin);

        if (after is { } expected)
        {
            var newest = await context.Deployments.Where(d => d.LambdaId == locked.Id)
                                      .MaxAsync(d => (int?)d.Version, cancellation);

            if (newest != expected)
            {
                throw LambdaException.Conflict($"Version {newest} was saved in the meantime; this was meant to follow version {expected}.");
            }
        }

        // moved to another tier meanwhile, perhaps
        VersionInput.ValidateAllowance(kept, locked.Tier, limits);

        // written whoever cancels from here on (see LambdaHistory)
        var version = await history.AppendAsync(context, locked, kept, DateTime.UtcNow, note);

        logger.LogInformation("Saved lambda #{LambdaId} version {Version}", locked.Id, version.Version);

        // a merge records itself, for whoever merged - not for whoever wrote the feature
        if (!note.Merged)
        {
            await journal.RecordAsync(note.Author, new AgentEffect(AgentEffectKind.Saved, locked.Id, version.Version), CancellationToken.None);
        }

        return version;
    }

    public async ValueTask<CompilationOutcome> CheckAsync(string privateKey, IReadOnlyList<VersionFile> files, CancellationToken cancellation = default)
    {
        VersionInput.Validate(files);

        long id;

        BuildSettings settings;

        await using (var database = await databases.CreateDbContextAsync(cancellation))
        {
            var lambda = await LambdaGuard.RequireAsync(database, privateKey, cancellation);

            VersionInput.ValidateAllowance(files, lambda.Tier, limits);

            (id, settings) = (lambda.Id, await SettingsOfAsync(database, lambda, cancellation));
        }

        return await deployments.ValidateAsync(files, id, settings, cancellation);
    }

    /// <remarks>
    /// Compiled before the lambda's turn is taken, and written once it is:
    /// compiling takes seconds, which a save of the same lambda would wait
    /// for (see <see cref="LambdaTurns"/>). Two deployments of one lambda can
    /// therefore finish in either order. What is served stays what the
    /// database says is online all the same, because a request compares the
    /// build it finds with the version online and builds again where they
    /// differ.
    /// </remarks>
    public async ValueTask<DeploymentResult> DeployAsync(string privateKey, int? version, VersionOrigin? origin = null, VersionAuthor? author = null,
                                                         CancellationToken cancellation = default)
    {
        long id;

        string publicKey;

        int target;

        BuildSettings settings;

        await using (var database = await databases.CreateDbContextAsync(cancellation))
        {
            var lambda = await LambdaGuard.RequireAsync(database, privateKey, cancellation);

            LambdaGuard.EnsureEditable(lambda, limits.PolicyOf(lambda.Tier), origin);

            target = version ?? await database.Deployments.Where(d => d.LambdaId == lambda.Id)
                                              .MaxAsync(d => (int?)d.Version, cancellation)
                  ?? throw LambdaException.Invalid("There is nothing to deploy yet, save the code first.");

            if (!await database.Deployments.AnyAsync(d => d.LambdaId == lambda.Id && d.Version == target, cancellation))
            {
                throw LambdaException.NotFound($"Version {target} does not exist.");
            }

            (id, publicKey, settings) = (lambda.Id, lambda.PublicKey, await SettingsOfAsync(database, lambda, cancellation));
        }

        /*
         * Under the lambda's own name, because activating it runs its code:
         * everything outside the handler it returns happens once, here, and a
         * print from there is how somebody watches their own start up. A
         * request would carry this mark on its own - the concern that serves
         * one sets it - but a deployment is not a request.
         */
        CompilationOutcome outcome;

        using (options.CaptureLambdaOutput
               ? LambdaOutput.Enter(new OutputScope(log, options.MaxOutputLines, new LogLambda(id, publicKey)))
               : null)
        {
            outcome = await deployments.ActivateAsync(id, target, settings, cancellation);
        }

        return await ActivatedAsync(privateKey, target, origin, outcome, author);
    }

    /// <summary>
    /// Writes down what a deployment came to, in the lambda's turn.
    /// </summary>
    /// <remarks>
    /// Without a cancellation token: what was built is written down once it
    /// was, or the version online and what serves it would differ.
    /// </remarks>
    private async ValueTask<DeploymentResult> ActivatedAsync(string privateKey, int target, VersionOrigin? origin, CompilationOutcome outcome, VersionAuthor? author)
    {
        await using var database = await databases.CreateDbContextAsync();

        var (lambda, held) = await turns.TakeAsync(database, privateKey);

        using var turn = held;

        // blocked while it was being compiled: what was built never goes online
        if (lambda.Blocked != null)
        {
            deployments.Evict(lambda.Id);

            LambdaGuard.EnsureUnblocked(lambda);
        }

        if (!outcome.Success)
        {
            logger.LogInformation("Rejected deployment of lambda #{LambdaId} errors {Count}", lambda.Id, outcome.Diagnostics.Count);

            return new DeploymentResult(false, await describer.DescribeAsync(database, lambda), outcome.Diagnostics);
        }

        // pruned while it was being compiled, by saves landing in between
        if (!await database.Deployments.AnyAsync(d => d.LambdaId == lambda.Id && d.Version == target))
        {
            throw LambdaException.NotFound($"Version {target} does not exist anymore.");
        }

        var now = DateTime.UtcNow;

        lambda.ActiveVersion = target;
        lambda.Deployed = now;
        lambda.Modified = now;

        await history.ActivateAsync(database, lambda.Id, target, now, origin ?? VersionOrigin.Api);

        await history.RecordAsync(database, lambda, LambdaEvent.Deployed);

        await database.SaveChangesAsync();

        await history.PruneActivationsAsync(database, lambda.Id);

        await journal.RecordAsync(author, new AgentEffect(AgentEffectKind.Deployed, lambda.Id, target), CancellationToken.None);

        return new DeploymentResult(true, await describer.DescribeAsync(database, lambda), outcome.Diagnostics);
    }

    /// <remarks>
    /// Without a cancellation token: what is let go of is written down whoever
    /// leaves, so the lambda is not left online with nothing serving it.
    /// </remarks>
    public async ValueTask<LambdaInfo> UndeployAsync(string privateKey, ActivationEnding? endedBy = null)
    {
        await using var database = await databases.CreateDbContextAsync();

        var (lambda, held) = await turns.TakeAsync(database, privateKey);

        using var turn = held;

        LambdaGuard.EnsureEditable(lambda, limits.PolicyOf(lambda.Tier), endedBy == ActivationEnding.Admin ? VersionOrigin.Admin : null);

        if (lambda.ActiveVersion != null)
        {
            lambda.ActiveVersion = null;
            lambda.Deployed = null;

            await history.CloseAsync(database, lambda.Id, DateTime.UtcNow, endedBy ?? ActivationEnding.Stopped);

            await history.RecordAsync(database, lambda, LambdaEvent.Undeployed);

            await database.SaveChangesAsync();

            deployments.Evict(lambda.Id);

            logger.LogInformation("Undeployed lambda {Lambda} #{LambdaId}", lambda.PublicKey, lambda.Id);
        }

        return await describer.DescribeAsync(database, lambda);
    }

    #endregion

    #region Helpers

    /// <summary>
    /// The options the agent wrote a version on, where it wrote it: those
    /// stored with it, or the model and effort stored before.
    /// </summary>
    private static IReadOnlyDictionary<string, string>? AuthorOptions(VersionWriter? writer, string? stored, AgentModel? model, AgentEffort? effort)
        => writer == null ? null : StoredOptions.Of(stored, model, effort) is { Count: > 0 } options ? options : null;

    private static IReadOnlyDictionary<string, string>? Author(DeploymentEntity deployment)
        => AuthorOptions(deployment.Writer, deployment.AgentOptions, deployment.AgentModel, deployment.AgentEffort);

    /// <summary>
    /// What the lambda is compiled with: whether it has a workspace, and
    /// whether it may connect to other servers.
    /// </summary>
    private async ValueTask<BuildSettings> SettingsOfAsync(LambdaDbContext database, LambdaEntity lambda, CancellationToken cancellation)
        => new(await DataSwitches.IsEnabledAsync(database, lambda.Id, DataKinds.Workspace, cancellation),
               ConnectivityRule.Allows(limits.PolicyOf(lambda.Tier), lambda.Connectivity));

    #endregion

}
