using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Integrations.Logging;

/// <summary>
/// A line that was printed to the console - by a lambda, filed under it, or by
/// the process itself, such as the engine saying what its reactors do.
/// </summary>
/// <remarks>
/// A lambda prints in whatever pieces its code chose; the platform gathers
/// them into lines and hands over each line as it ends. One request may print
/// only so many before the rest is dropped, which a warning of its own says.
/// Where the operator keeps nothing a lambda prints, nothing a lambda prints is
/// handed over.
/// </remarks>
/// <param name="Text">The line, without its end</param>
/// <param name="StandardError">Whether it was written to the standard error rather than the standard output</param>
public sealed record LogOutput(DateTimeOffset At, LogLevel Level, LogLambda? Lambda, LogCaller? Caller, string Text, bool StandardError)
    : LogEvent(At, Level, Lambda, Caller);
