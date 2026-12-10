using System.Net;

using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

namespace GenHTTP.Lambda.Tests.Execution;

/// <summary>
/// What visitors of a lambda get to see.
/// </summary>
[TestClass]
public sealed class ExecutionTests
{

    [TestMethod]
    public async Task AVisitorIsServedWhatIsOnlineAtItsKeyAndNothingElse()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        // a new lambda works out of the box
        var example = await fixture.CreateLambdaAsync("example");

        await fixture.DeployAsync(example.PrivateKey);

        using (var index = await fixture.GetAsync("http://example.localhost/"))
        {
            Assert.AreEqual(HttpStatusCode.OK, index.StatusCode);
            Assert.Contains("Hello", await index.GetContentAsync());
        }

        // paths it does not serve are not found
        using (var nowhere = await fixture.GetAsync("http://example.localhost/nowhere"))
        {
            Assert.AreEqual(HttpStatusCode.NotFound, nowhere.StatusCode);
            Assert.Contains("does not serve", await nowhere.GetContentAsync());
        }

        // only the version online is served: saving does not deploy
        await fixture.DeployAsync(example.PrivateKey, "return Content.From(Resource.FromString(\"live\"));");

        using (var saved = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{example.PrivateKey}/versions", LambdaFixture.Version("return Content.From(Resource.FromString(\"draft\"));")))
        {
            Assert.AreEqual(HttpStatusCode.Created, saved.StatusCode);
        }

        Assert.AreEqual("live", await ServedAsync(fixture, "example"), "saving does not deploy");

        await fixture.DeployAsync(example.PrivateKey);

        Assert.AreEqual("draft", await ServedAsync(fixture, "example"));

        // a moved lambda answers at its new key and no longer at its old one,
        // however it was remembered from being served once
        using (var moved = await fixture.SendAsync(HttpMethod.Patch, $"/api/v1/lambdas/{example.PrivateKey}", new UpdateLambdaRequest("second-key")))
        {
            Assert.AreEqual(HttpStatusCode.OK, moved.StatusCode);
        }

        using (var old = await fixture.GetAsync("http://example.localhost/"))
        {
            Assert.AreEqual(HttpStatusCode.NotFound, old.StatusCode, "the old key is given up at once");
        }

        Assert.AreEqual("draft", await ServedAsync(fixture, "second-key"));

        // a key asked for before it was taken answers once it is - nothing being there is remembered as well
        using (var missing = await fixture.GetAsync("http://later.localhost/"))
        {
            Assert.AreEqual(HttpStatusCode.NotFound, missing.StatusCode);
        }

        var later = await fixture.CreateLambdaAsync("later");

        await fixture.DeployAsync(later.PrivateKey, "return Content.From(Resource.FromString(\"arrived\"));");

        Assert.AreEqual("arrived", await ServedAsync(fixture, "later"));

        // taken offline, it stops serving
        using (var stopped = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{later.PrivateKey}/deployment/stop"))
        {
            Assert.AreEqual(HttpStatusCode.OK, stopped.StatusCode);
        }

        using (var offline = await fixture.GetAsync("http://later.localhost/", "text/html"))
        {
            Assert.AreEqual(HttpStatusCode.NotFound, offline.StatusCode);
        }

        // where nothing runs, a page of its own explains the situation, and a client is told in its terms
        using (var browser = await fixture.GetAsync("http://nothing-here.localhost/", "text/html"))
        {
            Assert.AreEqual(HttpStatusCode.NotFound, browser.StatusCode);
            Assert.Contains("Nothing is running here", await browser.GetContentAsync(), "a page of its own explains the situation");
        }

        using (var client = await fixture.GetAsync("http://nothing-here.localhost/", "application/json"))
        {
            Assert.AreEqual(HttpStatusCode.NotFound, client.StatusCode);
            Assert.Contains("nothing-here", await client.GetContentAsync());
        }

        // and the application answers every other path of the platform
        foreach (var path in new[] { "/", "/editor/create", "/editor/some-private-key" })
        {
            using var response = await fixture.GetAsync(path, "text/html");

            Assert.AreEqual(HttpStatusCode.OK, response.StatusCode, path);
            Assert.AreEqual(LambdaFixture.SpaMarkup, await response.GetContentAsync(), path);
        }
    }

    [TestMethod]
    public async Task AFailingLambdaAnswersWithItsOwnFailureAndKeepsTheServersToItself()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        // failing lambdas explain themselves - and stack traces stay on the server
        var broken = await fixture.CreateLambdaAsync("broken");

        await fixture.DeployAsync(broken.PrivateKey, """
            string Boom() => throw new InvalidOperationException("the lambda is broken");

            return Inline.Create()
                         .Get(() => Boom());
            """);

        using (var response = await fixture.GetAsync("http://broken.localhost/", "text/html"))
        {
            Assert.AreEqual(HttpStatusCode.InternalServerError, response.StatusCode);

            var content = await response.GetContentAsync();

            Assert.Contains("the lambda is broken", content);
            Assert.DoesNotContain("at GenHTTP", content, "stack traces stay on the server");
        }

        // a timeout a lambda throws is its own failure and not the clock's
        var impatient = await fixture.CreateLambdaAsync("impatient");

        await fixture.DeployAsync(impatient.PrivateKey, """
            return Inline.Create().Get(async () => { await Task.Yield(); if (DateTime.UtcNow.Year > 2000) throw new TimeoutException("the upstream gave up"); return "never"; });
            """);

        using (var response = await fixture.GetAsync("http://impatient.localhost/"))
        {
            Assert.AreNotEqual(HttpStatusCode.GatewayTimeout, response.StatusCode, "the lambda answered in time, with a failure of its own");
            Assert.AreEqual(HttpStatusCode.InternalServerError, response.StatusCode);
        }

        // a route that read the body still answers with its own status
        var refusing = await fixture.CreateLambdaAsync("refusing");

        await fixture.DeployAsync(refusing.PrivateKey, """
            return Inline.Create()
                         .Post((Note note) => Refuse(note));

            Note Refuse(Note note) => throw new ProviderException(ResponseStatus.BadRequest, "a note needs a text");

            record Note(string Text);
            """);

        /*
         * Once a route has read the body, the headers of the request are gone,
         * and the error page used to look for Accept there - so every refusal
         * of a route with a body became a 500 about headers.
         */
        using (var json = await fixture.SendAsync(HttpMethod.Post, "http://refusing.localhost/", new { text = "" }, "application/json"))
        {
            Assert.AreEqual(HttpStatusCode.BadRequest, json.StatusCode);
            Assert.Contains("a note needs a text", await json.GetContentAsync());
        }

        using var html = await fixture.SendAsync(HttpMethod.Post, "http://refusing.localhost/", new { text = "" }, "text/html");

        Assert.AreEqual(HttpStatusCode.BadRequest, html.StatusCode);
        Assert.AreEqual("text/html", html.Content.Headers.ContentType?.MediaType, "a browser still gets a page");
    }

    private static async Task<string> ServedAsync(LambdaFixture fixture, string publicKey)
    {
        using var served = await fixture.GetAsync($"http://{publicKey}.localhost/");

        return await served.GetContentAsync();
    }

}
