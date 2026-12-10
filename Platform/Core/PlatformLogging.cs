using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Services.Logging;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda;

/// <summary>
/// The loggers of the platform and its components: every record that is worth
/// keeping, handed to the log integration.
/// </summary>
/// <remarks>
/// Which records are worth keeping is decided here, by the platform; what
/// becomes of them - the console, memory, a log server - by the integration.
/// </remarks>
public static class PlatformLogging
{

    /// <summary>
    /// A factory whose loggers hand their records to the given log.
    /// </summary>
    public static ILoggerFactory CreateLoggers(LambdaOptions options, ILogService log)
    {
        var floor = options.Development ? LogLevel.Debug : LogLevel.Information;

        return LoggerFactory.Create(builder =>
        {
            builder.AddProvider(new PlatformLoggerProvider(log));

            builder.SetMinimumLevel(floor);

            // the query log of entity framework would drown out everything else
            builder.AddFilter("Microsoft.EntityFrameworkCore", LogLevel.Warning);

            // and so would ASP.NET Core under the Kestrel engine, with two lines per
            // request - beside the event every request is logged with already
            builder.AddFilter("Microsoft.AspNetCore", LogLevel.Warning);

            // and the MCP module writes a line of its own for every tool call, beside
            // the one the tool writes about what it did - and one for every refusal,
            // which is an answer rather than a problem. A tool that fails is an error,
            // and still written down
            builder.AddFilter("GenHTTP.Modules.Mcp", LogLevel.Warning);
        });
    }

}
