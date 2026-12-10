using System.Net;

using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Services.Telemetry;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

using Microsoft.Extensions.DependencyInjection;

namespace GenHTTP.Lambda.Tests.Diagnostics;

/// <summary>
/// What the server reports about itself while it runs - to its operator only,
/// which <see cref="Api.AdminTests"/> holds it to.
/// </summary>
[TestClass]
public sealed class TelemetryTests
{

    [TestMethod]
    public async Task TheServerCountsWhatItServesAndDescribesItselfToTheOperator()
    {
        await using var fixture = await LambdaFixture.CreateAsync(LambdaFixture.WithPanel);

        using (var response = await fixture.GetAsOperatorAsync("/api/v1/telemetry"))
        {
            var telemetry = await response.GetContentAsync<TelemetryResponse>();

            Assert.IsNotEmpty(telemetry.Server.Engine);
            Assert.IsNotEmpty(telemetry.Server.Runtime);
            Assert.IsGreaterThanOrEqualTo(1, telemetry.Server.Processors);
            Assert.IsGreaterThan(0, telemetry.Latest.ManagedBytes, "a running process holds a heap");
        }

        // more than a day is clamped rather than refused
        using (var response = await fixture.GetAsOperatorAsync("/api/v1/telemetry?minutes=100000"))
        {
            Assert.IsNotNull((await response.GetContentAsync<TelemetryResponse>()).Latest);
        }

        var counted = fixture.Platform.Services.GetRequiredService<ITelemetryService>();

        // requests are counted, and server errors apart from them
        var requests = counted.TotalRequests;
        var failed = counted.TotalFailed;

        using (await fixture.GetAsync("/api/v1/system")) { }

        Assert.IsGreaterThan(requests, counted.TotalRequests);

        // a lambda that does not exist is a 404, which is not the server failing
        using (await fixture.GetAsync("/api/v1/lambdas/nosuchkey")) { }

        Assert.AreEqual(failed, counted.TotalFailed, "a client error is not a server error");

        // samples accumulate into a series, oldest first
        counted.Sample();
        counted.Sample();

        var series = counted.Series(TimeSpan.FromMinutes(5));

        Assert.IsGreaterThanOrEqualTo(2, series.Count);
        Assert.IsTrue(series[0].Taken <= series[^1].Taken, "the series runs oldest first");

        // and upgraded connections are counted apart from answers
        var lambda = await fixture.CreateLambdaAsync("sockets");

        await fixture.DeployAsync(lambda.PrivateKey, """
            return Websocket.Functional()
                            .OnMessage((connection, message) => connection.WritePayloadAsync("hello"));
            """);

        var upgrades = counted.TotalUpgrades;

        using var client = new System.Net.WebSockets.ClientWebSocket();

        using var timeout = new CancellationTokenSource(TimeSpan.FromSeconds(30));

        await fixture.ConnectAsync(client, "http://sockets.localhost/", timeout.Token);

        // open sockets are read from /proc and leave loopback out, so the
        // socket opened here is never among them - only the upgrade is ours
        Assert.IsGreaterThan(upgrades, counted.TotalUpgrades);
    }

}
