using System.Net;

using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

namespace GenHTTP.Lambda.Tests.Hosting;

/// <summary>
/// An installation can have its lambdas answer below /lambda/ on its own
/// host instead of at subdomains - the way the community edition runs on a
/// single name, such as http://localhost:8080.
/// </summary>
[TestClass]
public sealed class PathHostingTests
{

    private const string Code = """
        return Inline.Create()
                     .Get(() => "home")
                     .Get("start", () => "mine")
                     .Post("items", () => "posted");
        """;

    private const string Domain = "shop.example.com";

    [TestMethod]
    public async Task ALambdaAnswersBelowLambdaOnThePlatformsHostAndAtItsDomainOnceItHasOne()
    {
        await using var fixture = await CreateAsync();

        var lambda = await ServeAsync(fixture, "quiz");

        Assert.AreEqual("http://localhost:8080/lambda/quiz/", lambda.PublicUrl);
        Assert.AreEqual("http://localhost:8080/lambda/quiz/", lambda.Address);

        using (var home = await fixture.GetAsync("/lambda/quiz/"))
        {
            Assert.AreEqual(HttpStatusCode.OK, home.StatusCode);
            Assert.AreEqual("home", await home.GetContentAsync());
        }

        // it routes on what comes after its key, as at a host of its own
        using (var start = await fixture.GetAsync("/lambda/quiz/start"))
        {
            Assert.AreEqual("mine", await start.GetContentAsync(), "the lambda answers at the root of its address, as at a host of its own");
        }

        using (var posted = await fixture.SendAsync(HttpMethod.Post, "/lambda/quiz/items", new { }))
        {
            Assert.AreEqual("posted", await posted.GetContentAsync());
        }

        // its address without the slash is sent to the one with it, or every relative link of its page would leave it
        using (var bare = await fixture.GetAsync("/lambda/quiz?ref=link"))
        {
            Assert.AreEqual(HttpStatusCode.MovedPermanently, bare.StatusCode, "or every relative link of its page would leave it");
            Assert.AreEqual("/lambda/quiz/?ref=link", bare.Headers.Location?.ToString());
        }

        // and one with an empty segment to the one without - never a protocol relative address
        using (var doubled = await fixture.GetAsync("//lambda/quiz"))
        {
            Assert.AreEqual(HttpStatusCode.MovedPermanently, doubled.StatusCode);
            Assert.AreEqual("/lambda/quiz/", doubled.Headers.Location?.ToString(), "never a protocol relative address");
        }

        // the platform answers beside its lambdas, and a subdomain is no lambda where they answer by path
        using (var system = await fixture.GetAsync("/api/v1/system"))
        {
            Assert.AreEqual("http://localhost:8080/lambda/{key}/", (await system.GetContentAsync<PlatformResponse>()).LambdaUrl, "what the pages that ask for a key show around it");
        }

        using (var subdomain = await fixture.GetAsync("http://quiz.localhost/api/v1/system"))
        {
            Assert.AreEqual(HttpStatusCode.OK, subdomain.StatusCode, "the host is the platform's, whatever is in front of it");
        }

        // a key nothing is online at is said plainly - never a page of the platform at a lambda's address
        using (var page = await fixture.GetAsync("/lambda/nobody/", accept: "text/html"))
        {
            Assert.AreEqual(HttpStatusCode.NotFound, page.StatusCode);
            Assert.DoesNotContain(LambdaFixture.SpaMarkup, await page.GetContentAsync(), "never a page of the platform at a lambda's address");
        }

        using (var client = await fixture.GetAsync("/lambda/nobody/", accept: "application/json"))
        {
            Assert.AreEqual(HttpStatusCode.NotFound, client.StatusCode);
            Assert.AreEqual("application/json", client.Content.Headers.ContentType?.MediaType);
        }

        // a lambda with a domain answers there, and its path - however it is spelled - sends visitors on to it
        var shop = await ServeAsync(fixture, "shop");

        await fixture.ChangeTierAsync(shop.PrivateKey, LambdaTier.Production);

        using (var set = await fixture.SendAsync(HttpMethod.Put, $"/api/v1/lambdas/{shop.PrivateKey}/domain", new DomainChangeRequest(Domain)))
        {
            Assert.AreEqual(HttpStatusCode.OK, set.StatusCode, await set.Content.ReadAsStringAsync());
        }

        using (var there = await fixture.GetAsync("/start", host: Domain))
        {
            Assert.AreEqual("mine", await there.GetContentAsync());
        }

        using (var moved = await fixture.GetAsync("/lambda/shop/start?ref=old"))
        {
            Assert.AreEqual(HttpStatusCode.MovedPermanently, moved.StatusCode);
            Assert.AreEqual($"https://{Domain}/start?ref=old", moved.Headers.Location?.ToString());
        }

        foreach (var spelled in new[] { "/Lambda/shop/start", "//lambda/shop/start", "/lambda//shop/start" })
        {
            using var response = await fixture.GetAsync(spelled);

            Assert.AreEqual(HttpStatusCode.MovedPermanently, response.StatusCode, spelled);
            Assert.AreEqual($"https://{Domain}/start", response.Headers.Location?.ToString(), spelled);
        }

        using var root = await fixture.GetAsync("/lambda/shop");

        Assert.AreEqual($"https://{Domain}/", root.Headers.Location?.ToString());
    }

    #region Helpers

    private static Task<LambdaFixture> CreateAsync() => LambdaFixture.CreateAsync(o => o with { Addressing = LambdaAddressing.Paths });

    private static async Task<LambdaResponse> ServeAsync(LambdaFixture fixture, string key)
    {
        var lambda = await fixture.CreateLambdaAsync(key);

        var deployment = await fixture.DeployAsync(lambda.PrivateKey, Code);

        return deployment.Lambda!;
    }

    #endregion

}
