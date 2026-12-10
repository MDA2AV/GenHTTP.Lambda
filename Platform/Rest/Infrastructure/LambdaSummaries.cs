using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Services.Operator.Model;
using GenHTTP.Lambda.Services.Telemetry;

namespace GenHTTP.Lambda.Rest.Infrastructure;

/// <summary>
/// Projects a <see cref="LambdaSummarySnapshot"/> into the API's
/// <see cref="LambdaSummaryResponse"/> for both the owner's summary endpoint
/// and the operator's lambda detail view.
/// </summary>
internal static class LambdaSummaries
{

    #region Functionality

    public static LambdaSummaryResponse Describe(LambdaSummarySnapshot snapshot)
    {
        var current = snapshot.Activations.FirstOrDefault(a => a.Ended == null);

        var policy = snapshot.Lambda.Policy;

        var product = snapshot.Limits;

        var known = snapshot.Facts;

        return new LambdaSummaryResponse(
            LambdaDescription.Of(snapshot.Lambda),
            snapshot.Live == null ? null : VersionResource.Describe(snapshot.Live),
            snapshot.Latest == null ? null : VersionResource.Describe(snapshot.Latest),
            snapshot.Versions.Count,
            current == null
                ? null
                : new ActivationResponse(current.Version, current.Started, current.Origin, null, null,
                                         (long)(snapshot.Now - current.Started).TotalSeconds),
            Summarize(snapshot.Traffic),
            [.. snapshot.Problems.Select(MonitoringResource.Describe)],
            new StorageSummary(
                snapshot.MeasuredVersion,
                known.CodeFiles,
                known.CodeBytes,
                known.ResourceFiles,
                known.ResourceBytes,
                snapshot.Workspace.Files.Count,
                snapshot.Workspace.UsedBytes,
                known.ServesResources,
                known.ServesWorkspace,
                snapshot.Workspace.Enabled,
                known.UsesWorkspace,
                snapshot.Secrets.Enabled,
                snapshot.Secrets.Secrets.Count,
                [.. snapshot.Secrets.Missing],
                snapshot.Database.Enabled,
                snapshot.Database.Items,
                snapshot.Database.UsedBytes,
                known.UsesDatabase
            ),
            new SummaryLimits(
                policy.MaxVersionBytes,
                policy.MaxDataBytes,
                product.Versions,
                (int)product.OfflineAfter.TotalHours,
                (int)product.RemovedAfter.TotalDays,
                product.Features
            ),
            known.Documentation,
            snapshot.Connects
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

    #endregion

}
