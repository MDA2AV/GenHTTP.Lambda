namespace GenHTTP.Lambda.Services.Logging;

/// <summary>
/// What the log answered a reader.
/// </summary>
/// <param name="Lines">The lines, oldest first</param>
/// <param name="Cursor">Where to carry on from: the position to ask after next time</param>
/// <param name="Missed">How many came after the reader's position and are not among the lines - gone from the log, or more than it asked for</param>
public sealed record LogRead(IReadOnlyList<LogLine> Lines, long Cursor, int Missed)
{

    /// <summary>
    /// The answer of a log that cannot be read here.
    /// </summary>
    public static LogRead Nothing { get; } = new([], 0, 0);

}
