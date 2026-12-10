using System.Net;
using System.Net.Http.Json;
using System.Text;
using System.Text.Json;

using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Data;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace GenHTTP.Lambda.Tests.Api;

/// <summary>
/// The operator of an installation writes rules for the agents that build
/// there into the guide they read first - on both editions.
/// </summary>
[TestClass]
public sealed class GuideTests
{
    private const string Rules = "- Every app is in German.\n- Keep no personal data beyond an email address.\n\n### Colours\n\nUse the brand's blue, `#0a3d62`.";

    #region Tests

    [TestMethod]
    public async Task AgentsReadTheOperatorsRulesAfterThePlatformsUntilTheyAreRemoved()
    {
        await using var fixture = await LambdaFixture.CreateAsync(o => LambdaFixture.WithPanel(o) with { Terms = "Do no harm to the server or to others." });

        var before = await Guide.ReadAsync(fixture);

        // rules that would break the guide are refused
        GuideRequest[] refused =
        [
            new("", Rules),
            new(new string('x', 61), Rules),
            new("Rules\nof Acme", Rules),
            new("## Rules", Rules),
            // the tools point agents to the platform's sections by their names
            new("database", Rules),
            new("Lifecycle", Rules),
            new("Rules of Acme", ""),
            new("Rules of Acme", "## Ours\n\nA heading that would end the section."),
            new("Rules of Acme", "# Ours"),
            new("Rules of Acme", "Ours\n===="),
            new("Rules of Acme", "Ours\n---"),
            new("Rules of Acme", "Ring the \u0007 bell"),
            // a code block left open makes the rest of the guide code
            new("Rules of Acme", "Build it like this:\n\n```sh\ndotnet run"),
            // and one closes only with the character it opened with
            new("Rules of Acme", "```\n~~~\n```\n\n## Ours"),
            // counted in bytes: a character of Japanese takes three - a byte more than 6 KB
            new("Rules of Acme", new string('規', 2048) + "c")
        ];

        foreach (var request in refused)
        {
            using var response = await OperatorAsync(fixture, HttpMethod.Put, request);

            Assert.AreEqual(HttpStatusCode.BadRequest, response.StatusCode, $"'{request.Title}': '{request.Text}'");
        }

        Assert.AreEqual(before, await Guide.ReadAsync(fixture), "nothing was changed");

        // what only looks like a heading is none
        string[] accepted =
        [
            "Build it like this:\n\n```sh\n# a comment, not a heading\n```",
            "One thing.\n\n---\n\nAnd another.",
            "#hashtags are fine",
            "````md\n```\n## inside a block of four\n```\n````"
        ];

        foreach (var text in accepted)
        {
            using var response = await OperatorAsync(fixture, HttpMethod.Put, new GuideRequest("Rules of Acme", text));

            Assert.AreEqual(HttpStatusCode.OK, response.StatusCode, text);
        }

        // a full section keeps the guide one tool result
        var full = new string('規', 2048);

        Assert.AreEqual(6 * 1024, Encoding.UTF8.GetByteCount(full));

        using (var saved = await OperatorAsync(fixture, HttpMethod.Put, new GuideRequest("Rules of Acme", full)))
        {
            Assert.AreEqual(HttpStatusCode.OK, saved.StatusCode);
        }

        var largest = await Guide.ReadAsync(fixture);

        Assert.Contains(full, largest);
        Assert.IsLessThan(34_816, Encoding.UTF8.GetByteCount(largest), "the platform's 28 KB and the operator's 6 KB, under 34 KB together");

        // and the rules as an agent reads them
        using (var saved = await OperatorAsync(fixture, HttpMethod.Put, new GuideRequest("Rules of Acme", Rules)))
        {
            Assert.AreEqual(HttpStatusCode.OK, saved.StatusCode, await saved.Content.ReadAsStringAsync());

            var section = await saved.GetContentAsync<GuideSectionResponse>();

            Assert.AreEqual("Rules of Acme", section.Title);
            Assert.AreEqual(Encoding.UTF8.GetByteCount(Rules), section.Bytes);
        }

        var guide = await Guide.ReadAsync(fixture);

        var rules = Guide.Section(guide, "Rules of Acme");

        Assert.Contains("Every app is in German", rules);
        Assert.Contains("### Colours", rules, "headings of its own stay inside it");
        Assert.Contains("wherever the guide above leaves the choice to you", rules, "it is how lambdas are built here");
        Assert.Contains("changes nothing the platform requires or refuses", rules, "and it says what it cannot change");

        // what the platform requires matters most to an agent, so it is read first
        var heading = guide.IndexOf("\n## Rules of Acme\n", StringComparison.Ordinal);

        Assert.IsGreaterThan(guide.IndexOf("\n## terms\n", StringComparison.Ordinal), heading, "the operator's section is the last, after the terms too");
        Assert.IsLessThan(0, guide.IndexOf("\n## ", heading + 1, StringComparison.Ordinal), "nothing of the platform's follows it");

        var read = await ReadAsync(fixture);

        Assert.AreEqual(guide, read.Guide, "the panel shows the guide exactly as an agent reads it");
        Assert.AreEqual(Encoding.UTF8.GetByteCount(guide), read.Bytes);
        Assert.AreEqual(Rules, read.Section?.Text);

        // removing the rules gives agents the platform's guide back
        using (var removed = await OperatorAsync(fixture, HttpMethod.Delete))
        {
            Assert.AreEqual(HttpStatusCode.NoContent, removed.StatusCode);
        }

        Assert.AreEqual(before, await Guide.ReadAsync(fixture), "nothing of the section is left");
        Assert.IsNull((await ReadAsync(fixture)).Section);

        using var again = await OperatorAsync(fixture, HttpMethod.Delete);

        Assert.AreEqual(HttpStatusCode.NoContent, again.StatusCode, "removing what is not there changes nothing");
    }

    /// <summary>
    /// Where lambdas answer below the platform, the platform's path is theirs
    /// too - which is what an agent's page links to, never the address the
    /// agent called, as the build agent calls it by the address its container
    /// was given.
    /// </summary>
    [TestMethod]
    public async Task OnTheCommunityEditionTheRulesAndTheSharedFilesReachTheAgentsByThePlatformsPath()
    {
        await using var fixture = await LambdaFixture.CreateCommunityAsync(LambdaFixture.WithPanel);

        using (var saved = await OperatorAsync(fixture, HttpMethod.Put, new GuideRequest("House rules", Rules)))
        {
            Assert.AreEqual(HttpStatusCode.OK, saved.StatusCode, await saved.Content.ReadAsStringAsync());
        }

        Assert.Contains("Every app is in German", Guide.Section(await Guide.ReadAsync(fixture), "House rules"));

        await fixture.ShareAsync("logo.svg", """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><rect width="10" height="10" fill="#c00"/></svg>""");

        using (var saved = await OperatorAsync(fixture, HttpMethod.Put, new GuideRequest("House rules", "Use [our logo](shared/logo.svg).")))
        {
            Assert.AreEqual(HttpStatusCode.OK, saved.StatusCode, await saved.Content.ReadAsStringAsync());
        }

        var guide = await Guide.ReadAsync(fixture);

        Assert.Contains("links to one at /api/v1/shared/{name}", Guide.Section(guide, "sharedFiles"), "where lambdas answer below the platform, its path is theirs too");
        Assert.Contains("[our logo](/api/v1/shared/logo.svg)", Guide.Section(guide, "House rules"));

        // and the guide stays within a budget with as many as there may be
        var before = Encoding.UTF8.GetByteCount(guide);

        for (var i = 0; i < 39; i++)
        {
            await fixture.ShareAsync($"a-name-of-a-length-a-file-may-well-have-{i}.ttf", new TestFont("A Family Of Some Length", Axis: (100, 900)).TrueType());
        }

        var after = Encoding.UTF8.GetByteCount(await Guide.ReadAsync(fixture));

        Assert.IsLessThan(3_000, after - before, "the most there may be are not a second guide");
        Assert.Contains("more, which GET", Guide.Section(await Guide.ReadAsync(fixture), "sharedFiles"), "those that do not fit are said to be there");

        using var listed = await fixture.GetAsync("/api/v1/shared");

        var all = await listed.GetContentAsync<List<SharedFileResponse>>();

        Assert.HasCount(40, all, "and listed for whoever makes requests");
        Assert.IsNull(all[0].Uses, "without what is the operator's to know");
    }

    #endregion

    #region Helpers

    private static async Task<HttpResponseMessage> OperatorAsync(LambdaFixture fixture, HttpMethod method, GuideRequest? body = null)
    {
        using var request = fixture.Host.GetRequest("/api/v1/admin/guide", method);

        request.Headers.Add("X-Admin-Token", LambdaFixture.OperatorToken);

        if (body != null)
        {
            request.Content = JsonContent.Create(body, options: new JsonSerializerOptions(JsonSerializerDefaults.Web));
        }

        return await fixture.Host.GetResponseAsync(request);
    }

    private static async Task<GuideResponse> ReadAsync(LambdaFixture fixture)
    {
        using var response = await fixture.GetAsOperatorAsync("/api/v1/admin/guide");

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);

        return await response.GetContentAsync<GuideResponse>();
    }

    #endregion

}
