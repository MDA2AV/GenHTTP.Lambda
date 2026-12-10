using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Services.Telemetry;

namespace GenHTTP.Lambda.Services.Operator.Model;

/// <summary>
/// A telemetry snapshot shared by the REST API and the operator's MCP endpoint.
/// </summary>
public sealed record TelemetrySnapshot(ServerSnapshot Server, TrafficSnapshot Traffic, PlatformCounts Platform,
                                       TelemetrySample Latest, int IntervalSeconds, IReadOnlyList<TelemetrySample> Series,
                                       EventHistory Events);
