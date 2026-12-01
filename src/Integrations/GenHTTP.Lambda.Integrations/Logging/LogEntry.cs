namespace GenHTTP.Lambda.Integrations.Logging;

/// <summary>
/// An event as a log gives it back.
/// </summary>
/// <param name="Position">
/// Where it is in the log: larger for what came later, never given twice. A
/// reader carries on after the last one it saw.
/// </param>
/// <param name="Event">
/// The event as the log kept it - at least its time, level, lambda, caller and
/// what it says; a log may leave out what nobody reads back, such as a
/// record's properties, and cut what is long.
/// </param>
/// <param name="Repeats">How many events this one stands for: a log may keep a run of identical ones as one, counted. One is itself alone.</param>
public sealed record LogEntry(long Position, LogEvent Event, int Repeats = 1);
