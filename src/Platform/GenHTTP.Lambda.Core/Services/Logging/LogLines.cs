using GenHTTP.Lambda.Integrations.Logging;

namespace GenHTTP.Lambda.Services.Logging;

/// <summary>
/// An event as the doors show it: a line, with where it came from and what it
/// says.
/// </summary>
/// <remarks>
/// Written out here rather than by the log integration, so a line reads the
/// same - in the panel, the editor, the API and MCP - whatever keeps the log.
/// </remarks>
internal static class LogLines
{

    /// <summary>
    /// What the line of a request says it came from.
    /// </summary>
    public const string Requests = "Requests";

    public static LogLine Render(LogEntry entry)
    {
        var happened = entry.Event;

        var lambda = happened.Lambda;
        var caller = happened.Caller;

        var (source, text, detail) = happened switch
        {
            // a lambda's host is named in front of the path: its paths are its
            // own, and "/api/v1/logs" there is not the platform's
            LogRequest request => (Requests, $"{request.Method} {caller?.Domain}{request.Path} — {request.Status} · {request.Bytes:N0} B · {request.Elapsed.TotalMilliseconds:N2} ms", null),
            LogOutput output => (output.StandardError ? "stderr" : "stdout", output.Text, null),
            LogRecord record => (Shorten(record.Category), Say(record), record.Error?.Detail),
            // a kind of a later platform, kept by a log that knows it
            _ => (happened.GetType().Name, string.Empty, (string?)null)
        };

        return new LogLine(entry.Position, happened.At.UtcDateTime, LogLevelNames.Name(happened.Level), source, lambda?.PublicKey, text, detail,
                           caller?.Address, caller?.Agent, caller?.Country, caller?.Place, entry.Repeats, lambda?.Id, caller?.Domain, lambda?.FeatureId);
    }

    /// <summary>
    /// What a record says, with the exception it came with in a few words -
    /// its trace is the line's detail.
    /// </summary>
    private static string Say(LogRecord record)
    {
        if (record.Error is not { } error)
        {
            return record.Message;
        }

        return record.Message.Length > 0 ? $"{record.Message} — {error.Type}: {error.Message}" : $"{error.Type}: {error.Message}";
    }

    /// <summary>
    /// The last part of a category, which is the part that identifies it.
    /// </summary>
    private static string Shorten(string category)
    {
        var cut = category.LastIndexOf('.');

        return cut >= 0 && cut < category.Length - 1 ? category[(cut + 1)..] : category;
    }

}
