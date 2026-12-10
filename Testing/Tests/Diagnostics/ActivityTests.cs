using System.Net;

using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Services.Telemetry;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

using Microsoft.Extensions.DependencyInjection;

namespace GenHTTP.Lambda.Tests.Diagnostics;

/// <summary>
/// What each lambda is recorded as having done.
/// </summary>
[TestClass]
public sealed class ActivityTests
{

    [TestMethod]
    public async Task WhatEachLambdaServedIsCountedAgainstItBusiestFirst()
    {
        await using var fixture = await LambdaFixture.CreateAsync(LambdaFixture.WithPanel);

        var lambdas = new Dictionary<string, string>();

        foreach (var key in new[] { "busy", "quiet", "measured", "temporary" })
        {
            var lambda = await fixture.CreateLambdaAsync(key);

            await fixture.DeployAsync(lambda.PrivateKey, $"return Inline.Create().Get(() => \"{key} 0123456789\");");

            lambdas[key] = lambda.PrivateKey;
        }

        var broken = await fixture.CreateLambdaAsync("broken");

        await fixture.DeployAsync(broken.PrivateKey, """
            return Inline.Create().Get(() => { throw new InvalidOperationException("boom"); return "never"; });
            """);

        for (var i = 0; i < 3; i++)
        {
            using (await fixture.GetAsync("http://busy.localhost/")) { }
        }

        foreach (var key in new[] { "measured", "temporary", "broken" })
        {
            using (await fixture.GetAsync($"http://{key}.localhost/")) { }
        }

        var activity = await DescribeAsync(fixture);

        Assert.AreEqual(3, activity.Lambdas.Single(l => l.PublicKey == "busy").Requests);
        Assert.AreEqual("busy", activity.Lambdas[0].PublicKey, "the busiest comes first");
        Assert.IsEmpty(activity.Lambdas.Where(l => l.PublicKey == "quiet"), "a lambda nobody visited has nothing to show");

        var failing = activity.Lambdas.Single(l => l.PublicKey == "broken");

        Assert.AreEqual(1, failing.Requests);
        Assert.AreEqual(1, failing.Failed, "a failing lambda is counted as failing");

        // timing and volume are recorded
        var measured = activity.Lambdas.Single(l => l.PublicKey == "measured");

        Assert.IsGreaterThan(0, measured.AverageMillis);
        Assert.IsGreaterThanOrEqualTo(measured.AverageMillis, measured.SlowestMillis);
        Assert.IsGreaterThan(0, measured.BytesOut);
        Assert.IsNotNull(measured.LastSeen);
        Assert.AreEqual(0, measured.Failed);

        // it is only the serving that is kept back from others, not the counting
        Assert.ContainsSingle(fixture.Platform.Services.GetRequiredService<LambdaTelemetry>().Describe().Where(l => l.PublicKey == "measured"));

        // and deleting a lambda forgets it
        Assert.ContainsSingle(activity.Lambdas.Where(l => l.PublicKey == "temporary"));

        await fixture.Catalog.DeleteAsync(lambdas["temporary"]);

        Assert.IsEmpty((await DescribeAsync(fixture)).Lambdas.Where(l => l.PublicKey == "temporary"));
    }

    [TestMethod]
    public async Task ALambdaThatTimesOutIsRecordedAsFailing()
    {
        // a second to answer in, and a lambda that takes longer
        await using var fixture = await LambdaFixture.CreateAsync(o => LambdaFixture.WithPanel(o) with { ExecutionTimeout = TimeSpan.FromSeconds(1) });

        var lambda = await fixture.CreateLambdaAsync("dawdler");

        await fixture.DeployAsync(lambda.PrivateKey, """
            return Inline.Create().Get(async () => { await Task.Delay(TimeSpan.FromSeconds(5)); return "late"; });
            """);

        using var response = await fixture.GetAsync("http://dawdler.localhost/");

        Assert.AreEqual(HttpStatusCode.GatewayTimeout, response.StatusCode);

        var entry = (await DescribeAsync(fixture)).Lambdas.Single(l => l.PublicKey == "dawdler");

        // what the visitor got, not what the lambda eventually managed
        Assert.AreEqual(1, entry.Requests);
        Assert.AreEqual(1, entry.Failed, "a request nobody got an answer to is not a success");
        Assert.IsLessThan(5000, entry.AverageMillis, "and it is timed to the giving up, not to the finishing");
    }

    private static async Task<ActivityResponse> DescribeAsync(LambdaFixture fixture)
    {
        using var response = await fixture.GetAsOperatorAsync("/api/v1/telemetry/lambdas");

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);

        return await response.GetContentAsync<ActivityResponse>();
    }

}
