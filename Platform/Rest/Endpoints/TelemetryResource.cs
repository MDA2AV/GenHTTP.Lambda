using GenHTTP.Api.Content.Documentation;
using GenHTTP.Api.Protocol;

using GenHTTP.Lambda.Rest.Infrastructure;
using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Infrastructure;
using GenHTTP.Lambda.Services.Operator;
using GenHTTP.Lambda.Services.Telemetry;

using GenHTTP.Modules.Webservices;

namespace GenHTTP.Lambda.Rest;

/// <summary>
/// What the process looks like from the inside, so a long run can be watched
/// rather than guessed at.
/// </summary>
/// <remarks>
/// For the operator only, behind the token (see <see cref="AdminAuthentication"/>):
/// the owner of a lambda sees its own figures in the editor, and nobody sees
/// everybody's.
/// </remarks>
[Tag(ApiDocumentation.Telemetry)]
[Summary("What the server process looks like from the inside, so a long run can be watched rather than guessed at.")]
[Remarks("""
         Readings of memory, the collector, the threads and the connections, taken on an interval and kept in memory, and what
         happened on the platform per day. Only the public key identifies a lambda here.
         """)]
public sealed class TelemetryResource(IOperatorMonitoring monitoring, ITelemetryService telemetry)
{

    [ResourceMethod]
    [Summary("Reads the telemetry of the server")]
    [return: Summary("What is running, what it did, and the readings taken while it did")]
    public async ValueTask<TelemetryResponse> Get(IRequest request, [Summary("How far back the readings reach, in minutes: 1 to 1440, as far as they are kept")] int minutes = 60,
                                 [Summary("How far back the events reach, in days: 1 to 365")] int days = 30)
    {
        var snapshot = await monitoring.ReadTelemetryAsync(request.Server, minutes, days);

        var server = snapshot.Server;
        var traffic = snapshot.Traffic;
        var platform = snapshot.Platform;

        return new TelemetryResponse(
            new ServerDescription(
                server.Engine,
                server.Version,
                server.Framework,
                server.Runtime,
                server.ServerGc,
                server.Processors,
                server.Started,
                server.UptimeSeconds,
                server.SharedProcess
            ),
            new TrafficDescription(
                traffic.Requests,
                traffic.Failed,
                traffic.Upgrades,
                traffic.OpenSockets
            ),
            new PlatformDescription(platform.Lambdas, platform.Online, platform.Versions),
            snapshot.Latest,
            snapshot.IntervalSeconds,
            snapshot.Series,
            snapshot.Events
        );
    }

    [ResourceMethod("lambdas")]
    [Summary("Reads what each lambda has been doing")]
    [Remarks("Only the public key identifies a lambda here - the editor key, the code and the visitors are not part of it. A lambda nobody called is not listed.")]
    [return: Summary("Every lambda that was called, and the totals")]
    public ActivityResponse GetLambdas()
    {
        var activity = telemetry.DescribeLambdas();

        return new ActivityResponse(
            activity,
            activity.Sum(a => a.Requests),
            activity.Sum(a => a.Upgrades)
        );
    }

}
