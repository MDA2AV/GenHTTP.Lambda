namespace GenHTTP.Lambda.Integrations.Logging;

/// <summary>
/// What a log answered to a query.
/// </summary>
/// <param name="Entries">The events, oldest first</param>
/// <param name="Cursor">The position to ask after next time (<see cref="LogQuery.After"/>): the newest the log had, matched or not</param>
/// <param name="Missed">How many came after the reader's position and are not among the entries - gone from the log, or more than it asked for. Zero for a reader without a position.</param>
public sealed record LogPage(IReadOnlyList<LogEntry> Entries, long Cursor, int Missed);
