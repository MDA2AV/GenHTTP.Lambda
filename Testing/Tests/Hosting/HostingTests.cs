using System.Net;
using System.Net.Http.Json;
using System.Text.Json;

using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Services.Diagnostics;
using GenHTTP.Lambda.Services.Logging;
using GenHTTP.Lambda.Services.Telemetry;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace GenHTTP.Lambda.Tests.Hosting;

/// <summary>
/// Every lambda answers at a subdomain of the hosting domain named after its
/// key, and its old address below /lambda/ on the platform sends visitors
/// there.
/// </summary>
[TestClass]
public sealed class HostingTests
{

    private const string Code = """
        return Inline.Create()
                     .Get(() => "home")
                     .Get("start", () => "mine")
                     .Post("items", () => "posted");
        """;

    #region On a laptop

    [TestMethod]
    public async Task ALambdaAnswersAtItsSubdomainWithEveryPathOfItAndItsOldAddressSendsVisitorsThere()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        await ServeAsync(fixture, "quiz");

        // nothing about the platform runs for the old address: not counted, not logged
        var telemetry = fixture.Platform.Services.GetRequiredService<ITelemetryService>();

        var requests = telemetry.TotalRequests;

        var lines = (await RequestLinesAsync(fixture)).Count;

        using (var moved = await fixture.GetAsync("/lambda/quiz/start"))
        {
            Assert.AreEqual(HttpStatusCode.MovedPermanently, moved.StatusCode);
        }

        Assert.AreEqual(requests, telemetry.TotalRequests, "not counted");
        Assert.AreEqual(lines, (await RequestLinesAsync(fixture)).Count, "not logged");

        // where it is sent to, it is: at the subdomain named after its key, whatever the case and the port
        using (var home = await fixture.GetAsync("http://quiz.localhost/"))
        {
            Assert.AreEqual(HttpStatusCode.OK, home.StatusCode);
            Assert.AreEqual("home", await home.GetContentAsync());
        }

        Assert.IsGreaterThan(requests, telemetry.TotalRequests, "where it is sent to, it is");

        using (var start = await fixture.GetAsync("/start", host: "Quiz.LocalHost:8080"))
        {
            Assert.AreEqual("mine", await start.GetContentAsync(), "whatever the case and the port");
        }

        // every path of the subdomain belongs to the lambda
        using (var api = await fixture.GetAsync("http://quiz.localhost/api/v1/system"))
        {
            Assert.AreEqual(HttpStatusCode.NotFound, api.StatusCode, "the platform's API is not reachable at a lambda's address");
        }

        using (var editor = await fixture.GetAsync("http://quiz.localhost/editor/create", accept: "text/html"))
        {
            Assert.DoesNotContain(LambdaFixture.SpaMarkup, await editor.GetContentAsync(), "nor are its pages, which would run beside the lambda's scripts");
        }

        // the request line names the address: a path of a lambda is never taken for one of the platform's
        using (await fixture.GetAsync("http://quiz.localhost/api/v1/logs")) { }

        var line = await LineAsync(fixture, "GET quiz.localhost/api/v1/logs");

        Assert.AreEqual("quiz", line.Lambda);
        Assert.AreEqual("quiz.localhost", line.Domain);

        // and the traffic counts it under its address
        var counted = await ServeAsync(fixture, "counted");

        using (await fixture.GetAsync("http://counted.localhost/start")) { }

        using (var response = await fixture.GetAsync($"/api/v1/lambdas/{counted.PrivateKey}/traffic"))
        {
            var traffic = await response.GetContentAsync<LambdaTraffic>();

            Assert.AreEqual(1, traffic.Entrances.Single(e => e.Domain == "counted.localhost").Requests);
            Assert.IsTrue(traffic.Paths.Any(p => p.Path == "/start"));
        }

        // a path of a lambda that starts with lambda is its own: the old address is the platform's, never a lambda's
        var nested = await fixture.CreateLambdaAsync("nested");

        await fixture.DeployAsync(nested.PrivateKey, "return Inline.Create().Get(\"lambda/other\", () => \"still mine\");");

        using (var response = await fixture.GetAsync("http://nested.localhost/lambda/other"))
        {
            Assert.AreEqual("still mine", await response.GetContentAsync(), "the old address is the platform's, never a lambda's");
        }

        // a key nobody has is sent on as well - the address moved, whether or not something is there
        using (var later = await fixture.GetAsync("/lambda/later/"))
        {
            Assert.AreEqual("http://later.localhost:8080/", later.Headers.Location?.ToString(), "the address moved, whether or not something is there");
        }

        using (var invalid = await fixture.GetAsync("/lambda/not_a_key!/", accept: "text/html"))
        {
            Assert.IsNull(invalid.Headers.Location, "what could never have been a key is sent nowhere - it is the platform's to say it is not found");
        }

        // a lambda whose key is reserved since keeps answering - the key it had before the name was kept for something else
        await ServeAsync(fixture, "mailroom");

        await using (var database = await fixture.Platform.Services.GetRequiredService<IDbContextFactory<GenHTTP.Lambda.Data.LambdaDbContext>>().CreateDbContextAsync())
        {
            (await database.Lambdas.SingleAsync(l => l.PublicKey == "mailroom")).PublicKey = "mail";
            await database.SaveChangesAsync();
        }

        using (var served = await fixture.GetAsync("http://mail.localhost/start"))
        {
            Assert.AreEqual("mine", await served.GetContentAsync(), "a rule for claiming a key takes no lambda offline");
        }

        using (var moved = await fixture.GetAsync("/lambda/mail/start"))
        {
            Assert.AreEqual("http://mail.localhost:8080/start", moved.Headers.Location?.ToString(), "nor its old address");
        }

        using (var claimed = await fixture.SendAsync(HttpMethod.Post, "/api/v1/lambdas", new CreateLambdaRequest("mta-sts", true)))
        {
            Assert.AreEqual(HttpStatusCode.BadRequest, claimed.StatusCode, "while nobody claims such a name any more");
        }

        // and on localhost, the platform is the hosting domain: localhost is the platform's, its subdomains the lambdas'
        using var platform = await fixture.GetAsync("/api/v1/system", host: "localhost");

        Assert.AreEqual(HttpStatusCode.OK, platform.StatusCode, "localhost is the platform's, its subdomains the lambdas'");
    }

    #endregion

    #region At a hosting domain

    [TestMethod]
    public async Task AtAHostingDomainEveryLambdaIsHandedOutAndFoundAtASubdomainOfIt()
    {
        await using var fixture = await LambdaFixture.CreateAsync(o => o with { HostingUrl = "https://genhttp.run", PublicUrl = "https://genhttp.dev" });

        // the address is what the API hands out
        var lambda = await ServeAsync(fixture, "quiz");

        Assert.AreEqual("https://quiz.genhttp.run/", lambda.PublicUrl);
        Assert.AreEqual("https://quiz.genhttp.run/", lambda.Address);

        using (var served = await fixture.GetAsync("/", host: "quiz.genhttp.run"))
        {
            Assert.AreEqual("home", await served.GetContentAsync());
        }

        using (var platform = await fixture.GetAsync("/api/v1/system"))
        {
            var described = await platform.GetContentAsync<PlatformResponse>();

            Assert.AreEqual("https://{key}.genhttp.run/", described.LambdaUrl, "what the pages that ask for a key show around it");
            Assert.IsTrue(described.Starters.Where(s => s.Demo != null).All(s => s.Demo!.StartsWith("https://demo-", StringComparison.Ordinal)));
        }

        // and so is what an agent is given
        using (var response = await fixture.SendAsync(HttpMethod.Post, "/mcp", new
               {
                   jsonrpc = "2.0",
                   id = 1,
                   method = "tools/call",
                   @params = new { name = "create_lambda", arguments = new { acceptTerms = true, publicKey = "agents" } }
               }, accept: "application/json, text/event-stream"))
        {
            var text = await response.Content.ReadAsStringAsync();

            Assert.Contains("https://agents.genhttp.run/", text);
            Assert.DoesNotContain("/lambda/agents/", text);
        }

        // the old address sends visitors to the new one, with the path and the query it was asked for
        using (var page = await fixture.GetAsync("/lambda/quiz/start?team=a%26b&round=2"))
        {
            Assert.AreEqual(HttpStatusCode.MovedPermanently, page.StatusCode);
            Assert.AreEqual("https://quiz.genhttp.run/start?team=a%26b&round=2", page.Headers.Location?.ToString(), "with the path and the query it was asked for");
            Assert.AreEqual(TimeSpan.FromDays(1), page.Headers.CacheControl?.MaxAge, "not for good: where it answers changes with a domain");
        }

        using (var root = await fixture.GetAsync("/lambda/Quiz"))
        {
            Assert.AreEqual("https://quiz.genhttp.run/", root.Headers.Location?.ToString(), "a key is read as it is stored");
        }

        using (var posted = await fixture.SendAsync(HttpMethod.Post, "/lambda/quiz/items"))
        {
            Assert.AreEqual(HttpStatusCode.PermanentRedirect, posted.StatusCode, "followed with the same method and body");
            Assert.AreEqual("https://quiz.genhttp.run/items", posted.Headers.Location?.ToString());
        }

        using (var put = await fixture.SendAsync(HttpMethod.Put, "/lambda/quiz/items"))
        {
            Assert.AreEqual(HttpStatusCode.PermanentRedirect, put.StatusCode);
        }

        using (var head = await fixture.SendAsync(HttpMethod.Head, "/lambda/quiz/"))
        {
            Assert.AreEqual(HttpStatusCode.MovedPermanently, head.StatusCode, "a read, like a GET");
        }

        // a callback whose sender signed the query as it sent it is passed on as it was sent
        using (var callback = await fixture.GetAsync("/lambda/quiz/callback?state=a+b%2Fc&flag&code=x%26y"))
        {
            Assert.AreEqual("https://quiz.genhttp.run/callback?state=a+b%2Fc&flag&code=x%26y", callback.Headers.Location?.OriginalString);
        }

        // a subdomain of the hosting domain is nobody's domain of their own
        var greedy = await fixture.CreateLambdaAsync("greedy");

        await fixture.ChangeTierAsync(greedy.PrivateKey, LambdaTier.Production);

        foreach (var claimed in new[] { "genhttp.run", "quiz.genhttp.run" })
        {
            using var response = await fixture.SendAsync(HttpMethod.Put, $"/api/v1/lambdas/{greedy.PrivateKey}/domain", new DomainChangeRequest(claimed));

            Assert.AreEqual(HttpStatusCode.BadRequest, response.StatusCode, claimed);
        }

        // and the hosting domain has a page of its own, in the language of the browser
        using (var page = await fixture.GetAsync("/", accept: "text/html", host: "genhttp.run"))
        {
            Assert.AreEqual(HttpStatusCode.OK, page.StatusCode);

            var markup = await page.GetContentAsync();

            Assert.Contains("Apps built with GenHTTP Lambda", markup);
            Assert.Contains("<a href=\"https://genhttp.dev/\">genhttp.dev</a>", markup, "it leads to the site");
            Assert.Contains("href=\"https://genhttp.dev/en/imprint\"", markup, "and to who runs it");
            Assert.Contains("href=\"https://genhttp.dev/en/privacy\"", markup, "and to what is recorded of a visit");
            Assert.DoesNotContain(LambdaFixture.SpaMarkup, markup, "and is none of the site's pages");
            Assert.Contains("Visit <a href=\"https://genhttp.dev/\">genhttp.dev</a> to create your own.", markup, "in English where the browser asks for none of the languages");
        }

        using (var www = await fixture.GetAsync("/", accept: "text/html", host: "www.genhttp.run"))
        {
            Assert.AreEqual(HttpStatusCode.OK, www.StatusCode, "where somebody typed it the way sites used to be found");
            Assert.Contains("Apps built with GenHTTP Lambda", await www.GetContentAsync());
        }

        using (var other = await fixture.GetAsync("/anything", accept: "text/html", host: "genhttp.run"))
        {
            Assert.AreEqual(HttpStatusCode.NotFound, other.StatusCode);
            Assert.Contains("genhttp.dev", await other.GetContentAsync(), "but says the same, to whoever was looking for an app");
        }

        using var request = fixture.Request("https://genhttp.run/");

        request.Headers.Add("Accept-Language", "de-AT,de;q=0.9,en;q=0.5");

        using var german = await fixture.Host.GetResponseAsync(request);

        var translated = await german.GetContentAsync();

        Assert.Contains("<html lang=\"de\">", translated);
        Assert.Contains("Besuchen Sie <a href=\"https://genhttp.dev/\">genhttp.dev</a>, um Ihre eigene App zu erstellen.", translated);
        Assert.AreEqual("de", german.Content.Headers.ContentLanguage.Single());
        Assert.IsTrue(german.Headers.Vary.Contains("Accept-Language"));
    }

    [TestMethod]
    public async Task NothingOnlineAtAnAddressIsSaidPlainly()
    {
        await using var fixture = await LambdaFixture.CreateAsync(o => o with { PublicUrl = "https://genhttp.dev" });

        var lambda = await fixture.CreateLambdaAsync("offline");

        foreach (var address in (string[]) ["http://nobody.localhost/", "http://offline.localhost/", "http://www.localhost/", "http://a.b.localhost/"])
        {
            using var page = await fixture.GetAsync(address, accept: "text/html");

            Assert.AreEqual(HttpStatusCode.NotFound, page.StatusCode, address);

            var markup = await page.GetContentAsync();

            Assert.Contains("Nothing is running here", markup, address);
            Assert.Contains("href=\"https://genhttp.dev/\"", markup, "and it leads to where an app is made");
            Assert.DoesNotContain(LambdaFixture.SpaMarkup, markup, "never a page of the platform, whose scripts would run there");

            using var client = await fixture.GetAsync(address, accept: "application/json");

            Assert.AreEqual(HttpStatusCode.NotFound, client.StatusCode);
            Assert.AreEqual("application/json", client.Content.Headers.ContentType?.MediaType);
        }

        Assert.IsNull(lambda.ActiveVersion);
    }

    [TestMethod]
    public async Task AHostingAddressNoLambdaCanAnswerBelowIsRefusedOnStartup()
    {
        foreach (var configured in new[] { "not an address", "ftp://genhttp.run", "https://127.0.0.1", "https://genhttp.run/apps", "https://run" })
        {
            await Assert.ThrowsAsync<InvalidOperationException>(async () =>
            {
                await using var _ = await LambdaFixture.CreateAsync(o => o with { HostingUrl = configured });
            }, configured);
        }
    }

    #endregion

    #region Helpers

    private static async Task<LambdaResponse> ServeAsync(LambdaFixture fixture, string key)
    {
        var lambda = await fixture.CreateLambdaAsync(key);

        var deployment = await fixture.DeployAsync(lambda.PrivateKey, Code);

        return deployment.Lambda!;
    }

    /// <summary>
    /// The line about a request, which is written once its answer is sent -
    /// so a moment after the client has it.
    /// </summary>
    private static Task<LogLine> LineAsync(LambdaFixture fixture, string start)
        => AgentCalls.UntilAsync(async () => (await RequestLinesAsync(fixture)).LastOrDefault(l => l.Text.StartsWith(start, StringComparison.Ordinal)), l => l != null,
                                 $"the request line '{start}'")!;

    private static async Task<List<LogLine>> RequestLinesAsync(LambdaFixture fixture)
        => [.. (await fixture.LogAsync(Microsoft.Extensions.Logging.LogLevel.Trace)).Where(l => l.Source == "Requests")];

    #endregion

}
