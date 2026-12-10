using GenHTTP.Api.Content.Documentation;

namespace GenHTTP.Lambda.Rest.Model;

[Summary("A page of a lambda's log, and where to carry on from.")]
public sealed record OwnerLogResponse(
    [Summary("The lines, oldest first")]
    IReadOnlyList<OwnerLogEntry> Lines,
    [Summary("The newest sequence held; pass it as `since` to read what comes after")]
    long Cursor,
    [Summary("Lines that were dropped before this reader got to them, because the ring went round or more matched than were asked for")]
    int Missed,
    [Summary("Whether what lambdas print is kept at all on this installation")]
    bool Capturing,
    [Summary("Whether the log can be read here. False where the installation sends it elsewhere, such as to a log server of its operator's: the lines are always empty, and the operator reads it there")]
    bool Readable,
    [Summary("Whether the log is held in memory: it reaches back as far as the newest few thousand lines of the whole installation, and is empty after a restart")]
    bool Memory
);
