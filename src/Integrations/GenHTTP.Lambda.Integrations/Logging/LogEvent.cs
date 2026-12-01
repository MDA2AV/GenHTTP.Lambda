using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Integrations.Logging;

/// <summary>
/// Something that happened on the installation, as the platform caught it:
/// what one of its loggers said (<see cref="LogRecord"/>), how a request was
/// answered (<see cref="LogRequest"/>), or a line that was printed
/// (<see cref="LogOutput"/>).
/// </summary>
/// <remarks>
/// <para>
/// Whole and final when it is handed over, and made of values only - text,
/// numbers, moments - never an object of the platform's, so an integration may
/// keep it, queue it or send it as it is.
/// </para>
/// <para>
/// The kinds may grow: a later platform may hand over a kind an integration
/// does not know, which it keeps as it can or leaves out.
/// </para>
/// </remarks>
/// <param name="At">When it happened</param>
/// <param name="Level">How much it matters: a request answered with a client error is a warning, with a server error an error; what was printed to the standard error an error</param>
/// <param name="Lambda">The lambda it belongs to - the one being served, deployed or warmed up as it happened - or nothing for the platform itself</param>
/// <param name="Caller">Who was being answered as it happened, or nothing outside a request</param>
public abstract record LogEvent(DateTimeOffset At, LogLevel Level, LogLambda? Lambda, LogCaller? Caller);
