using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Integrations.Logging;

/// <summary>
/// What a reader asks of a log: what came after the position it got to, at
/// some level, of some lambda or caller.
/// </summary>
/// <param name="After">
/// The position of the last answer (<see cref="LogPage.Cursor"/>), so only what
/// came after it - or zero for a reader without one, which is given the newest
/// events, as many as it asked for, rather than the whole log.
/// </param>
/// <param name="Minimum">Nothing below this level</param>
/// <param name="Limit">At most this many, the newest of those that match; what else matched after <paramref name="After"/> is counted as missed</param>
public sealed record LogQuery(long After = 0, LogLevel Minimum = LogLevel.Information, int Limit = 1000)
{

    /// <summary>
    /// Only the events of the lambda of this id, where it is given - what an
    /// owner's log is read by.
    /// </summary>
    public long? LambdaId { get; init; }

    /// <summary>
    /// Only the events of the lambda that had this public key at the time,
    /// where it is given - what the operator filters by.
    /// </summary>
    public string? PublicKey { get; init; }

    /// <summary>
    /// Which of a lambda's events: all of them, those of the lambda itself, or
    /// those of one feature's preview.
    /// </summary>
    public LogFeatures Features { get; init; } = LogFeatures.All;

    /// <summary>
    /// Only the events of callers whose address contains this, ignoring case -
    /// the claimed address or the one it came through.
    /// </summary>
    public string? Client { get; init; }

}
