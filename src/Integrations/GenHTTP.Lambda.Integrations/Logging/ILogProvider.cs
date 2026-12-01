namespace GenHTTP.Lambda.Integrations.Logging;

/// <summary>
/// Where the log of an installation goes: what the platform said, how every
/// request was answered and what the lambdas printed - and, where it can, what
/// is read back from it by the operator, the owners and their agents.
/// </summary>
/// <remarks>
/// <para>
/// The platform catches what happens - its loggers' records, a request being
/// answered, a line a lambda printed - and hands each to the integration as an
/// event, whole, with whose it was and who was being answered. What becomes of
/// it is the integration's: kept in memory, written to the console, sent to a
/// log server. The platform keeps nothing of the integration's between two
/// calls - no scope, no handle, no subscription: it fires events
/// (<see cref="Write"/>) and asks questions (<see cref="ReadAsync"/>,
/// <see cref="CallersAsync"/>), and the position a reader carries on from is
/// a number the integration chose and the reader hands back.
/// </para>
/// <para>
/// Not every log can be read back. One that only sends - to Seq, Graylog, a
/// file - says so in <see cref="Capabilities"/>, and is never asked to read:
/// the operator's panel, the editor and the agents' tools then say that the log
/// is kept elsewhere instead of showing lines.
/// </para>
/// <para>
/// It is built before every other integration and let go of after all of them
/// and after the platform's loggers, so it hears how the platform starts and
/// how it stops - or fails to. Whatever it logs itself through
/// <see cref="IntegrationContext.Loggers"/> comes back to its own
/// <see cref="Write"/>: one that cannot reach its server says so once, not on
/// every attempt.
/// </para>
/// <para>
/// The process's console (<see cref="IntegrationContext.Console"/>) is not the
/// platform's to write to: an integration that replaces the platform's own
/// writes the platform's records there as well, since the console is what an
/// operator reads when the process could not start or went down - and what a
/// queue on its way to a server loses with it.
/// </para>
/// </remarks>
public interface ILogProvider : IIntegration
{

    /// <summary>
    /// What it can do beyond keeping what it is handed.
    /// </summary>
    /// <remarks>
    /// Read whenever a page is drawn or a log is asked for, so it is never a
    /// call to the infrastructure; it does not change while the platform runs.
    /// </remarks>
    LogCapabilities Capabilities { get; }

    /// <summary>
    /// Takes an event - fire and forget.
    /// </summary>
    /// <remarks>
    /// Called on the thread that serves a request, for every request the
    /// installation answers and for every line a lambda prints: it returns at
    /// once, never waits for the infrastructure and never throws. What has to
    /// travel is queued and sent from elsewhere; a queue that is full drops
    /// rather than grows. Called from the moment the integration is built -
    /// before it is prepared - until it is disposed of, and harmless after.
    /// </remarks>
    void Write(LogEvent entry);

    /// <summary>
    /// The events a query asks for, oldest first, and where to read on from.
    /// </summary>
    /// <remarks>
    /// Only asked where <see cref="LogCapabilities.Reads"/> says so. Asked while
    /// somebody looks at a log - every few seconds, with the position of the
    /// last answer - so it costs what is new since, not the whole log.
    /// </remarks>
    ValueTask<LogPage> ReadAsync(LogQuery query, CancellationToken cancellation = default)
        => throw new NotSupportedException("This log cannot be read back.");

    /// <summary>
    /// The callers it still knows about, the busiest first.
    /// </summary>
    /// <remarks>
    /// Only asked where <see cref="LogCapabilities.Callers"/> says so, by the
    /// operator, who asks while the list is open.
    /// </remarks>
    /// <param name="limit">At most this many</param>
    ValueTask<IReadOnlyList<LogCallerSummary>> CallersAsync(int limit, CancellationToken cancellation = default)
        => throw new NotSupportedException("This log does not list its callers.");

}
