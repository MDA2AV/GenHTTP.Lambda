using System.Diagnostics;
using System.Net;

using GenHTTP.Lambda.Api.Model;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Services.Diagnostics;
using GenHTTP.Lambda.Services.Logging;
using GenHTTP.Lambda.Services.Hosting;
using GenHTTP.Lambda.Services.Telemetry;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace GenHTTP.Lambda.Tests.Hosting;

/// <summary>
/// A premium lambda answering at a domain of its own, and everything that
/// has to stay true of it there.
/// </summary>
[TestClass]
public sealed class DomainTests
{

    private const string Domain = "shop.example.com";

    /// <summary>
    /// A domain pointed at the server that no lambda has.
    /// </summary>
    private const string Unclaimed = "unclaimed.example.com";

    /// <summary>
    /// Where the installation says it is found, which is what tells its own
    /// names from everybody else's.
    /// </summary>
    private const string PublicUrl = "https://genhttp.dev";

    /// <summary>
    /// Answers at its root and at a path the platform has a route of its own
    /// for, so a request that reached the platform instead is told apart.
    /// </summary>
    private const string Code = """
        return Inline.Create()
                     .Get(() => "home")
                     .Get("start", () => "mine");
        """;

    #region Reaching it

    [TestMethod]
    public async Task ThePremiumLambdaAnswersAtItsDomain()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        await ServeAsync(fixture, "shop");

        using var home = await fixture.GetAsync("/", host: Domain);

        Assert.AreEqual(HttpStatusCode.OK, home.StatusCode);
        Assert.AreEqual("home", await home.GetContentAsync());
    }

    [TestMethod]
    public async Task EveryPathOfTheDomainBelongsToTheLambda()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        await ServeAsync(fixture, "shop");

        // the platform answers /start itself; at the domain it is the lambda's
        using var start = await fixture.GetAsync("/start", host: Domain);

        Assert.AreEqual("mine", await start.GetContentAsync());

        using var api = await fixture.GetAsync("/api/v1/system", host: Domain);

        Assert.AreEqual(HttpStatusCode.NotFound, api.StatusCode, "the platform's API is not reachable through somebody's domain");
    }

    [TestMethod]
    public async Task ThePortAndCaseOfTheHostDoNotMatter()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        await ServeAsync(fixture, "shop");

        using var response = await fixture.GetAsync("/", host: "Shop.Example.COM:8080");

        Assert.AreEqual("home", await response.GetContentAsync());
    }

    [TestMethod]
    public async Task ItsAddressSendsVisitorsOnToItsDomain()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        await ServeAsync(fixture, "shop");

        using var response = await fixture.GetAsync("http://shop.localhost/start?ref=old");

        Assert.AreEqual(HttpStatusCode.MovedPermanently, response.StatusCode, "the domain is where it answers now, the one address search engines should keep");
        Assert.AreEqual($"https://{Domain}/start?ref=old", response.Headers.Location?.ToString(), "with the path and the query it was asked for");

        using var old = await fixture.GetAsync("/lambda/shop/start");

        Assert.AreEqual($"https://{Domain}/start", old.Headers.Location?.ToString(), "the path it had on the platform goes straight there, too");
    }

    [TestMethod]
    public async Task TheWwwOfItsDomainSendsVisitorsOnToTheDomain()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        await ServeAsync(fixture, "shop");

        using var page = await fixture.GetAsync("/start?ref=old", host: $"WWW.{Domain}:80");

        Assert.AreEqual(HttpStatusCode.MovedPermanently, page.StatusCode, "one name for search engines to keep, the one the owner entered");
        Assert.AreEqual($"https://{Domain}/start?ref=old", page.Headers.Location?.ToString(), "with the path and the query it was asked for");

        using var posted = await fixture.SendAsync(HttpMethod.Post, "/items", host: $"www.{Domain}");

        Assert.AreEqual(HttpStatusCode.PermanentRedirect, posted.StatusCode, "followed with the same method and body");
        Assert.AreEqual($"https://{Domain}/items", posted.Headers.Location?.ToString());
    }

    [TestMethod]
    public async Task ADomainEnteredWithWwwIsServedThereAndOnlyThere()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var lambda = await fixture.CreateLambdaAsync("shop");

        await fixture.DeployAsync(lambda.PrivateKey, Code);

        await fixture.ChangeTierAsync(lambda.PrivateKey, LambdaTier.Production);

        await SetAsync(fixture, lambda.PrivateKey, $"www.{Domain}");

        using var www = await fixture.GetAsync("/start", host: $"www.{Domain}");

        Assert.AreEqual("mine", await www.GetContentAsync(), "the owner chose the name with www");

        using var bare = await fixture.GetAsync("/start", host: Domain);

        Assert.AreNotEqual(HttpStatusCode.MovedPermanently, bare.StatusCode, "nothing is sent on to a name the owner did not enter");
        Assert.AreNotEqual("mine", await bare.GetContentAsync());
    }

    [TestMethod]
    public async Task AWwwThatIsADomainOfItsOwnIsNotSentOn()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        await ServeAsync(fixture, "shop");

        var other = await fixture.CreateLambdaAsync("other");

        await fixture.DeployAsync(other.PrivateKey, """return Inline.Create().Get(() => "other");""");

        await fixture.ChangeTierAsync(other.PrivateKey, LambdaTier.Production);

        await SetAsync(fixture, other.PrivateKey, $"www.{Domain}");

        using var response = await fixture.GetAsync("/", host: $"www.{Domain}");

        Assert.AreEqual("other", await response.GetContentAsync());
    }

    [TestMethod]
    public async Task TheWwwOfADomainNeverTakesThePlatformsName()
    {
        await using var fixture = await LambdaFixture.CreateAsync(o => o with { PublicUrl = "https://www.example.org" });

        var lambda = await fixture.CreateLambdaAsync("apex");

        await fixture.DeployAsync(lambda.PrivateKey, Code);

        await fixture.ChangeTierAsync(lambda.PrivateKey, LambdaTier.Production);

        await SetAsync(fixture, lambda.PrivateKey, "example.org");

        using var response = await fixture.GetAsync("/api/v1/system", host: "www.example.org");

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode, "the platform answers at its own name, whoever has the domain below it");
    }

    [TestMethod]
    public async Task TheWwwIsNoLongerSentOnOnceTheDomainIsGone()
    {
        await using var fixture = await LambdaFixture.CreateAsync(o => o with { PublicUrl = PublicUrl });

        var lambda = await ServeAsync(fixture, "shop");

        using (await fixture.SendAsync(HttpMethod.Delete, $"/api/v1/lambdas/{lambda.PrivateKey}/domain")) { }

        using var response = await fixture.GetAsync("/start", host: $"www.{Domain}");

        Assert.AreEqual(HttpStatusCode.NotFound, response.StatusCode, "a host nobody here answers for again");
        Assert.IsNull(response.Headers.Location);
    }

    [TestMethod]
    public async Task ItsAddressServesItAgainOnceTheDomainIsGone()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var lambda = await ServeAsync(fixture, "shop");

        using (await fixture.SendAsync(HttpMethod.Delete, $"/api/v1/lambdas/{lambda.PrivateKey}/domain")) { }

        using var response = await fixture.GetAsync("http://shop.localhost/start");

        Assert.AreEqual("mine", await response.GetContentAsync());
    }

    [TestMethod]
    public async Task AHostNobodyHasIsNeverThePlatform()
    {
        await using var fixture = await LambdaFixture.CreateAsync(o => o with { PublicUrl = PublicUrl });

        // a domain pointed here whose owner has not entered it yet - a page of
        // the site there would be found and kept under that name
        using var page = await fixture.GetAsync("/en/source/demo-registration/files/tests/smoke.mjs", accept: "text/html", host: Unclaimed);

        Assert.AreEqual(HttpStatusCode.NotFound, page.StatusCode, "so a crawler that was there lets the address go");

        var markup = await page.GetContentAsync();

        Assert.DoesNotContain(LambdaFixture.SpaMarkup, markup, "not a copy of the site at somebody else's name");
        Assert.Contains("Nothing is running here", markup);
        Assert.Contains(Unclaimed, markup, "named as it was asked for");
        Assert.Contains($"href=\"{PublicUrl}/\"", markup, "and it leads to the site");

        foreach (var path in (string[]) ["/", "/api/v1/system", "/mcp", "/robots.txt", "/sitemap.xml"])
        {
            using var response = await fixture.GetAsync(path, host: Unclaimed);

            Assert.AreEqual(HttpStatusCode.NotFound, response.StatusCode, path);
            Assert.AreEqual("application/json", response.Content.Headers.ContentType?.MediaType, path);
        }
    }

    [TestMethod]
    public async Task ThePlatformAnswersAtItsOwnNames()
    {
        await using var fixture = await LambdaFixture.CreateAsync(o => o with { PublicUrl = PublicUrl, McpOrigins = ["www.genhttp.dev"] });

        // its public address, a name its agents' endpoint is driven from, and
        // localhost, which the container's health check asks
        foreach (var host in (string[]) ["genhttp.dev", "GenHTTP.dev:443", "www.genhttp.dev", "localhost:8080"])
        {
            using var response = await fixture.GetAsync("/api/v1/system", host: host);

            Assert.AreEqual(HttpStatusCode.OK, response.StatusCode, host);
        }
    }

    [TestMethod]
    public async Task WithoutAPublicAddressAnyHostIsThePlatform()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        await ServeAsync(fixture, "shop");

        // an installation that was not told its name cannot tell it from
        // anybody else's - a laptop is reached by whatever its owner types
        using var response = await fixture.GetAsync("/api/v1/system", host: "somewhere-else.example.com");

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);
    }

    [TestMethod]
    public async Task TheRequestLineNamesAHostNobodyHas()
    {
        await using var fixture = await LambdaFixture.CreateAsync(o => o with { PublicUrl = PublicUrl });

        using (await fixture.GetAsync("/en/docs", host: Unclaimed)) { }

        var line = (await RequestLinesAsync(fixture)).Last();

        Assert.IsNull(line.Lambda);
        Assert.AreEqual(Unclaimed, line.Domain);
        Assert.StartsWith($"GET {Unclaimed}/en/docs", line.Text);
    }

    [TestMethod]
    public async Task AnOfflineLambdaSaysSoRatherThanShowingThePlatform()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var lambda = await ServeAsync(fixture, "shop");

        using (await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/deployment/stop")) { }

        using var response = await fixture.GetAsync("/", accept: "text/html", host: Domain);

        Assert.AreEqual(HttpStatusCode.ServiceUnavailable, response.StatusCode);

        var page = await response.GetContentAsync();

        Assert.DoesNotContain(LambdaFixture.SpaMarkup, page, "the platform's pages would load their assets from the domain and fall apart");
        Assert.Contains("not online", page);
    }

    #endregion

    #region The tier

    [TestMethod]
    public async Task AFreeLambdaCannotHaveADomain()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var lambda = await fixture.CreateLambdaAsync("free");

        using var response = await fixture.SendAsync(HttpMethod.Put, $"/api/v1/lambdas/{lambda.PrivateKey}/domain", new DomainChangeRequest(Domain));

        Assert.AreEqual(HttpStatusCode.Forbidden, response.StatusCode);
    }

    [TestMethod]
    public async Task LeavingTheTierStopsServingTheDomainButKeepsIt()
    {
        await using var fixture = await LambdaFixture.CreateAsync(o => o with { PublicUrl = PublicUrl });

        var lambda = await ServeAsync(fixture, "shop");

        await fixture.ChangeTierAsync(lambda.PrivateKey, LambdaTier.Sandbox);

        using (var response = await fixture.GetAsync("/start", host: Domain))
        {
            Assert.AreEqual(HttpStatusCode.NotFound, response.StatusCode, "the domain is nobody's here again");
            Assert.AreNotEqual("mine", await response.GetContentAsync());
        }

        using (var response = await fixture.GetAsync("http://shop.localhost/start"))
        {
            Assert.AreEqual("mine", await response.GetContentAsync(), "and its own address serves it rather than sending visitors to a domain it does not answer at");
        }

        var described = await DescribeAsync(fixture, lambda.PrivateKey);

        Assert.AreEqual(Domain, described.Domain, "still configured");
        Assert.IsFalse(described.Served);
        Assert.IsFalse(described.Allowed);

        await fixture.ChangeTierAsync(lambda.PrivateKey, LambdaTier.Production);

        using (var response = await fixture.GetAsync("/start", host: Domain))
        {
            Assert.AreEqual("mine", await response.GetContentAsync(), "and served again once it is back");
        }
    }

    [TestMethod]
    public async Task APremiumLambdaIsNotSwept()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var lambda = await ServeAsync(fixture, "shop");

        var report = await fixture.Meta.RunMaintenanceAsync(DateTime.UtcNow + fixture.Options.Retention + TimeSpan.FromDays(1));

        Assert.AreEqual(0, report.Undeployed);
        Assert.AreEqual(0, report.Deleted);

        var described = await fixture.Meta.GetAsync(lambda.PrivateKey);

        Assert.IsNotNull(described!.ActiveVersion);
        Assert.IsNull(described.DeployedUntil, "nothing is going to take it down");
        Assert.IsNull(described.KeptUntil);
    }

    #endregion

    #region Linking to it

    [TestMethod]
    public async Task TheLambdaIsLinkedToAtItsDomainWhileItIsServed()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var lambda = await ServeAsync(fixture, "shop");

        var served = await ReadAsync(fixture, lambda.PrivateKey);

        Assert.AreEqual($"https://{Domain}/", served.Address);
        Assert.AreEqual("http://shop.localhost:8080/", served.PublicUrl, "its own address, which sends visitors on to the domain");

        await fixture.ChangeTierAsync(lambda.PrivateKey, LambdaTier.Sandbox);

        Assert.AreEqual("http://shop.localhost:8080/", (await ReadAsync(fixture, lambda.PrivateKey)).Address, "a domain that is not served is no place to send anybody");
    }

    [TestMethod]
    public async Task TheShowcaseLinksToTheDomain()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var lambda = await ServeAsync(fixture, "shop");

        using (var saved = await fixture.SendAsync(HttpMethod.Put, $"/api/v1/lambdas/{lambda.PrivateKey}/showcase",
                                                   new ShowcaseRequest("Shop", "Things to buy.", Convert.ToBase64String("GIF89a-and-then-some"u8.ToArray()))))
        {
            Assert.AreEqual(HttpStatusCode.OK, saved.StatusCode, await saved.Content.ReadAsStringAsync());
        }

        using var listing = await fixture.GetAsync("/api/v1/showcases/");

        var entry = (await listing.GetContentAsync<Page<ShowcaseResponse>>()).Entries.Single();

        Assert.AreEqual($"https://{Domain}/", entry.Address);
    }

    #endregion

    #region Configuring it

    [TestMethod]
    public async Task TheDomainIsStoredTheWayItIsMatched()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var lambda = await fixture.CreateLambdaAsync("tidy");

        await fixture.ChangeTierAsync(lambda.PrivateKey, LambdaTier.Production);

        var described = await SetAsync(fixture, lambda.PrivateKey, "https://Shop.Example.com./some/page");

        Assert.AreEqual(Domain, described.Domain);
        Assert.IsTrue(described.Served);
    }

    [TestMethod]
    public async Task TwoLambdasCannotShareADomain()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        await ServeAsync(fixture, "first");

        var second = await fixture.CreateLambdaAsync("second");

        await fixture.ChangeTierAsync(second.PrivateKey, LambdaTier.Production);

        using var response = await fixture.SendAsync(HttpMethod.Put, $"/api/v1/lambdas/{second.PrivateKey}/domain", new DomainChangeRequest(Domain));

        Assert.AreEqual(HttpStatusCode.Conflict, response.StatusCode);
    }

    [TestMethod]
    public async Task ThePlatformsOwnDomainCannotBeClaimed()
    {
        await using var fixture = await LambdaFixture.CreateAsync(o => o with { PublicUrl = "https://genhttp.dev" });

        var lambda = await fixture.CreateLambdaAsync("greedy");

        await fixture.ChangeTierAsync(lambda.PrivateKey, LambdaTier.Production);

        foreach (var claimed in new[] { "genhttp.dev", "www.genhttp.dev", "localhost" })
        {
            using var response = await fixture.SendAsync(HttpMethod.Put, $"/api/v1/lambdas/{lambda.PrivateKey}/domain", new DomainChangeRequest(claimed));

            Assert.AreEqual(HttpStatusCode.BadRequest, response.StatusCode, claimed);
        }
    }

    [TestMethod]
    public async Task RemovingTheDomainStopsServingIt()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var lambda = await ServeAsync(fixture, "shop");

        using (await fixture.SendAsync(HttpMethod.Delete, $"/api/v1/lambdas/{lambda.PrivateKey}/domain")) { }

        using var response = await fixture.GetAsync("/start", host: Domain);

        Assert.AreNotEqual("mine", await response.GetContentAsync());
    }

    [TestMethod]
    public async Task DeletingTheLambdaFreesItsDomain()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var lambda = await ServeAsync(fixture, "shop");

        using (await fixture.SendAsync(HttpMethod.Delete, $"/api/v1/lambdas/{lambda.PrivateKey}")) { }

        Assert.IsNotInstanceOfType<CustomDomain>(fixture.Platform.Services.GetRequiredService<DomainRegistry>().Find(Domain));

        await ServeAsync(fixture, "successor");
    }

    [TestMethod]
    public async Task MovingTheKeyKeepsTheDomain()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var lambda = await ServeAsync(fixture, "shop");

        using (await fixture.SendAsync(HttpMethod.Patch, $"/api/v1/lambdas/{lambda.PrivateKey}", new UpdateLambdaRequest("store"))) { }

        using var response = await fixture.GetAsync("/start", host: Domain);

        Assert.AreEqual("mine", await response.GetContentAsync());

        using var moved = await fixture.GetAsync("http://store.localhost/");

        Assert.AreEqual($"https://{Domain}/", moved.Headers.Location?.ToString(), "its new address sends visitors on to the domain as well");

        using var left = await fixture.GetAsync("http://shop.localhost/");

        Assert.AreEqual(HttpStatusCode.NotFound, left.StatusCode, "and the one it left is nobody's");
    }

    [TestMethod]
    public async Task TheOwnerIsToldWhatTheDomainResolvesTo()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var lambda = await fixture.CreateLambdaAsync("local");

        await fixture.ChangeTierAsync(lambda.PrivateKey, LambdaTier.Production);

        // the one name that resolves the same everywhere, without a network
        await using var database = await fixture.Platform.Services.GetRequiredService<Microsoft.EntityFrameworkCore.IDbContextFactory<GenHTTP.Lambda.Data.LambdaDbContext>>()
                                                .CreateDbContextAsync();

        var row = await database.Lambdas.SingleAsync(l => l.PublicKey == "local");
        row.Domain = "localhost";
        await database.SaveChangesAsync();

        var described = await DescribeAsync(fixture, lambda.PrivateKey);

        Assert.IsNotNull(described.Dns);
        Assert.IsTrue(described.Dns.Addresses.Count > 0 || described.Dns.Problem != null);
    }

    [TestMethod]
    public async Task TheOwnerIsToldWhereTheDomainHasToPoint()
    {
        // an address the server need not ask the name servers about
        await using var fixture = await LambdaFixture.CreateAsync(o => o with { PublicUrl = "https://203.0.113.7" });

        var lambda = await fixture.CreateLambdaAsync("pointed");

        await fixture.ChangeTierAsync(lambda.PrivateKey, LambdaTier.Production);

        using var set = await fixture.SendAsync(HttpMethod.Put, $"/api/v1/lambdas/{lambda.PrivateKey}/domain", new DomainChangeRequest("pointed.example"));

        var described = await DescribeAsync(fixture, lambda.PrivateKey);

        Assert.IsNotNull(described.Target);
        Assert.IsNull(described.Target.Name, "there is no name to point a CNAME at");
        CollectionAssert.AreEqual(new[] { "203.0.113.7" }, described.Target.Addresses.ToArray());
    }

    [TestMethod]
    public async Task AnInstallationOnThisMachineHasNothingToPointAt()
    {
        await using var fixture = await LambdaFixture.CreateAsync(o => o with { PublicUrl = "http://127.0.0.1:8080" });

        var lambda = await fixture.CreateLambdaAsync("nowhere");

        await fixture.ChangeTierAsync(lambda.PrivateKey, LambdaTier.Production);

        using var set = await fixture.SendAsync(HttpMethod.Put, $"/api/v1/lambdas/{lambda.PrivateKey}/domain", new DomainChangeRequest("nowhere.example"));

        var described = await DescribeAsync(fixture, lambda.PrivateKey);

        Assert.IsNotNull(described.Target);
        Assert.IsEmpty(described.Target.Addresses);
    }

    #endregion

    #region The layers around it

    [TestMethod]
    public async Task TheBudgetOfAClientIsSharedBetweenTheRoutes()
    {
        await using var fixture = await LambdaFixture.CreateAsync(o => o with { RateLimit = 2 });

        var lambda = await ServeAsync(fixture, "shop");

        // the other door to the same code: the preview of a feature, which
        // the subdomain of a lambda with a domain is not - it only redirects
        FeatureResponse feature;

        using (var created = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/features", new CreateFeatureRequest("Door")))
        {
            feature = await created.GetContentAsync<FeatureResponse>();
        }

        using (var started = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/features/{feature.Key}/preview/start"))
        {
            Assert.AreEqual(HttpStatusCode.OK, started.StatusCode, await started.Content.ReadAsStringAsync());
        }

        var preview = feature.PreviewPath;

        // the budget is counted per second, so the three requests only say
        // something when they arrived within one. On a machine busy compiling
        // the lambdas of the other tests they did not always, and the third
        // was let in on a fresh allowance; such a round is waited out, so the
        // next one starts a window of its own, and tried again
        for (var round = 0; round < 5; round++)
        {
            var clock = Stopwatch.StartNew();

            using var first = await fixture.GetAsync(preview);
            using var second = await fixture.GetAsync("/", host: Domain);
            using var third = await fixture.GetAsync("/", host: Domain);

            if (clock.Elapsed < TimeSpan.FromSeconds(1))
            {
                // what the server saw - when, from which address, answered how -
                // for the case this fails within a second all the same
                var seen = string.Join(" | ", (await RequestLinesAsync(fixture)).TakeLast(4).Select(l => $"{l.At:HH:mm:ss.fff} {l.Client} {l.Text}"));

                Assert.AreEqual(HttpStatusCode.OK, first.StatusCode, seen);
                Assert.AreEqual("home", await second.GetContentAsync(), $"answered by the lambda, not by a page of the platform: {seen}");
                Assert.AreEqual(HttpStatusCode.TooManyRequests, third.StatusCode, $"one allowance, whichever door it is spent at: {seen}");

                return;
            }

            await Task.Delay(TimeSpan.FromSeconds(1.2));
        }

        Assert.Fail("Three requests to a lambda never took less than a second.");
    }

    [TestMethod]
    public async Task TheRequestLineNamesTheDomain()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        await ServeAsync(fixture, "shop");

        using (await fixture.GetAsync("/start", host: Domain)) { }

        var line = (await RequestLinesAsync(fixture)).Last();

        Assert.AreEqual("shop", line.Lambda);
        Assert.AreEqual(Domain, line.Domain);
        Assert.StartsWith($"GET {Domain}/start", line.Text);
    }

    [TestMethod]
    public async Task APathOfTheDomainIsNeverTakenForOneOfThePlatforms()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        await ServeAsync(fixture, "shop");

        // the platform keeps its own polling of the log out of the log; a
        // lambda that happens to have the same path is not polling anything
        using (await fixture.GetAsync("/api/v1/logs", host: Domain)) { }

        Assert.IsTrue((await RequestLinesAsync(fixture)).Any(l => l.Text.StartsWith($"GET {Domain}/api/v1/logs", StringComparison.Ordinal)));
    }

    [TestMethod]
    public async Task ARequestToThePlatformNamesNoDomain()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        await ServeAsync(fixture, "shop");

        using (await fixture.GetAsync("/api/v1/system")) { }

        var line = (await RequestLinesAsync(fixture)).Last();

        Assert.IsNull(line.Domain);
        Assert.StartsWith("GET /api/v1/system", line.Text);
    }

    [TestMethod]
    public async Task TheTrafficSaysWhichWayVisitorsCame()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var lambda = await fixture.CreateLambdaAsync("shop");

        await fixture.DeployAsync(lambda.PrivateKey, Code);

        await fixture.ChangeTierAsync(lambda.PrivateKey, LambdaTier.Production);

        // at its own address while it has no domain, and at the domain after
        using (await fixture.GetAsync("http://shop.localhost/")) { }

        await SetAsync(fixture, lambda.PrivateKey, Domain);

        using (await fixture.GetAsync("/", host: Domain)) { }
        using (await fixture.GetAsync("/start", host: Domain)) { }

        using var response = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}/traffic");

        var traffic = await response.GetContentAsync<LambdaTraffic>();

        Assert.AreEqual(2, traffic.Entrances.Single(e => e.Domain == Domain).Requests);
        Assert.AreEqual(1, traffic.Entrances.Single(e => e.Domain == "shop.localhost").Requests);

        Assert.IsTrue(traffic.Paths.Any(p => p.Path == "/start"), "paths are the lambda's own, whichever way it was reached");
    }

    #endregion

    #region Helpers

    /// <summary>
    /// A premium lambda, deployed and answering at <see cref="Domain"/>.
    /// </summary>
    private static async Task<LambdaResponse> ServeAsync(LambdaFixture fixture, string key)
    {
        var lambda = await fixture.CreateLambdaAsync(key);

        await fixture.DeployAsync(lambda.PrivateKey, Code);

        await fixture.ChangeTierAsync(lambda.PrivateKey, LambdaTier.Production);

        var described = await SetAsync(fixture, lambda.PrivateKey, Domain);

        Assert.IsTrue(described.Served);

        return lambda;
    }

    private static async Task<DomainResponse> SetAsync(LambdaFixture fixture, string privateKey, string domain)
    {
        using var response = await fixture.SendAsync(HttpMethod.Put, $"/api/v1/lambdas/{privateKey}/domain", new DomainChangeRequest(domain));

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode, await response.Content.ReadAsStringAsync());

        return await response.GetContentAsync<DomainResponse>();
    }

    private static async Task<LambdaResponse> ReadAsync(LambdaFixture fixture, string privateKey)
    {
        using var response = await fixture.GetAsync($"/api/v1/lambdas/{privateKey}");

        return await response.GetContentAsync<LambdaResponse>();
    }

    private static async Task<DomainResponse> DescribeAsync(LambdaFixture fixture, string privateKey)
    {
        using var response = await fixture.GetAsync($"/api/v1/lambdas/{privateKey}/domain");

        return await response.GetContentAsync<DomainResponse>();
    }

    private static async Task<List<LogLine>> RequestLinesAsync(LambdaFixture fixture)
        => [.. (await fixture.LogAsync(Microsoft.Extensions.Logging.LogLevel.Trace)).Where(l => l.Source == "Requests")];

    #endregion

}
