using System.Net;

using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Services.Blocking;
using GenHTTP.Lambda.Services.Census;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Services.Meta.Model;
using GenHTTP.Lambda.Services.Operator.Model;
using GenHTTP.Lambda.Services.Telemetry;
using GenHTTP.Lambda.Services.UsageReports;

namespace GenHTTP.Lambda.Services.Operator;

/// <summary>
/// Assembles the operator's installation overview and enriches lambda pages
/// with in-memory request counters.
/// </summary>
public sealed class OperatorOverview(ICensusService census, IAddressBlocks blocks, IUsageReportService usageReports,
                                     ILambdaCatalog catalog, ITelemetryService telemetry, LambdaOptions options) : IOperatorOverview
{

    /// <summary>
    /// How many of the newest lambdas the overview names.
    /// </summary>
    private const int NewestShown = 6;

    /// <summary>
    /// How many of the lambdas that failed in the last hour the overview names.
    /// </summary>
    private const int FailingShown = 8;

    public async ValueTask<InstallationOverview> ReadAsync(IPAddress? caller, CancellationToken cancellation = default)
    {
        var counted = await census.CountAsync(cancellation);

        var held = blocks.List();

        var you = NetworkAddress.CallerRange(caller, options.UnblockableNetworks);

        var report = usageReports.Status;

        var newest = await catalog.ListAsync(new LambdaQuery(), 0, NewestShown, cancellation);

        var activity = telemetry.DescribeLambdas();

        var failing = activity.Where(a => a.HourFailed > 0)
                              .OrderByDescending(a => a.HourFailed)
                              .Take(FailingShown)
                              .ToList();

        var disk = census.Disk() is var (size, free) && size != null && free != null
            ? (size.Value, free.Value)
            : ((long, long)?)null;

        return new InstallationOverview(
            counted,
            new OperatorAttention(
                counted.Uses.Requested,
                counted.RequestedSince,
                held.Count,
                you != null && held.Any(b => b.Address == you),
                report.Enabled,
                report.Enabled ? report.Failure : null
            ),
            disk,
            Enrich(newest.Lambdas, activity),
            failing
        );
    }

    public IReadOnlyList<ListedLambda> EnrichListing(IReadOnlyList<LambdaOverview> lambdas)
        => Enrich(lambdas, telemetry.DescribeLambdas());

    private static List<ListedLambda> Enrich(IReadOnlyList<LambdaOverview> lambdas, IReadOnlyList<LambdaActivity> activity)
    {
        // the counters are held per lambda in memory, so this is a lookup
        // rather than a join - and a lambda nobody has called is simply absent
        var byKey = activity.ToDictionary(a => a.PublicKey, StringComparer.Ordinal);

        return [.. lambdas.Select(l =>
        {
            var seen = byKey.GetValueOrDefault(l.PublicKey);

            return new ListedLambda(l, seen?.Requests ?? 0, seen?.Failed ?? 0, seen?.LastSeen);
        })];
    }

}
