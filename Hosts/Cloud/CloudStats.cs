using GenHTTP.Lambda.Services.Census;
using GenHTTP.Lambda.Services.QuietHours;
using GenHTTP.Lambda.Services.Telemetry;

using Microsoft.Extensions.DependencyInjection;

namespace GenHTTP.Lambda.Cloud;

/// <summary>
/// Reads and briefly caches the live instance statistics shown on the cloud
/// front page.
/// </summary>
/// <remarks>
/// Kept in the cloud host rather than the REST API: these figures describe how
/// the public genhttp.dev instance runs as a whole and are not part of the
/// platform contract every edition shares. Caching for a minute keeps front
/// page traffic off the platform database while staying current.
/// </remarks>
internal sealed class CloudStats(ICensusService census, IQuietHoursService quietHours, ITelemetryService telemetry, TimeSpan? lifetime = null)
{
    private static readonly TimeSpan DefaultLifetime = TimeSpan.FromSeconds(60);

    private static readonly TimeSpan TelemetryWindow = TimeSpan.FromMinutes(5);

    private readonly TimeSpan _lifetime = lifetime ?? DefaultLifetime;

    private readonly SemaphoreSlim _refresh = new(1, 1);

    private Cached? _cached;

    #region Initialization

    public CloudStats(LambdaPlatform platform, TimeSpan? lifetime = null)
        : this(
            platform.Services.GetRequiredService<ICensusService>(),
            platform.Services.GetRequiredService<IQuietHoursService>(),
            platform.Services.GetRequiredService<ITelemetryService>(),
            lifetime
        )
    {
    }

    #endregion

    #region Functionality

    /// <summary>
    /// Returns the cached snapshot when still fresh, or measures a new one
    /// under a single turn so concurrent visitors do not stampede the database.
    /// </summary>
    public async ValueTask<CloudStatsSnapshot> ReadAsync(CancellationToken cancellation = default)
    {
        var now = DateTime.UtcNow;

        var cached = Volatile.Read(ref _cached);

        if (cached != null && now - cached.Taken < _lifetime)
        {
            return cached.Snapshot;
        }

        await _refresh.WaitAsync(cancellation);

        try
        {
            now = DateTime.UtcNow;

            cached = Volatile.Read(ref _cached);

            if (cached != null && now - cached.Taken < _lifetime)
            {
                return cached.Snapshot;
            }

            var snapshot = await MeasureAsync(now, cancellation);

            Volatile.Write(ref _cached, new Cached(now, snapshot));

            return snapshot;
        }
        finally
        {
            _refresh.Release();
        }
    }

    #endregion

    #region Helpers

    private async ValueTask<CloudStatsSnapshot> MeasureAsync(DateTime now, CancellationToken cancellation)
    {
        var counts = await census.CountAsync(cancellation);

        var day = await quietHours.OfInstallationAsync(now, cancellation);

        var typical = (long)Math.Round(day.Hours.Sum());

        var requestsPerDay = day.Known ? typical : Math.Max(typical, telemetry.TotalRequests);

        var samples = telemetry.Series(TelemetryWindow);

        var latest = samples.Count > 0 ? samples[^1] : telemetry.Sample();

        // average CPU over the recent window so a brief compile spike does not skew the reading
        var cpu = samples.Count > 0
            ? Math.Round(samples.Average(s => s.CpuPercentage), 1)
            : Math.Round(latest.CpuPercentage, 1);

        return new CloudStatsSnapshot(
            counts.Lambdas + counts.Demos,
            Math.Max(0, requestsPerDay),
            Math.Max(0, latest.WorkingSetBytes),
            Math.Max(0, cpu)
        );
    }

    private sealed record Cached(DateTime Taken, CloudStatsSnapshot Snapshot);

    #endregion

}
