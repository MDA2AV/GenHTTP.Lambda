using GenHTTP.Lambda.Api.Model;
using GenHTTP.Lambda.Services.Connectivity;
using GenHTTP.Lambda.Services.Data;
using GenHTTP.Lambda.Services.Logging;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Services.Secrets;
using GenHTTP.Lambda.Services.Settings;
using GenHTTP.Lambda.Services.Telemetry;
using GenHTTP.Lambda.Services.Workspace;

namespace GenHTTP.Lambda.Api.Infrastructure;

/// <summary>
/// A lambda at a glance, as its owner's overview shows it: whether it is
/// online, how it is used, whether it is failing, what it keeps and how much
/// of its allowances that takes, and what its documentation says.
/// </summary>
/// <remarks>
/// Put together in one place for the two routes that answer with it - the
/// owner's summary, and the operator's page of the lambda - so the operator
/// reads what the owner reads. Made by each resource from the services it
/// was handed, since the container registers nothing of the API.
/// </remarks>
internal sealed class LambdaSummaries(ILambdaCatalog catalog, ILambdaLookup lambdas, ILambdaVersioning versions, IWorkspaceService workspace, ISecretService secrets, IDataService data,
                                      ITelemetryService telemetry, ILogService log, ILimitsService limits, IConnectivityService connectivity)
{

    #region Functionality

    public async ValueTask<LambdaSummaryResponse> OfAsync(string privateKey)
    {
        var lambda = await catalog.RequireAsync(privateKey);

        var id = await lambdas.RequireIdAsync(privateKey);

        var allVersions = await versions.GetVersionsAsync(privateKey);

        var activations = await versions.GetActivationsAsync(privateKey);

        var now = DateTime.UtcNow;

        var current = activations.FirstOrDefault(a => a.Ended == null);

        var live = allVersions.FirstOrDefault(v => v.Version == lambda.ActiveVersion);

        var latest = allVersions.Count > 0 ? allVersions[0] : null;

        var traffic = telemetry.DescribeLambda(id);

        var policy = lambda.Policy;

        var product = limits.Get();

        var problems = await log.ProblemsAsync(id, 5);

        var measured = live?.Version ?? latest?.Version;

        // read off the version once, since it never changes
        var known = versions.GetFacts(id, measured);

        return new LambdaSummaryResponse(
            LambdaDescription.Of(lambda),
            live == null ? null : VersionResource.Describe(live),
            latest == null ? null : VersionResource.Describe(latest),
            allVersions.Count,
            current == null
                ? null
                : new ActivationResponse(current.Version, current.Started, current.Origin, null, null,
                                         (long)(now - current.Started).TotalSeconds),
            Summarize(traffic),
            [.. problems.Select(MonitoringResource.Describe)],
            await MeasureAsync(privateKey, id, measured, known),
            new SummaryLimits(
                policy.MaxVersionBytes,
                policy.MaxDataBytes,
                product.Versions,
                (int)product.OfflineAfter.TotalHours,
                (int)product.RemovedAfter.TotalDays,
                product.Features
            ),
            known.Documentation,
            connectivity.Connects(id, live?.Version, latest?.Version)
        );
    }

    #endregion

    #region Helpers

    private static TrafficSummary Summarize(LambdaTraffic traffic)
    {
        var hourly = new List<int>(24);

        // four quarters an hour, the ring ending on the one that is running
        for (var i = 0; i + 4 <= traffic.Quarters.Count; i += 4)
        {
            hourly.Add(traffic.Quarters.Skip(i).Take(4).Sum(q => q.Requests));
        }

        var day = traffic.Quarters;

        var answered = day.Sum(q => q.Requests);

        var millis = day.Sum(q => q.AverageMillis * q.Requests);

        return new TrafficSummary(
            traffic.Minutes.Sum(m => m.Requests),
            traffic.Minutes.Sum(m => m.Failed),
            answered,
            day.Sum(q => q.Failed),
            day.Sum(q => q.Rejected),
            answered > 0 ? Math.Round(millis / answered, 2) : 0,
            day.Sum(q => q.Upgrades),
            hourly,
            traffic.Totals?.LastSeen,
            traffic.Since
        );
    }

    /// <summary>
    /// What the lambda keeps: the files of a version, and its data beside it.
    /// </summary>
    private async ValueTask<StorageSummary> MeasureAsync(string privateKey, long id, int? version, VersionFacts known)
    {
        var listing = await workspace.ListAsync(id);

        var kept = await secrets.ListAsync(privateKey);

        var database = await data.GetAsync(privateKey, DataKinds.DatabaseId);

        return new StorageSummary(
            version,
            known.CodeFiles,
            known.CodeBytes,
            known.ResourceFiles,
            known.ResourceBytes,
            listing.Files.Count,
            listing.UsedBytes,
            known.ServesResources,
            known.ServesWorkspace,
            listing.Enabled,
            known.UsesWorkspace,
            kept.Enabled,
            kept.Secrets.Count,
            [.. kept.Missing],
            database.Enabled,
            database.Items,
            database.UsedBytes,
            known.UsesDatabase
        );
    }

    #endregion

}
