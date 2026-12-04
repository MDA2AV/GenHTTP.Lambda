using GenHTTP.Api.Content.Documentation;
using GenHTTP.Api.Protocol;

using GenHTTP.Lambda.Api.Infrastructure;
using GenHTTP.Lambda.Api.Model;
using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Integrations.Logging;
using GenHTTP.Lambda.Services.Data;
using GenHTTP.Lambda.Services.Connectivity;
using GenHTTP.Lambda.Services.Logging;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Services.Secrets;
using GenHTTP.Lambda.Services.Telemetry;
using GenHTTP.Lambda.Services.Workspace;
using GenHTTP.Lambda.Services.Settings;

using GenHTTP.Modules.Webservices;

namespace GenHTTP.Lambda.Api;

/// <remarks>
/// The owner's slice of what the operator sees across the installation, and
/// behind the same thing everything else about a lambda is: its editor key.
/// Everything here is filtered by the identity the key resolves to rather
/// than by the public key, because a public key can be given up and claimed
/// again, and what was said under it before belongs to whoever said it.
/// </remarks>
[Tag(ApiDocumentation.Monitoring)]
[Summary("How a lambda is doing: the whole of it at a glance, its traffic, and its log.")]
[Remarks("""
         `GET …/summary` answers the question *is this all right?* in one call: whether it is online, how it is used,
         whether it is failing, what it keeps, and how much of its allowances that takes - what an agent asks after deploying
         to see whether it works.

         Traffic is counted in memory: a restart of the server starts the counting again. The log is the installation's, as
         its log integration keeps it - the platform's own holds the newest few thousand lines of every lambda together in
         memory, so a busy neighbour shortens how far back it reaches, and a restart empties it; an installation that sends
         its log elsewhere answers `readable: false` and no lines. Both are for watching, not keeping; what is counted of
         visitors over time is under *Analytics*. Neither ever holds a visitor's address.
         """)]
[Response(ResponseStatus.NotFound, ApiDocumentation.NoLambda, Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
public sealed class MonitoringResource(ILambdaCatalog catalog, ILambdaLookup lambdas, ILambdaVersioning versions, IWorkspaceService workspace, ISecretService secrets, IDataService data,
                                       ITelemetryService telemetry, ILogService log, LambdaOptions options, ILimitsService limits,
                                       IConnectivityService connectivity)
{
    private readonly LambdaSummaries _summaries = new(catalog, lambdas, versions, workspace, secrets, data, telemetry, log, limits, connectivity);

    #region Functionality

    [ResourceMethod("lambdas/:privateKey/summary")]
    [Summary("Reads the whole of a lambda at a glance")]
    [Remarks("""
             Whether it is online and with which version, its traffic over the last hour and day, its last few problems, what
             its version and its data take, its limits, and what its documentation says. The figures about code and storage
             are about the version online, or the newest where none is.
             """)]
    [return: Summary("The lambda at a glance")]
    public async ValueTask<LambdaSummaryResponse> Summary([Summary(ApiDocumentation.PrivateKey)] string privateKey)
        => await _summaries.OfAsync(privateKey);

    [ResourceMethod("lambdas/:privateKey/traffic")]
    [Summary("Reads the traffic of a lambda")]
    [Remarks("""
             The last hour by the minute, the last day by the quarter hour, how requests were answered, what was asked for and
             at which of its addresses. Counted in memory since the server last started, which `since` says.
             """)]
    [return: Summary("Its traffic since the server came up")]
    public async ValueTask<LambdaTraffic> Traffic([Summary(ApiDocumentation.PrivateKey)] string privateKey)
        => telemetry.DescribeLambda(await lambdas.RequireIdAsync(privateKey));

    [ResourceMethod("lambdas/:privateKey/logs")]
    [Summary("Reads the log of a lambda")]
    [Remarks("""
             Its requests, what its code printed, and what the server said while serving it - a handler that threw, a request
             that timed out. Oldest first. To follow it, pass the `cursor` of each answer as `since` of the next; `missed` says
             how many lines went by unread in between. Requests are logged as warnings when they were answered with a client
             error and as errors with a server error. The previews of its features have logs of their own. Where the
             installation sends its log elsewhere, it cannot be read here: the answer says `readable: false` and holds no lines.
             """)]
    [return: Summary("The lines, and where to carry on from")]
    public async ValueTask<OwnerLogResponse> Logs([Summary(ApiDocumentation.PrivateKey)] string privateKey,
                                 [Summary("The `cursor` of the previous answer: only what came after it. Left out, the last 500 lines.")] long? since,
                                 [Summary("The lowest level to answer with: `debug`, `info` (the default), `warn` or `error`")] string? level,
                                 [Summary("At most this many lines, up to 2000; by default 500, or 1000 with `since`")] int? limit)
    {
        var id = await lambdas.RequireIdAsync(privateKey);

        var wanted = Math.Clamp(limit ?? (since.HasValue ? 1000 : 500), 1, 2000);

        var read = await log.ReadAsync(new LogQuery(since ?? 0, LogLevelNames.Parse(level), wanted) { LambdaId = id, Features = LogFeatures.None });

        return Answer(read, log.Capabilities, options);
    }

    #endregion

    #region Helpers

    internal static OwnerLogEntry Describe(LogLine line)
        => new(line.Seq, line.At, line.Level, line.Source, line.Text, line.Detail, line.Country, line.Agent, line.Repeats, line.Domain);

    /// <summary>
    /// A page of a lambda's log - or of a preview's - as its owner reads it.
    /// </summary>
    internal static OwnerLogResponse Answer(LogRead read, LogCapabilities capabilities, LambdaOptions options)
        => new([.. read.Lines.Select(Describe)], read.Cursor, read.Missed, options.CaptureLambdaOutput, capabilities.Reads, capabilities.Holds != null);

    #endregion

}
