using GenHTTP.Api.Content.Documentation;

namespace GenHTTP.Lambda.Rest.Model;

[Summary("A page of the server's log, and where to carry on from.")]
public sealed record LogResponse(
    [Summary("The lines, oldest first")]
    IReadOnlyList<LogEntry> Lines,
    [Summary("The newest sequence held; pass it as `since` to read what comes after")]
    long Cursor,
    [Summary("Lines that were dropped before the reader got to them, because the ring went round or more matched than were asked for")]
    int Missed,
    [Summary("How many lines the log holds in all, where it holds a fixed number in memory - the platform's own does; absent for a log kept elsewhere")]
    int? Capacity,
    [Summary("How many lines were written since the server came up, where the log holds them in memory")]
    long? Written,
    [Summary("Whether what lambdas print is kept")]
    bool Capturing,
    [Summary("Whether the address a request came from is recorded")]
    bool Addresses,
    [Summary("How the run before this one ended, where it did not end cleanly; absent on a first start and after a clean stop")]
    PreviousRun? Previous,
    [Summary("Whether the log can be read here. False where the installation sends it elsewhere, such as to a log server of its own: the lines are always empty, and the log is read there")]
    bool Readable,
    [Summary("Whether the log lists its callers (`GET /logs/callers`)")]
    bool Callers,
    [Summary("What keeps the log: the name of the log integration, such as `Local` - `GET /admin/integrations` says where")]
    string? Integration
);
