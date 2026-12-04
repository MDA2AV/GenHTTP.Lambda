using System.Collections.Concurrent;

using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Data;
using GenHTTP.Lambda.Integrations.Logging;
using GenHTTP.Lambda.Services.Connectivity;
using GenHTTP.Lambda.Services.Data;
using GenHTTP.Lambda.Services.Deployment;
using GenHTTP.Lambda.Services.Deployment.Model;
using GenHTTP.Lambda.Services.Diagnostics;
using GenHTTP.Lambda.Services.Logging;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Services.Meta.Model;
using GenHTTP.Lambda.Services.Settings;

using Microsoft.EntityFrameworkCore;

namespace GenHTTP.Lambda.Services.Features;

/// <summary>
/// Resolves, numbers, compiles and evicts the previews of features.
/// </summary>
/// <remarks>
/// Previews are served on the hot request path like deployed lambdas, so
/// resolution is cached against <see cref="DatabaseChanges"/> rather than
/// querying on every request. Build stamps are handed out monotonically per
/// feature so two concurrent deployments never share a number, and removed
/// when a feature is merged, deleted or swept so memory stays bounded.
/// </remarks>
public sealed class FeaturePreview(IDbContextFactory<LambdaDbContext> databases, IDeploymentService deployments, ILimitsService limits,
                                   LambdaOptions options, ILogService log, DatabaseChanges changes)
{

    /// <summary>
    /// The previews being served, by their key, see <see cref="ResolutionCache{TKey}"/>.
    /// </summary>
    private readonly ResolutionCache<string> _previews = new(changes);

    private Func<string, ValueTask<ResolvedLambda?>>? _previewLoader;

    /// <summary>
    /// The builds of previews handed out, so two deployments of one preview
    /// under way at once are never given the same number.
    /// </summary>
    private readonly ConcurrentDictionary<long, int> _stamps = [];

    #region Resolution

    /// <summary>
    /// The preview a request to <c>/features/{key}/</c> is for, if it is online.
    /// </summary>
    public ValueTask<ResolvedLambda?> ResolveAsync(string key)
    {
        // anything that is not one of our keys is answered without asking
        // the database or taking room in the cache, since every request to
        // /features/ is asked about
        if (!IsKey(key))
        {
            return ValueTask.FromResult<ResolvedLambda?>(null);
        }

        return _previews.ResolveAsync(key, PreviewLoader);
    }

    /// <summary>
    /// Whether a key is one this service could have handed out: 32 lower case
    /// hexadecimal digits.
    /// </summary>
    internal static bool IsKey(string? key)
        => key is { Length: 32 } && key.All(c => c is >= '0' and <= '9' or >= 'a' and <= 'f');

    /// <summary>
    /// What the previews are loaded with, made once rather than on every
    /// request to one.
    /// </summary>
    private Func<string, ValueTask<ResolvedLambda?>> PreviewLoader => _previewLoader ??= LoadAsync;

    /// <summary>
    /// Reads the preview of a feature, like the lambdas it stands beside.
    /// </summary>
    private async ValueTask<ResolvedLambda?> LoadAsync(string key)
    {
        await using var database = await databases.CreateDbContextAsync();

        var found = await database.Features.AsNoTracking()
                                  .Where(f => f.Key == key && f.Previewed != null)
                                  .Join(database.Lambdas, f => f.LambdaId, l => l.Id, (f, l) => new { Feature = f, Lambda = l })
                                  .FirstOrDefaultAsync();

        // blocking takes the previews offline; this is for one that was put
        // online at the very moment the lambda was blocked
        if (found == null || found.Lambda.Blocked != null)
        {
            return null;
        }

        var workspace = await DataSwitches.IsEnabledAsync(database, found.Lambda.Id, DataKinds.Workspace);

        // built as the lambda is, so a preview may connect where the lambda
        // may - and is not built again on its first request for being told
        // otherwise than its deployment was
        return new ResolvedLambda(found.Lambda.Id, found.Lambda.PublicKey, found.Lambda.Tier, found.Feature.BaseVersion,
                                  found.Feature.Previewed!.Value, workspace,
                                  new ResolvedFeature(found.Feature.Id, found.Feature.Key, found.Feature.Preview),
                                  Connectivity: ConnectivityRule.Allows(limits.PolicyOf(found.Lambda.Tier), found.Lambda.Connectivity));
    }

    #endregion

    #region Building and stamps

    /// <summary>
    /// Hands out the next build stamp for a feature, higher than both its
    /// last recorded preview and any deployment already under way.
    /// </summary>
    public int NextStamp(long featureId, int currentPreview)
        => _stamps.AddOrUpdate(featureId, currentPreview + 1, (_, last) => Math.Max(last, currentPreview) + 1);

    /// <summary>
    /// Compiles and prepares the preview handler for a feature, capturing
    /// anything its startup prints under the feature's log scope.
    /// </summary>
    public async ValueTask<CompilationOutcome> BuildAsync(long lambdaId, long featureId, string publicKey, int stamp, IReadOnlyList<VersionFile> files,
                                                          BuildSettings settings, CancellationToken cancellation = default)
    {
        // under the feature's name, like a deployment of the lambda is under
        // the lambda's: building the preview runs its code, and what that
        // prints belongs with the feature
        using (options.CaptureLambdaOutput
               ? LambdaOutput.Enter(new OutputScope(log, options.MaxOutputLines, new LogLambda(lambdaId, publicKey, featureId)))
               : null)
        {
            return await deployments.PreviewAsync(lambdaId, featureId, stamp, files, settings, cancellation);
        }
    }

    /// <summary>
    /// Evicts the cached handler of a feature's preview.
    /// </summary>
    public void Evict(long lambdaId, long featureId) => deployments.EvictPreview(lambdaId, featureId);

    /// <summary>
    /// Evicts a feature's preview handler and forgets its stamp counter once
    /// the feature itself is gone.
    /// </summary>
    public void Forget(long lambdaId, long featureId)
    {
        deployments.EvictPreview(lambdaId, featureId);

        _stamps.TryRemove(featureId, out _);
    }

    /// <summary>
    /// Removes the stamp counter of a feature that no longer exists.
    /// </summary>
    public void ForgetStamp(long featureId) => _stamps.TryRemove(featureId, out _);

    /// <summary>
    /// Snapshot of feature ids currently tracked in the stamp table, taken
    /// before querying the database during maintenance so a brand-new feature
    /// created concurrently is never pruned.
    /// </summary>
    public IReadOnlyList<long> TrackedStamps() => [.. _stamps.Keys];

    #endregion

}
