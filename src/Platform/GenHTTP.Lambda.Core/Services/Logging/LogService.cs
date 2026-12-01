using GenHTTP.Lambda.Integrations.Logging;
using GenHTTP.Lambda.Services.Diagnostics;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Services.Logging;

/// <summary>
/// Hands what is caught to the log integration, and reads it back for the
/// doors.
/// </summary>
/// <remarks>
/// <para>
/// Made before anything else of the platform - its loggers write here from the
/// first line - and handed the integration once it is built; until then and
/// once it is let go of, what is written goes nowhere. So nothing that writes
/// here has to know whether the log is there yet, or still.
/// </para>
/// <para>
/// An integration that throws as it is handed an event does not fail what was
/// being logged - a request, a deployment, a print. It is said once, on the
/// console, which is the one place left to say it.
/// </para>
/// </remarks>
public sealed class LogService : ILogService
{
    private ILogProvider? _provider;

    private int _failed;

    #region Initialization

    /// <summary>
    /// A log that writes nowhere until it is handed its integration.
    /// </summary>
    public LogService() { }

    /// <summary>
    /// A log that writes to the given integration - one that is not a
    /// platform's, such as a tool's or a test's.
    /// </summary>
    public LogService(ILogProvider provider) => _provider = provider;

    #endregion

    #region Get-/Setters

    public LogCapabilities Capabilities => Volatile.Read(ref _provider)?.Capabilities ?? LogCapabilities.WriteOnly;

    #endregion

    #region Lifecycle

    /// <summary>
    /// Writes to the given integration from here on.
    /// </summary>
    internal void Attach(ILogProvider provider) => Volatile.Write(ref _provider, provider);

    /// <summary>
    /// Writes nowhere from here on, as the integration is let go of.
    /// </summary>
    internal void Detach() => Volatile.Write(ref _provider, null);

    #endregion

    #region Writing

    public void Write(LogEvent entry)
    {
        if (Volatile.Read(ref _provider) is not { } provider)
        {
            return;
        }

        try
        {
            provider.Write(entry);
        }
        catch (Exception e)
        {
            if (Interlocked.Exchange(ref _failed, 1) == 0)
            {
                Say($"The log integration failed to take an event and may be losing them: {e.GetType().Name}: {e.Message}");
            }
        }
    }

    /// <summary>
    /// Writes a line to the console under the platform's watch, where the log
    /// cannot be told about itself.
    /// </summary>
    private static void Say(string line)
    {
        try
        {
            new ProcessConsole().WriteLine($"{DateTime.Now:HH:mm:ss} error: LogService[0] {line}");
        }
        catch (Exception)
        {
            // nowhere left to say it
        }
    }

    #endregion

    #region Reading

    public async ValueTask<LogRead> ReadAsync(LogQuery query, CancellationToken cancellation = default)
    {
        if (Volatile.Read(ref _provider) is not { Capabilities.Reads: true } provider)
        {
            return LogRead.Nothing;
        }

        var page = await provider.ReadAsync(query, cancellation);

        return new LogRead([.. page.Entries.Select(LogLines.Render)], page.Cursor, page.Missed);
    }

    public async ValueTask<IReadOnlyList<LogLine>> ProblemsAsync(long lambdaId, int count, CancellationToken cancellation = default)
    {
        if (Volatile.Read(ref _provider) is not { Capabilities.Reads: true } provider)
        {
            return [];
        }

        var page = await provider.ReadAsync(new LogQuery(0, LogLevel.Warning, 500) { LambdaId = lambdaId, Features = LogFeatures.None }, cancellation);

        return [.. page.Entries.Where(e => e.Event.Level >= LogLevel.Error || e.Event is not LogRequest)
                               .TakeLast(count)
                               .Reverse()
                               .Select(LogLines.Render)];
    }

    public async ValueTask<IReadOnlyList<CallerSummary>> CallersAsync(int limit, CancellationToken cancellation = default)
    {
        if (Volatile.Read(ref _provider) is not { Capabilities.Callers: true } provider)
        {
            return [];
        }

        var callers = await provider.CallersAsync(Math.Clamp(limit, 1, 5000), cancellation);

        return [.. callers.Select(c => new CallerSummary(c.Address, c.Place, c.Country, c.Agent, c.Events, c.Failed, c.First.UtcDateTime, c.Last.UtcDateTime))];
    }

    #endregion

}
