using GenHTTP.Api.Infrastructure;

using GenHTTP.Lambda.Services.Operator.Model;

namespace GenHTTP.Lambda.Services.Operator;

/// <summary>
/// Reads server telemetry and log snapshots shared by the operator's REST API
/// and MCP endpoint.
/// </summary>
public interface IOperatorMonitoring
{

    /// <summary>
    /// Reads server runtime facts, traffic totals, platform counts, the
    /// telemetry series over <paramref name="minutes"/> and events over
    /// <paramref name="days"/>.
    /// </summary>
    ValueTask<TelemetrySnapshot> ReadTelemetryAsync(IServer server, int minutes, int days, CancellationToken cancellation = default);

    /// <summary>
    /// Reads a page of the server log along with its capabilities, retention
    /// metadata and unclean previous run information.
    /// </summary>
    ValueTask<OperatorLogSnapshot> ReadLogsAsync(long? since, string? lambda, string? level, string? client, int limit, CancellationToken cancellation = default);

}
