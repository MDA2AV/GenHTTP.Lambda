using System.Globalization;

using GenHTTP.Lambda.Integrations.Logging;
using GenHTTP.Lambda.Services.Diagnostics;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Services.Logging;

/// <summary>
/// Hands every record of the platform's loggers to the log, as an event with
/// whose it was and who was being answered.
/// </summary>
/// <remarks>
/// <para>
/// A record written while a lambda was being served - a handler that threw, a
/// request that timed out - belongs to that lambda as well as to the
/// installation, and carries whoever was being answered at the time: both are
/// read from where the request marked them (<see cref="LambdaOutput"/>,
/// <see cref="Caller"/>).
/// </para>
/// <para>
/// What a record is made of is handed on as values, never as the objects that
/// were logged: a number stays a number, anything that is not a plain value is
/// written out, so nothing of the platform's travels with an event.
/// </para>
/// <para>
/// What is worth keeping is decided by the filters on the factory
/// (<see cref="PlatformLogging"/>); this hands on whatever passed them.
/// </para>
/// </remarks>
public sealed class PlatformLoggerProvider(ILogService log) : ILoggerProvider
{

    public ILogger CreateLogger(string categoryName) => new RecordLogger(log, categoryName);

    public void Dispose() { }

    private sealed class RecordLogger(ILogService log, string category) : ILogger
    {

        public IDisposable? BeginScope<TState>(TState state) where TState : notnull => null;

        public bool IsEnabled(LogLevel level) => level != LogLevel.None;

        public void Log<TState>(LogLevel level, EventId id, TState state, Exception? error, Func<TState, Exception?, string> format)
        {
            if (!IsEnabled(level))
            {
                return;
            }

            string? template = null;

            List<KeyValuePair<string, object?>> properties = [];

            if (state is IReadOnlyList<KeyValuePair<string, object?>> values)
            {
                foreach (var (name, value) in values)
                {
                    if (name == "{OriginalFormat}")
                    {
                        template = value as string;
                    }
                    else
                    {
                        properties.Add(new(name, Plain(value)));
                    }
                }
            }

            log.Write(new LogRecord(DateTimeOffset.UtcNow, level, LambdaOutput.Ambient?.Lambda, Caller.Ambient?.Log,
                                    category, id.Id, format(state, error), template, properties,
                                    error != null ? LogError.Of(error) : null));
        }

        /// <summary>
        /// A value as it travels with an event: as it is where it is plain,
        /// written out otherwise.
        /// </summary>
        private static object? Plain(object? value) => value switch
        {
            null => null,
            string or bool or char or byte or sbyte or short or ushort or int or uint or long or ulong
                or float or double or decimal or DateTime or DateTimeOffset or TimeSpan or Guid => value,
            IFormattable formattable => formattable.ToString(null, CultureInfo.InvariantCulture),
            _ => value.ToString()
        };

    }

}
