namespace GenHTTP.Lambda.Services.Operator.Model;

/// <summary>
/// Platform-wide counts shown beside telemetry readings.
/// </summary>
public sealed record PlatformCounts(int Lambdas, int Online, int Versions);
