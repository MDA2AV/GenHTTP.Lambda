using System.Runtime;
using System.Runtime.InteropServices;

using GenHTTP.Api.Infrastructure;

using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Integrations;
using GenHTTP.Lambda.Integrations.Logging;
using GenHTTP.Lambda.Services.Diagnostics;
using GenHTTP.Lambda.Services.Integrations;
using GenHTTP.Lambda.Services.Logging;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Services.Operator.Model;
using GenHTTP.Lambda.Services.Telemetry;

namespace GenHTTP.Lambda.Services.Operator;

/// <summary>
/// Assembles telemetry and server log snapshots for the operator's REST API
/// and MCP endpoint.
/// </summary>
public sealed class OperatorMonitoring(ITelemetryService telemetry, ILambdaCatalog catalog, ILogService log, IRunLog runs,
                                       IIntegrationService integrations, LambdaOptions options) : IOperatorMonitoring
{

    public async ValueTask<TelemetrySnapshot> ReadTelemetryAsync(IServer server, int minutes, int days, CancellationToken cancellation = default)
    {
        var window = TimeSpan.FromMinutes(Math.Clamp(minutes, 1, 60 * 24));

        var series = telemetry.Series(window);

        var latest = series.Count > 0 ? series[^1] : telemetry.Sample();

        var events = await catalog.GetEventsAsync(days, cancellation);

        var counts = await catalog.CountAsync(cancellation);

        return new TelemetrySnapshot(
            new ServerSnapshot(
                server.ServerEngine.ToString().ToLowerInvariant(),
                server.Version,
                RuntimeInformation.FrameworkDescription,
                RuntimeInformation.RuntimeIdentifier,
                GCSettings.IsServerGC,
                Environment.ProcessorCount,
                telemetry.Started,
                (long)(DateTime.UtcNow - telemetry.Started).TotalSeconds,
                telemetry.SharesProcess
            ),
            new TrafficSnapshot(
                telemetry.TotalRequests,
                telemetry.TotalFailed,
                telemetry.TotalUpgrades,
                telemetry.OpenSockets
            ),
            new PlatformCounts(counts.Lambdas, counts.Deployed, counts.Versions),
            latest,
            (int)options.TelemetryInterval.TotalSeconds,
            series,
            events
        );
    }

    public async ValueTask<OperatorLogSnapshot> ReadLogsAsync(long? since, string? lambda, string? level, string? client, int limit,
                                                              CancellationToken cancellation = default)
    {
        var read = await log.ReadAsync(new LogQuery(since ?? 0, LogLevelNames.Parse(level), limit)
        {
            PublicKey = Blank(lambda),
            Client = Blank(client)
        }, cancellation);

        // a clean stop is not worth saying anything about; one that was not
        // clean is the first thing an operator wants to know
        var previous = runs.Previous is { Clean: false } last ? last : null;

        var keptBy = integrations.List().FirstOrDefault(i => i.Info.Kind == IntegrationKind.Log)?.Info.Name;

        return new OperatorLogSnapshot(read, log.Capabilities, options.CaptureLambdaOutput, options.LogClientAddress, previous, keptBy);
    }

    private static string? Blank(string? value) => string.IsNullOrWhiteSpace(value) ? null : value.Trim();

}
