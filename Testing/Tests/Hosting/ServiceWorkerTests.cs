using System.Net;

using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Services.Deployment.Model;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

namespace GenHTTP.Lambda.Tests.Hosting;

/// <summary>
/// A service worker registered for the whole of a host sees every page that
/// browser opens there afterwards - so a lambda answering on the platform's
/// own host may not widen a worker's scope beyond its own path.
/// </summary>
[TestClass]
public sealed class ServiceWorkerTests
{

    private const string Worker = """
        return Inline.Create()
                     .Get("sw.js", (IRequest request) => request.Respond()
                                                                .Header("Service-Worker-Allowed", "/")
                                                                .Content("self.addEventListener('fetch', () => {});")
                                                                .Build());
        """;

    /// <remarks>
    /// Where lambdas answer below a path, see <see cref="CommunityTests"/>.
    /// </remarks>
    [TestMethod]
    public async Task ALambdaAtAHostOfItsOwnDecidesItsWorkersScopeButItsPreviewOnThePlatformsHostDoesNot()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        await ALambdaAtAHostOfItsOwnDecidesItsWorkersScopeAsync(fixture);
        await APreviewMayNotTakeOverThePlatformAsync(fixture);
    }

    private static async Task ALambdaAtAHostOfItsOwnDecidesItsWorkersScopeAsync(LambdaFixture fixture)
    {
        var lambda = await fixture.CreateLambdaAsync("worker");

        await fixture.DeployAsync(lambda.PrivateKey, Worker);

        using var script = await fixture.GetAsync("http://worker.localhost/sw.js");

        Assert.AreEqual(HttpStatusCode.OK, script.StatusCode);
        Assert.AreEqual("/", string.Join(",", script.Headers.GetValues("Service-Worker-Allowed")));
    }

    private static async Task APreviewMayNotTakeOverThePlatformAsync(LambdaFixture fixture)
    {
        var lambda = await fixture.CreateLambdaAsync("drafted");

        using var created = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/features", new CreateFeatureRequest("Offline"));

        var feature = await created.GetContentAsync<FeatureResponse>();

        using var put = await fixture.SendAsync(HttpMethod.Put, $"/api/v1/lambdas/{lambda.PrivateKey}/features/{feature.Key}/files",
                                                new FeatureFilesRequest([new LambdaFile(LambdaSource.EntryName, Worker)]));

        Assert.AreEqual(HttpStatusCode.OK, put.StatusCode, await put.Content.ReadAsStringAsync());

        using var started = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/features/{feature.Key}/preview/start");

        Assert.AreEqual(HttpStatusCode.OK, started.StatusCode, await started.Content.ReadAsStringAsync());

        using var script = await fixture.GetAsync(feature.PreviewPath + "sw.js");

        Assert.AreEqual(HttpStatusCode.InternalServerError, script.StatusCode);

        StringAssert.Contains(await script.GetContentAsync(), "Service-Worker-Allowed");
        Assert.IsFalse(script.Headers.Contains("Service-Worker-Allowed"));
    }

}
