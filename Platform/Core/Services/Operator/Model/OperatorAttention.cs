namespace GenHTTP.Lambda.Services.Operator.Model;

/// <summary>
/// What waits for the operator's attention on the installation.
/// </summary>
public sealed record OperatorAttention(int ConnectivityWaiting, DateTime? ConnectivityWaitingSince, int AddressBlocks,
                                       bool CallerBlocked, bool UsageReportEnabled, string? UsageReportFailure);
