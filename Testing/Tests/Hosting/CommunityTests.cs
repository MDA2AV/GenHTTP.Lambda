using System.Net;
using System.Text.Json;

using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

namespace GenHTTP.Lambda.Tests.Hosting;

/// <summary>
/// The community edition, as somebody runs it for themselves: one address,
/// the lambdas below /lambda/ on it, and nothing the cloud says about itself.
/// </summary>
[TestClass]
public sealed class CommunityTests
{

    private const string Code = """
        return Inline.Create()
                     .Get(() => "home");
        """;

    private const string Worker = """
        return Inline.Create()
                     .Get("sw.js", (IRequest request) => request.Respond()
                                                                .Header("Service-Worker-Allowed", "/")
                                                                .Content("self.addEventListener('fetch', () => {});")
                                                                .Build());
        """;

    [TestMethod]
    public async Task SomebodyRunsItForThemselvesWithNothingToAgreeToAndNothingTakenOver()
    {
        await using var fixture = await LambdaFixture.CreateCommunityAsync(options =>
        {
            File.WriteAllText(Path.Combine(LambdaFixture.BundleOf(options, "site"), "pages.json"), JsonSerializer.Serialize(new Dictionary<string, object>
            {
                ["/"] = new { text = new Dictionary<string, object> { ["en"] = new { title = "Platform", description = "Yours." } } }
            }));

            return options;
        });

        // there are no terms to accept: an installation run for oneself has nobody to agree terms with
        using (var created = await fixture.SendAsync(HttpMethod.Post, "/api/v1/lambdas", new CreateLambdaRequest("mine", false, null)))
        {
            Assert.AreEqual(HttpStatusCode.Created, created.StatusCode, "an installation run for oneself has nobody to agree terms with");
        }

        using (var system = await fixture.GetAsync("/api/v1/system"))
        {
            var described = await system.GetContentAsync<PlatformResponse>();

            Assert.IsNull(described.Terms);
            Assert.IsNull(described.Operator.Contact);
            Assert.IsNull(described.Operator.Abuse);
            Assert.IsFalse(described.Operator.Legal);
        }

        // and an agent creates a lambda without accepting anything, and is given its address below /lambda/
        using (var response = await fixture.SendAsync(HttpMethod.Post, "/mcp", new
               {
                   jsonrpc = "2.0",
                   id = 1,
                   method = "tools/call",
                   @params = new { name = "create_lambda", arguments = new { acceptTerms = false, publicKey = "agents" } }
               }, accept: "application/json, text/event-stream"))
        {
            var text = await response.Content.ReadAsStringAsync();

            Assert.Contains("http://localhost:8080/lambda/agents/", text, "and is given its address below /lambda/");
            Assert.DoesNotContain("acceptTerms must be true", text);
        }

        // the front page is in the language of the visitor
        using (var request = fixture.Request("/"))
        {
            request.Headers.Add("Accept-Language", "en");

            using var response = await fixture.Host.GetResponseAsync(request);

            Assert.AreEqual(HttpStatusCode.Found, response.StatusCode);
            Assert.AreEqual("/en", response.Headers.Location?.ToString());
        }

        using (var page = await fixture.GetAsync("/en", accept: "text/html"))
        {
            StringAssert.Contains(await page.GetContentAsync(), "<title>Platform - GenHTTP Lambda</title>");
        }

        // the editor names its address to nobody: the editor key is in its
        // address, and a lambda answers on the same host here - so nothing it
        // loads or links to is told the address
        var lambda = await fixture.CreateLambdaAsync("quiz");

        using (var editor = await fixture.GetAsync($"/editor/{lambda.PrivateKey}", accept: "text/html"))
        {
            Assert.AreEqual(HttpStatusCode.OK, editor.StatusCode);
            Assert.AreEqual("no-referrer", string.Join(",", editor.Headers.GetValues("Referrer-Policy")));
            Assert.AreEqual("noindex, nofollow", string.Join(",", editor.Headers.GetValues("X-Robots-Tag")));
        }

        // and a lambda below a path may not take over the platform with a
        // service worker, whose scope would be every page of the host
        var worker = await fixture.CreateLambdaAsync("worker");

        await fixture.DeployAsync(worker.PrivateKey, Worker);

        using var script = await fixture.GetAsync("/lambda/worker/sw.js");

        Assert.AreEqual(HttpStatusCode.InternalServerError, script.StatusCode);
        Assert.IsFalse(script.Headers.Contains("Service-Worker-Allowed"));
        Assert.IsTrue((await fixture.LogAsync(Microsoft.Extensions.Logging.LogLevel.Trace))
                             .Any(l => l.Text.Contains("Refused Service-Worker-Allowed from lambda worker", StringComparison.Ordinal)),
                      "and the log says why");
    }

    [TestMethod]
    public async Task ThePublicAddressIsWhatTheLambdasAndTheApiAreFoundAt()
    {
        await using var fixture = await LambdaFixture.CreateCommunityAsync(o => o with { PublicUrl = "https://lambda.example.com" });

        var lambda = await fixture.CreateLambdaAsync("quiz");

        var deployment = await fixture.DeployAsync(lambda.PrivateKey, Code);

        Assert.AreEqual("https://lambda.example.com/lambda/quiz/", deployment.Lambda!.PublicUrl, "the public address is what the addresses are made from");

        using (var home = await fixture.GetAsync("/lambda/quiz/"))
        {
            Assert.AreEqual("home", await home.GetContentAsync());
        }

        // and an agent is told where the API of this installation is
        using var response = await fixture.SendAsync(HttpMethod.Post, "/mcp", new
        {
            jsonrpc = "2.0",
            id = 1,
            method = "tools/call",
            @params = new { name = "platform_guide", arguments = new { } }
        }, accept: "application/json, text/event-stream");

        var text = await response.Content.ReadAsStringAsync();

        Assert.Contains("https://lambda.example.com/api/v1/openapi.json", text);
        Assert.DoesNotContain("genhttp.dev/api", text);
    }

}
