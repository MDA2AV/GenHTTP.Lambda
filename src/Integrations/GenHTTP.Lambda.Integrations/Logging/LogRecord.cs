using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Integrations.Logging;

/// <summary>
/// What one of the platform's loggers said: what was done, refused, or went
/// wrong - "Deployed lambda shop version 4".
/// </summary>
/// <param name="Category">The logger's category, such as <c>GenHTTP.Lambda.Services.Meta.MetaService</c>: the part of the server that spoke</param>
/// <param name="EventId">The number of the event within its category, zero where it has none</param>
/// <param name="Message">What was said, as written out</param>
/// <param name="Template">The message before its values were put in - <c>Deployed lambda {Lambda} version {Version}</c> - where it had one: what makes two records the same kind of record</param>
/// <param name="Properties">
/// The values the template names, in its order: a string, a number, a
/// boolean, a moment, a span of time or a <see cref="Guid"/> - anything else
/// as it is written out. Empty where there are none.
/// </param>
/// <param name="Error">The exception that came with it, as text</param>
public sealed record LogRecord(DateTimeOffset At, LogLevel Level, LogLambda? Lambda, LogCaller? Caller,
                               string Category, int EventId, string Message, string? Template,
                               IReadOnlyList<KeyValuePair<string, object?>> Properties, LogError? Error)
    : LogEvent(At, Level, Lambda, Caller);
