using GenHTTP.Lambda.Integrations.Logging;

namespace GenHTTP.Lambda.Services.Logging;

/// <summary>
/// The installation's log, as the platform writes to it and its doors read it:
/// whatever the log integration does with it.
/// </summary>
/// <remarks>
/// What catches events - the loggers, the line every request is logged with,
/// what is printed - writes here; the API, MCP and the pages read here, never
/// the integration. Neither knows how the log is kept: in memory, or sent to a
/// log server it cannot be read back from, which <see cref="Capabilities"/>
/// says.
/// </remarks>
public interface ILogService
{

    /// <summary>
    /// What the log can do beyond keeping what it is handed: be read back,
    /// list its callers.
    /// </summary>
    LogCapabilities Capabilities { get; }

    /// <summary>
    /// Hands an event to the log integration - at once, and never failing
    /// whatever is being logged.
    /// </summary>
    void Write(LogEvent entry);

    /// <summary>
    /// What a query asks for, as the doors show it - nothing where the log
    /// cannot be read here.
    /// </summary>
    ValueTask<LogRead> ReadAsync(LogQuery query, CancellationToken cancellation = default);

    /// <summary>
    /// What went wrong with a lambda lately, the newest first - nothing where
    /// the log cannot be read here.
    /// </summary>
    /// <remarks>
    /// Anything at error, and anything the server said about the lambda itself:
    /// a handler that threw is a warning with its trace. A request answered with
    /// a client error is not one - a browser asking for a favicon that is not
    /// there is nothing anybody needs to be shown first. What its features'
    /// previews did is not the lambda's.
    /// </remarks>
    ValueTask<IReadOnlyList<LogLine>> ProblemsAsync(long lambdaId, int count, CancellationToken cancellation = default);

    /// <summary>
    /// The callers the log knows about, the busiest first - nothing where it
    /// does not list them.
    /// </summary>
    ValueTask<IReadOnlyList<CallerSummary>> CallersAsync(int limit, CancellationToken cancellation = default);

}
