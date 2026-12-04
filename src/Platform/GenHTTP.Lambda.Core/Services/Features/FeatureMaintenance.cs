using GenHTTP.Lambda.Data;
using GenHTTP.Lambda.Services.Settings;
using GenHTTP.Lambda.Services.Storage;

using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Services.Features;

/// <summary>
/// Periodic maintenance for features: takes idle sandbox previews offline and
/// sweeps files, data copies and stamps left behind by deleted features.
/// </summary>
public sealed class FeatureMaintenance(IDbContextFactory<LambdaDbContext> databases, IStorageService storage, ILimitsService limits,
                                       FeatureDataCopier copier, FeaturePreview preview, ILogger<FeatureMaintenance> logger)
{

    #region Functionality

    /// <summary>
    /// Takes the previews of sandbox lambdas offline once their feature was left
    /// alone for as long as a deployment of the lambda itself would be.
    /// </summary>
    public async ValueTask<int> RunAsync(DateTime now, CancellationToken cancellation = default)
    {
        await using var database = await databases.CreateDbContextAsync(cancellation);

        var quiet = now - limits.Get().OfflineAfter;

        // the same rule the lambda's own deployment lives by: online while
        // somebody works on it, offline once nobody has for the whole window
        // - in a tier that is not kept while unused, and never counted from
        // before the lambda moved into it
        var expiring = limits.TiersWhere(p => p.ExpiresWhenUnused);

        var stale = await database.Features.AsNoTracking()
                                  .Where(f => f.Previewed != null && f.Modified < quiet && expiring.Contains(f.Lambda!.Tier)
                                              && (f.Lambda.TierChanged == null || f.Lambda.TierChanged < quiet))
                                  .Select(f => new { f.Id, f.LambdaId })
                                  .ToListAsync(cancellation);

        if (stale.Count == 0)
        {
            return 0;
        }

        var ids = stale.Select(f => f.Id).ToList();

        // asked again as it is written, so a preview deployed a moment ago -
        // which made it no longer stale - is left online
        var taken = await database.Features
                                  .Where(f => ids.Contains(f.Id) && f.Previewed != null && f.Modified < quiet)
                                  .ExecuteUpdateAsync(u => u.SetProperty(f => f.Previewed, (DateTime?)null), cancellation);

        // offline in the database first, so no request builds one again - and
        // let go of whoever cancels, now that it is
        foreach (var feature in stale)
        {
            if (!await database.Features.AnyAsync(f => f.Id == feature.Id && f.Previewed != null, CancellationToken.None))
            {
                preview.Evict(feature.LambdaId, feature.Id);
            }
        }

        logger.LogInformation("Undeployed {Count} feature(s) by maintenance", taken);

        return taken;
    }

    /// <summary>
    /// Removes the files, data copies and stamps of features that no longer exist.
    /// </summary>
    /// <returns>How many orphaned feature directories were removed</returns>
    public async ValueTask<int> SweepAsync(CancellationToken cancellation = default)
    {
        // snapshot tracked stamps before querying the database so a feature
        // created and deployed concurrently is never mistaken for deleted
        var tracked = preview.TrackedStamps();

        HashSet<long> known;

        // a row is written before its folder and removed before it, so a
        // folder without a row is one left behind - by a request that was
        // still writing to the copy of the data when its feature went
        await using (var database = await databases.CreateDbContextAsync(cancellation))
        {
            known = await database.Features.AsNoTracking().Select(f => f.Id).ToHashSetAsync(cancellation);
        }

        var swept = 0;

        foreach (var (lambdaId, featureId) in storage.ListFeatures())
        {
            if (!known.Contains(featureId))
            {
                preview.Forget(lambdaId, featureId);

                await copier.RemoveAsync(lambdaId, featureId);

                storage.DeleteFeature(lambdaId, featureId);

                swept++;
            }
        }

        // also drop stamps of features deleted together with their whole lambda
        foreach (var featureId in tracked)
        {
            if (!known.Contains(featureId))
            {
                preview.ForgetStamp(featureId);
            }
        }

        if (swept > 0)
        {
            logger.LogInformation("Removed files of {Count} deleted feature(s) by maintenance", swept);
        }

        return swept;
    }

    #endregion

}
