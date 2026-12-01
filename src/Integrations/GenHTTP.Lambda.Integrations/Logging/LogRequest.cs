using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Integrations.Logging;

/// <summary>
/// How a request was answered - one for every request the installation
/// answers, to the platform or to a lambda.
/// </summary>
/// <remarks>
/// <para>
/// The host a lambda's request was addressed to is the caller's
/// (<see cref="LogCaller.Domain"/>): its paths are its own, and the path alone
/// would read like one of the platform's.
/// </para>
/// <para>
/// The path is as it was asked for. The editor's and the API's paths carry a
/// lambda's editor key, so a log that is read by others than the operator -
/// in a log server a team shares - may want to leave it out.
/// </para>
/// </remarks>
/// <param name="Method">The method, such as GET</param>
/// <param name="Path">The path as it was asked for, without the query</param>
/// <param name="Status">The status it was answered with; a request nothing answered is a 404 by the time the client sees it</param>
/// <param name="Bytes">How large the answer was, where it was known</param>
/// <param name="Elapsed">How long answering it took</param>
public sealed record LogRequest(DateTimeOffset At, LogLevel Level, LogLambda? Lambda, LogCaller? Caller,
                                string Method, string Path, int Status, long Bytes, TimeSpan Elapsed)
    : LogEvent(At, Level, Lambda, Caller);
