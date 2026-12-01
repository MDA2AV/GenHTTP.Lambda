using System.Diagnostics;

using GenHTTP.Api.Content;
using GenHTTP.Api.Protocol;

using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Integrations.Logging;
using GenHTTP.Lambda.Services.Hosting;
using GenHTTP.Lambda.Services.Logging;
using GenHTTP.Lambda.Services.Protection;
using GenHTTP.Lambda.Services.Visits;

using GenHTTP.Modules.DependencyInjection;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Services.Diagnostics;

/// <summary>
/// Names the caller on every event a request causes, and hands the log the
/// event of how the request itself went.
/// </summary>
/// <remarks>
/// The engine can log a line per request, but it has only the parts it needs
/// - the method, the path, the status - and not who was asking, which is the
/// first thing wanted when a path is being hit five hundred times a minute and
/// nobody knows by what. So this one is handed over instead, and the engine's
/// is switched off (see Application.Configure). How it reads is the log's and
/// its doors' to decide; this says what happened.
///
/// Outermost, so the mark is in place before anything below can log under it,
/// and so the duration covers the whole answer rather than the part after the
/// throttle let it through.
/// </remarks>
public sealed class CallerConcern(ILogService log, GeoTable geo, GeoPlaces places, IDomainRegistry domains,
                                  LambdaOptions options) : IDependentConcern
{

    public async ValueTask<IResponse?> HandleAsync(IHandler content, IRequest request)
    {
        // decided here, before anything below can read a body and take the
        // headers with it, and remembered on the request for the router
        var host = request.ResolveHost(domains);

        var caller = CallerInfo.From(request, options.LogClientAddress, options.Geo ? geo : null,
                                     options.GeoPlaces ? places : null, host?.Name);

        var started = Stopwatch.GetTimestamp();

        using (Caller.Enter(caller))
        {
            IResponse? response = null;

            try
            {
                response = await content.HandleAsync(request);

                return response;
            }
            finally
            {
                Record(caller, request, response, Stopwatch.GetElapsedTime(started));
            }
        }
    }

    /// <summary>
    /// Whether this is an owner's control center asking how their lambda is
    /// doing, which it does every few seconds for as long as it is open.
    /// </summary>
    /// <remarks>
    /// The same reasoning as the panel's tail, for the same reason: a page
    /// that polls would otherwise become most of what the log holds.
    /// </remarks>
    private static bool Watching(CallerInfo caller)
        => caller.Domain == null
        && caller.Method == "GET"
        && caller.Path.StartsWith(PlatformRoutes.ApiBase + "/lambdas/", StringComparison.Ordinal)
        && (caller.Path.EndsWith("/logs", StringComparison.Ordinal)
         || caller.Path.EndsWith("/traffic", StringComparison.Ordinal)
         || caller.Path.EndsWith("/summary", StringComparison.Ordinal));

    private void Record(CallerInfo caller, IRequest request, IResponse? response, TimeSpan took)
    {
        /*
         * Reading the log does not fill the log.
         *
         * The panel asks for the tail every second and a half and each ask is
         * a request like any other, so left in it becomes most of what there
         * is to read - measured at four in every five lines - and pushes what
         * somebody opened the page for out of the ring. It was suppressed
         * when these lines came from the engine and the suppression was lost
         * when they started coming from here.
         */
        if ((caller.Domain == null && caller.Path.StartsWith(PlatformRoutes.ApiBase + "/logs", StringComparison.Ordinal)) || Watching(caller))
        {
            return;
        }

        /*
         * A request a lambda or a preview answered was measured once, as the
         * visit it was (see LambdaVisitConcern), and the line says what the
         * lambda's figures say. Only a request to the platform, or one no
         * lambda was found for, is measured here.
         */
        var visit = request.GetVisit();

        // nothing answered is a not found by the time the client sees it
        var status = visit?.Status ?? (response != null ? (int)response.Status : 404);

        var bytes = visit?.Bytes ?? (long)(response?.Content?.Length ?? 0);

        took = visit?.Elapsed ?? took;

        var level = status >= 500 ? LogLevel.Error : status >= 400 ? LogLevel.Warning : LogLevel.Information;

        // resolved by a concern below this one, so by the time the answer is
        // on its way back the request knows which lambda it reached - even
        // where it never got to be a visit, refused by the rate limit
        var lambda = visit?.Lambda ?? request.GetLambda();

        log.Write(new LogRequest(DateTimeOffset.UtcNow, level,
                                 lambda != null ? new LogLambda(lambda.Id, lambda.PublicKey, lambda.Feature?.Id) : null,
                                 caller.Log, caller.Method, caller.Path, status, bytes, took));
    }

}
