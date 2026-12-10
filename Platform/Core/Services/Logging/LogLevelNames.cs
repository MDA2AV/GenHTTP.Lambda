using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Services.Logging;

/// <summary>
/// The names the levels of the log go by wherever they are written out: in
/// the API, MCP and the pages - and read back from a reader's query.
/// </summary>
public static class LogLevelNames
{

    public static string Name(LogLevel level) => level switch
    {
        LogLevel.Trace => "trace",
        LogLevel.Debug => "debug",
        LogLevel.Information => "info",
        LogLevel.Warning => "warn",
        LogLevel.Error => "error",
        LogLevel.Critical => "critical",
        _ => "info"
    };

    /// <summary>
    /// The level a reader asked for as the lowest, by one of the names above -
    /// <c>warning</c> as well, which agents send - and information where it
    /// named none or none of these.
    /// </summary>
    public static LogLevel Parse(string? name) => name?.Trim().ToLowerInvariant() switch
    {
        "trace" => LogLevel.Trace,
        "debug" => LogLevel.Debug,
        "warn" or "warning" => LogLevel.Warning,
        "error" => LogLevel.Error,
        "critical" => LogLevel.Critical,
        _ => LogLevel.Information
    };

}
