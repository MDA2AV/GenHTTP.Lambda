using System.Net;
using System.Text.Json;

using GenHTTP.Lambda.Tests.Infrastructure;

namespace GenHTTP.Lambda.Tests.Web;

/// <summary>
/// Live instance figures on the cloud host: unauthenticated at <c>/stats</c>,
/// counting every app on the instance and absent on the community edition.
/// </summary>
[TestClass]
public sealed class CloudStatsTests
{

    private const string SimpleApp = """
        using GenHTTP.Api.Content;
        using GenHTTP.Modules.IO;

        return Content.From(Resource.FromString("hello"));
        """;

    [TestMethod]
    public async Task CloudExposesLiveInstanceStatsWithoutAuthentication()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        // one deployed app and one offline app so both are counted
        var online = await fixture.CreateLambdaAsync();
        await fixture.DeployAsync(online.PrivateKey, SimpleApp);

        await fixture.CreateLambdaAsync();

        using var response = await fixture.GetAsync("/stats", accept: "application/json");

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode, "cloud serves /stats without authentication");
        Assert.AreEqual("application/json", response.Content.Headers.ContentType?.MediaType, "stats answer as JSON");
        Assert.AreEqual("public, max-age=60", response.Headers.CacheControl?.ToString(), "stats carry a short cache header");

        using var document = JsonDocument.Parse(await response.Content.ReadAsStringAsync());
        var root = document.RootElement;

        var apps = root.GetProperty("apps").GetInt32();
        var requestsPerDay = root.GetProperty("requestsPerDay").GetInt64();
        var memoryBytes = root.GetProperty("memoryBytes").GetInt64();
        var cpuPercentage = root.GetProperty("cpuPercentage").GetDouble();

        Assert.IsGreaterThanOrEqualTo(2, apps, "both online and offline apps are counted");
        Assert.IsGreaterThanOrEqualTo(0, requestsPerDay, "requests per day is non-negative");
        Assert.IsGreaterThan(0, memoryBytes, "working set memory is reported in bytes");
        Assert.IsGreaterThanOrEqualTo(0, cpuPercentage, "CPU usage percentage is non-negative");
    }

    [TestMethod]
    public async Task CommunityDoesNotExposeCloudStats()
    {
        await using var fixture = await LambdaFixture.CreateCommunityAsync();

        using var response = await fixture.GetAsync("/stats", accept: "application/json");

        Assert.AreEqual(HttpStatusCode.NotFound, response.StatusCode, "community edition does not serve /stats");
    }

}
