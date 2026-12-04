using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Data;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Services.Blocking;
using GenHTTP.Lambda.Services.Deployment;
using GenHTTP.Lambda.Services.Meta.Model;
using GenHTTP.Lambda.Services.Settings;

using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Services.Meta;

/// <summary>
/// Blocks and unblocks lambdas on behalf of the operator, taking their active
/// deployments and feature previews offline and reporting recent editor addresses.
/// </summary>
public sealed class LambdaBlocking(IDbContextFactory<LambdaDbContext> databases, IDeploymentService deployments, LambdaOptions options,
                                   ILimitsService limits, IAddressBlocks blocks, LambdaHistory history, LambdaDescriber describer,
                                   EditorAddresses editors, LambdaTurns turns, ILogger<LambdaBlocking> logger)
    : ILambdaBlocking
{

    /// <summary>
    /// How long the operator's note on a block may be.
    /// </summary>
    private const int MaxBlockReason = 500;

    #region Functionality

    /// <remarks>
    /// Without a cancellation token: a block half written would leave the
    /// lambda frozen and its drafts online, or the other way round.
    /// </remarks>
    public async ValueTask<LambdaInfo> BlockAsync(string privateKey, string? reason, IReadOnlyList<string> addresses)
    {
        foreach (var address in addresses)
        {
            NetworkAddress.ReadBlockable(address, options.UnblockableNetworks);
        }

        var blocked = await BlockAsync(privateKey, reason);

        if (addresses.Count > 0)
        {
            await blocks.BlockAsync(addresses, reason, blocked.PublicKey);
        }

        return blocked;
    }

    public async ValueTask<LambdaInfo> BlockAsync(string privateKey, string? reason)
    {
        await using var database = await databases.CreateDbContextAsync();

        var (lambda, held) = await turns.TakeAsync(database, privateKey);

        using var turn = held;

        var policy = limits.PolicyOf(lambda.Tier);

        // the installation's own: a demo nobody else can change, a system
        // lambda the platform depends on - which an operator who means to
        // stop it moves to another tier first, as a decision of its own
        if (!policy.Blockable)
        {
            throw LambdaException.Forbidden(policy.ReadOnly
                ? $"'{lambda.PublicKey}' is a demo, which the installation keeps and nobody else can change: there is nothing to block."
                : $"'{lambda.PublicKey}' is in the tier '{policy.Name}', which the platform depends on and which cannot be blocked. Move it to another tier first to block it.");
        }

        var now = DateTime.UtcNow;

        // blocked again: since when stays, the reason is the newest
        lambda.Blocked ??= now;
        lambda.BlockReason = VersionInput.Tidy(reason, MaxBlockReason);

        if (lambda.ActiveVersion != null)
        {
            lambda.ActiveVersion = null;
            lambda.Deployed = null;

            await history.CloseAsync(database, lambda.Id, now, ActivationEnding.Admin);

            await history.RecordAsync(database, lambda, LambdaEvent.Undeployed);
        }

        // its drafts run its code as well, at addresses of their own
        foreach (var feature in await database.Features.Where(f => f.LambdaId == lambda.Id && f.Previewed != null).ToListAsync())
        {
            feature.Previewed = null;
            feature.Modified = now;
        }

        await database.SaveChangesAsync();

        deployments.EvictAll(lambda.Id);

        logger.LogInformation("Blocked lambda {Lambda} #{LambdaId}", lambda.PublicKey, lambda.Id);

        return await describer.DescribeAsync(database, lambda);
    }

    public async ValueTask<LambdaInfo> UnblockAsync(string privateKey, CancellationToken cancellation = default)
    {
        await using var database = await databases.CreateDbContextAsync(cancellation);

        var (lambda, held) = await turns.TakeAsync(database, privateKey, cancellation);

        using var turn = held;

        if (lambda.Blocked != null)
        {
            lambda.Blocked = null;
            lambda.BlockReason = null;

            // the time it was blocked does not count against a sandbox lambda:
            // it gets the whole of its time again from here
            lambda.Modified = DateTime.UtcNow;

            await database.SaveChangesAsync(cancellation);

            logger.LogInformation("Unblocked lambda {Lambda} #{LambdaId}", lambda.PublicKey, lambda.Id);
        }

        return await describer.DescribeAsync(database, lambda, CancellationToken.None);
    }

    public async ValueTask<IReadOnlyList<EditorAddress>> GetEditorAddressesAsync(string privateKey, CancellationToken cancellation = default)
    {
        await using var database = await databases.CreateDbContextAsync(cancellation);

        var lambda = await LambdaGuard.RequireAsync(database, privateKey, cancellation);

        return await editors.OfAsync(database, lambda.Id, cancellation);
    }

    #endregion

}
