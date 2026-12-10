using GenHTTP.Api.Content.Documentation;

using GenHTTP.Lambda.Rest.Infrastructure;
using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Infrastructure;
using GenHTTP.Lambda.Services.Logging;
using GenHTTP.Lambda.Services.Operator;

using GenHTTP.Modules.Webservices;

namespace GenHTTP.Lambda.Rest;

/// <summary>
/// What the server and the lambdas on it have been saying.
/// </summary>
/// <remarks>
/// Behind the token, see <see cref="AdminAuthentication"/>: this is whatever a
/// stranger's code decided to print, which can be anything it saw.
/// </remarks>
[Tag(ApiDocumentation.ServerLog)]
[Summary("What the server and the lambdas on it have been saying.")]
[Remarks("""
         The installation's log, as its log integration keeps it: the requests, what lambdas printed, and what the server
         said. The platform's own holds the newest few thousand lines in memory, shared by everything on the installation,
         and loses them on a restart; an installation that sends its log elsewhere - to a log server of its own - answers
         `readable: false` and no lines, and is read there. Behind the token, since it holds whatever a stranger's code
         decided to print - and, where the operator records them, the addresses of callers.
         """)]
public sealed class LogResource(IOperatorMonitoring monitoring, ILogService log)
{

    #region Functionality

    [ResourceMethod]
    [Summary("Reads the log, oldest first")]
    [Remarks("To follow it, pass the `cursor` of each answer as `since` of the next. Arriving without one reads only the tail, not the whole log.")]
    [return: Summary("The lines, and where to carry on from")]
    public async ValueTask<LogResponse> Get([Summary("The `cursor` of the previous answer: only what came after it. Left out, the last 1000 lines.")] long? since,
                                            [Summary("Only the lines of the lambda of this public key")] string? lambda,
                                            [Summary("The lowest level to answer with: `trace`, `debug`, `info` (the default), `warn`, `error` or `critical`")] string? level,
                                            [Summary("Only the lines about the caller of this address")] string? client,
                                            [Summary("At most this many lines; by default 1000, or 2000 with `since`")] int? limit)
    {
        // a reader carrying a cursor wants what is new, which is little; one
        // arriving without one wants a screenful of history, and how much of a
        // screenful is its own business
        var wanted = limit ?? (since.HasValue ? 2000 : 1000);

        var snapshot = await monitoring.ReadLogsAsync(since, lambda, level, client, wanted);

        var read = snapshot.Read;
        var capabilities = snapshot.Capabilities;

        return new LogResponse(
            [.. read.Lines.Select(l => new LogEntry(l.Seq, l.At, l.Level, l.Source, l.Lambda, l.Text, l.Detail, l.Client, l.Agent, l.Country, l.Place, l.Repeats, l.Domain))],
            read.Cursor,
            read.Missed,
            capabilities.Holds,
            // positions count the lines one by one in a log held in memory
            capabilities.Holds != null ? read.Cursor : null,
            snapshot.CapturesLambdaOutput,
            snapshot.KeepsAddresses,
            snapshot.PreviousRun is { } last
                ? new PreviousRun(last.Started, last.LastSeen, last.Minutes, last.Signalled,
                                  last.Fault, last.WorkingSet, last.Requests, last.Sockets)
                : null,
            capabilities.Reads,
            capabilities.Callers,
            snapshot.KeptBy
        );
    }

    /// <remarks>
    /// Its own route rather than part of the tail, because it is a pass over
    /// the whole log and the tail is asked for every second and a half.
    /// </remarks>
    [ResourceMethod("callers")]
    [Summary("Lists the callers in the log")]
    [Remarks("Busiest first. Empty where the log does not list its callers - see `callers` of `GET /logs`.")]
    [return: Summary("The callers")]
    public async ValueTask<IReadOnlyList<LogCaller>> GetCallers([Summary("At most this many callers")] int limit = 500)
    {
        var callers = await log.CallersAsync(limit);

        return [.. callers.Select(c => new LogCaller(c.Client, c.Place, c.Country, c.Agent, c.Lines, c.Failed, c.First, c.Last))];
    }

    #endregion

}
