namespace GenHTTP.Lambda.Cloud;

/// <summary>
/// A live snapshot of the cloud instance shown on the front page.
/// </summary>
/// <param name="Apps">All apps on this instance, online and offline, demos included</param>
/// <param name="RequestsPerDay">Typical requests per day across the installation</param>
/// <param name="MemoryBytes">Current working set of the server process, in bytes</param>
/// <param name="CpuPercentage">Recent CPU usage of the server process across all cores, in percent</param>
public sealed record CloudStatsSnapshot(
    int Apps,
    long RequestsPerDay,
    long MemoryBytes,
    double CpuPercentage
);
