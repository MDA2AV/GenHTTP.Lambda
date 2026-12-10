using GenHTTP.Lambda.Api;
using GenHTTP.Lambda.Api.Logging;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Integrations.Local.Provider;

/// <summary>
/// The log in memory, and the platform's records on the console.
/// </summary>
/// <remarks>
/// <para>
/// The ring is for watching a server that runs, not for keeping a record:
/// nothing in it survives a restart, on purpose. What does is the console -
/// Docker has every line of it - so the platform's records are written there
/// as they come, in the shape the console logger of .NET wrote them, which is
/// what whoever reads these lines already knows. The requests are not: they
/// are many, and a line each on the console was never wanted. What was printed
/// went to the console as it was printed, and is only kept here.
/// </para>
/// <para>
/// Everything answers at once: a write takes a lock for as long as appending
/// to an array takes, a read walks back only as far as the reader's cursor.
/// </para>
/// </remarks>
internal sealed class LocalLogProvider(LogRing ring, TextWriter? console) : ILogProvider
{

    #region Get-/Setters

    public LogCapabilities Capabilities { get; } = new(true, true, ring.Capacity);

    #endregion

    #region Functionality

    public void Write(LogEvent entry)
    {
        ring.Append(entry);

        if (console != null && entry is LogRecord record)
        {
            Print(record);
        }
    }

    public ValueTask<LogPage> ReadAsync(LogQuery query, CancellationToken cancellation = default)
        => ValueTask.FromResult(ring.Read(query));

    public ValueTask<IReadOnlyList<LogCallerSummary>> CallersAsync(int limit, CancellationToken cancellation = default)
        => ValueTask.FromResult(ring.Callers(limit));

    /// <summary>
    /// Writes a record to the console as one piece, its trace with it, so
    /// another thread's line never lands between the two.
    /// </summary>
    private void Print(LogRecord record)
    {
        var text = record.Error is { } error
            ? record.Message.Length > 0 ? $"{record.Message} — {error.Type}: {error.Message}" : $"{error.Type}: {error.Message}"
            : record.Message;

        var line = $"{record.At.ToLocalTime():HH:mm:ss} {NameOf(record.Level)}: {Shorten(record.Category)}[{record.EventId}] {text}";

        try
        {
            console!.WriteLine(record.Error is { } failure ? line + Environment.NewLine + failure.Detail : line);
        }
        catch (Exception)
        {
            // a console that has gone away is not a reason to stop serving
        }
    }

    /// <summary>
    /// The last part of a category, which is the part that identifies it.
    /// </summary>
    private static string Shorten(string category)
    {
        var cut = category.LastIndexOf('.');

        return cut >= 0 && cut < category.Length - 1 ? category[(cut + 1)..] : category;
    }

    private static string NameOf(LogLevel level) => level switch
    {
        LogLevel.Trace => "trace",
        LogLevel.Debug => "debug",
        LogLevel.Warning => "warn",
        LogLevel.Error => "error",
        LogLevel.Critical => "critical",
        _ => "info"
    };

    #endregion

    #region Lifecycle

    public ValueTask PrepareAsync(CancellationToken cancellation = default) => ValueTask.CompletedTask;

    public IntegrationInfo Describe() => new(IntegrationKind.Log, "Local",
                                             [
                                                 new IntegrationDetail("Kept", $"the newest {ring.Capacity:N0} lines, in memory, until the server restarts"),
                                                 new IntegrationDetail("Memory", $"up to {Math.Max(1, ring.Budget * 2 / 1024 / 1024):N0} MB of text"),
                                                 new IntegrationDetail("Repeats", ring.Fold > TimeSpan.Zero
                                                                                      ? $"identical lines within {ring.Fold.TotalSeconds:N0} s kept as one, counted"
                                                                                      : "every line kept"),
                                                 new IntegrationDetail("Console", console != null ? "the platform's records, on the standard output" : "nothing")
                                             ]);

    public string? Guide(GuideContext context) => null;

    public ValueTask DisposeAsync() => ValueTask.CompletedTask;

    #endregion

}
