using System.Net;
using System.Text.RegularExpressions;
using System.Xml.Linq;

using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Services.Deployment.Model;
using GenHTTP.Lambda.Tests.Infrastructure;

namespace GenHTTP.Lambda.Tests.Sources;

/// <summary>
/// The page of a published source as a search engine and a link preview find
/// it: named after the lambda in the language its address names, described as
/// source code, and listed in the sitemap - and not there at all while the
/// source is not published.
/// </summary>
[TestClass]
public sealed class SourcePageTests
{

    private const string Index = """
        <!doctype html>
        <html lang="en" class="dark">
        <head>
        <meta name="description" content="The front page." />
        <title>Front - GenHTTP Lambda</title>
        </head>
        <body><div id="root"></div></body>
        </html>
        """;

    private const string Pages = """
        {
          "/": {
            "text": {
              "en": { "title": "Home", "description": "The front page." },
              "de": { "title": "Start", "description": "Die Startseite." }
            }
          },
          "/source": {
            "text": {
              "en": { "title": "Open Source", "description": "The source of apps built here." },
              "de": { "title": "Open Source", "description": "Der Quellcode der Apps von hier." }
            }
          },
          "/source/:key": {
            "text": {
              "en": { "title": "{name} - Source code", "description": "The source code of {name}." },
              "de": { "title": "{name} - Quellcode", "description": "Der Quellcode von {name}." }
            }
          }
        }
        """;

    private static Func<LambdaOptions, LambdaOptions> Site(string? publicUrl = "https://genhttp.dev") => options =>
    {
        File.WriteAllText(Path.Combine(LambdaFixture.BundleOf(options, "sources"), "index.html"), Index);
        File.WriteAllText(Path.Combine(LambdaFixture.BundleOf(options, "sources"), "pages.json"), Pages);

        return options with { PublicUrl = publicUrl };
    };

    [TestMethod]
    public async Task ThePageOfAPublishedSourceIsNamedListedAndFoundInEveryLanguage()
    {
        await using var fixture = await LambdaFixture.CreateAsync(Site());

        await ThePageOfASourceIsNamedAfterTheLambdaInItsLanguageAsync(fixture);
        await fixture.DeleteEveryLambdaAsync();
        await AFileOfThePagesThatIsGoneIsNotFoundAsync(fixture);
        await fixture.DeleteEveryLambdaAsync();
        await APageBelowASourceIsItsPageTooAsync(fixture);
        await fixture.DeleteEveryLambdaAsync();
        await ASourceThatIsNotPublishedIsNotFoundAsync(fixture);
        await fixture.DeleteEveryLambdaAsync();
        await ASourceAskedForWithoutALanguageIsSentOnToOneAsync(fixture);
        await fixture.DeleteEveryLambdaAsync();
        await TheSitemapListsEveryPublishedSourceInEnglishAsync(fixture);
        await fixture.DeleteEveryLambdaAsync();
        await ACrawlerMayFetchWhatThePageOfASourceIsDrawnFromAsync(fixture);
        await fixture.DeleteEveryLambdaAsync();
    }

    private static async Task ThePageOfASourceIsNamedAfterTheLambdaInItsLanguageAsync(LambdaFixture fixture)
    {
        var lambda = await PublishAsync(fixture, "quiz", "# Quiz\n\nScores for the Tuesday pub quiz.\n");

        using var response = await fixture.GetAsync("/de/source/quiz", accept: "text/html");

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);

        var body = await response.Content.ReadAsStringAsync();

        StringAssert.Contains(body, "<html lang=\"de\" class=\"dark\">");
        StringAssert.Contains(body, "<title>quiz - Quellcode - GenHTTP Lambda</title>");
        StringAssert.Contains(body, "<meta name=\"description\" content=\"Scores for the Tuesday pub quiz.\" />", "what the lambda says it is");
        StringAssert.Contains(body, "<meta property=\"og:url\" content=\"https://genhttp.dev/de/source/quiz\" />", "a link preview names the page it was shared from");
        StringAssert.Contains(body, "\"@type\":\"SoftwareSourceCode\"");
        StringAssert.Contains(body, "https://spdx.org/licenses/MIT.html");

        Assert.DoesNotContain(lambda.PrivateKey, body);

        // it names the files of the build it came with, so it is asked for again
        Assert.AreEqual("no-cache", response.Headers.CacheControl?.ToString());
    }

    private static async Task AFileOfThePagesThatIsGoneIsNotFoundAsync(LambdaFixture fixture)
    {
        using var response = await fixture.GetAsync("/source/assets/index-gone.js");

        Assert.AreEqual(HttpStatusCode.NotFound, response.StatusCode, "a stale asset is not sent on to a page of a source named assets");
    }

    private static async Task APageBelowASourceIsItsPageTooAsync(LambdaFixture fixture)
    {
        await PublishAsync(fixture, "quiz", "# Quiz\n\nScores for the Tuesday pub quiz.\n");

        using var response = await fixture.GetAsync("/en/source/quiz/files/Project.cs", accept: "text/html");

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);

        var body = await response.Content.ReadAsStringAsync();

        StringAssert.Contains(body, "<title>quiz - Source code - GenHTTP Lambda</title>");
        StringAssert.Contains(body, "Scores for the Tuesday pub quiz.", "described by what the lambda says it is");

        // what it is and what its documentation says is found by a search,
        // of the newest version; a file, the tests, the changes or an older
        // version are reached from there
        foreach (var listed in (string[]) ["/en/source/quiz", "/en/source/quiz/docs", "/en/source/quiz/docs/decisions.md"])
        {
            var page = await PageAsync(fixture, listed);

            Assert.DoesNotContain("name=\"robots\"", page, $"{listed} is to be listed");
            StringAssert.Contains(page, $"<link rel=\"canonical\" href=\"https://genhttp.dev{listed}\" />", $"{listed} names itself as the page to list");
            Assert.DoesNotContain("hreflang=", page, $"{listed} is listed in English alone, so it names no translations");
        }

        // the code and the documentation are the same in every language, only
        // the words around them are translated - so every other language is
        // a copy, and is not listed
        foreach (var unlisted in (string[]) ["/de/source/quiz", "/de/source/quiz/docs", "/en/source/quiz/files/Project.cs", "/en/source/quiz/files/resources/app.js",
                                             "/en/source/quiz/tests", "/en/source/quiz/changes", "/en/source/quiz?version=1", "/en/source/quiz/docs?version=1"])
        {
            var page = await PageAsync(fixture, unlisted);

            StringAssert.Contains(page, "<meta name=\"robots\" content=\"noindex\" />", $"{unlisted} is not to be listed");
            Assert.DoesNotContain("rel=\"canonical\"", page, $"{unlisted} offers no address to list");
            Assert.DoesNotContain("hreflang=", page, $"{unlisted} offers no translations to list");
            StringAssert.Contains(page, "<title>quiz - ", $"{unlisted} is still named for a link preview");
        }

        // a file as it is: fetched to draw the page, but not listed on its own
        using var raw = await fixture.GetAsync($"/api/v1/sources/quiz/versions/2/raw/{Uri.EscapeDataString("docs/product.md")}");

        Assert.AreEqual(HttpStatusCode.OK, raw.StatusCode);
        Assert.AreEqual("noindex", string.Join(",", raw.Headers.GetValues("X-Robots-Tag")), "a file of the code is not listed on its own");
    }

    private static async Task<string> PageAsync(LambdaFixture fixture, string path)
    {
        using var response = await fixture.GetAsync(path, accept: "text/html");

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode, $"{path} is a page");

        return await response.Content.ReadAsStringAsync();
    }

    private static async Task ASourceThatIsNotPublishedIsNotFoundAsync(LambdaFixture fixture)
    {
        await fixture.CreateLambdaAsync("hidden");

        using var response = await fixture.GetAsync("/en/source/hidden", accept: "text/html");

        Assert.AreEqual(HttpStatusCode.NotFound, response.StatusCode, "the same as a key nobody has");

        using var nobody = await fixture.GetAsync("/en/source/nobody-has-this", accept: "text/html");

        Assert.AreEqual(HttpStatusCode.NotFound, nobody.StatusCode);
    }

    private static async Task ASourceAskedForWithoutALanguageIsSentOnToOneAsync(LambdaFixture fixture)
    {
        await PublishAsync(fixture, "quiz", null);

        using var request = fixture.Host.GetRequest("/source/quiz/docs?version=2");

        request.Headers.TryAddWithoutValidation("Accept", "text/html");
        request.Headers.TryAddWithoutValidation("Accept-Language", "de-AT, en;q=0.5");

        using var response = await fixture.Host.GetResponseAsync(request);

        Assert.AreEqual(HttpStatusCode.Found, response.StatusCode);
        Assert.AreEqual("/de/source/quiz/docs?version=2", response.Headers.Location?.OriginalString);

        using var listing = await fixture.GetAsync("/source", accept: "text/html");

        Assert.AreEqual(HttpStatusCode.Found, listing.StatusCode, "the listing is a page of the build like any other");
    }

    private static async Task TheSitemapListsEveryPublishedSourceInEnglishAsync(LambdaFixture fixture)
    {
        await PublishAsync(fixture, "quiz", null);

        await fixture.CreateLambdaAsync("hidden");

        using var response = await fixture.GetAsync("/sitemap.xml");

        var sitemap = XDocument.Parse(await response.Content.ReadAsStringAsync());

        XNamespace ns = "http://www.sitemaps.org/schemas/sitemap/0.9";

        var locations = sitemap.Descendants(ns + "loc").Select(l => l.Value).ToList();

        CollectionAssert.IsSubsetOf(new[]
        {
            "https://genhttp.dev/en/source", "https://genhttp.dev/de/source",
            "https://genhttp.dev/en/source/quiz"
        }, locations, "the list in every language it is written in, a source in English");

        CollectionAssert.DoesNotContain(locations, "https://genhttp.dev/de/source/quiz", "a source in another language is a copy, which is not listed");

        Assert.IsFalse(locations.Any(l => l.Contains(":key", StringComparison.Ordinal)), "the template names pages, it is none");
        Assert.IsFalse(locations.Any(l => l.Contains("hidden", StringComparison.Ordinal)), "only what is published");

        var quiz = sitemap.Descendants(ns + "url").Single(u => u.Element(ns + "loc")!.Value == "https://genhttp.dev/en/source/quiz");

        Assert.IsNotNull(quiz.Element(ns + "lastmod"), "when its newest version was saved");
        Assert.IsFalse(quiz.Elements().Any(e => e.Name.LocalName == "link"), "and no translations, which are not listed");
    }

    private static async Task ACrawlerMayFetchWhatThePageOfASourceIsDrawnFromAsync(LambdaFixture fixture)
    {
        using var response = await fixture.GetAsync("/robots.txt");

        var rules = (await response.Content.ReadAsStringAsync()).Split('\n');

        // what a search engine may list, and what the page is drawn from
        foreach (var open in (string[]) ["/en/source", "/de/source", "/en/source/quiz", "/en/source/quiz/docs", "/en/source/quiz/docs/decisions.md",
                                        "/api/v1/sources/quiz", "/api/v1/sources/quiz/versions/2/files/Project.cs", "/api/v1/showcases/quiz/image"])
        {
            Assert.IsTrue(MayCrawl(rules, open), $"a crawler may fetch {open}");
        }

        // what no search engine is to list is not worth a crawler's visit
        // either: every file of every version in every language is far more
        // addresses than the site has pages
        foreach (var closed in (string[]) ["/en/source/quiz/files/Project.cs", "/en/source/quiz/files/resources/web/app.js", "/en/source/quiz/tests",
                                          "/en/source/quiz/changes", "/en/source/quiz?version=1", "/en/source/quiz/docs?version=1",
                                          "/de/source/quiz", "/pt-pt/source/quiz/docs", "/es/source/demo-live/files/demo-live.csproj",
                                          "/source/quiz.git/info/refs", "/api/v1/sources/quiz/versions/2/zip", "/api/v1/lambdas"])
        {
            Assert.IsFalse(MayCrawl(rules, closed), $"a crawler is kept from {closed}");
        }
    }

    /// <summary>
    /// Whether the rules let a crawler fetch the path, matched as Google
    /// matches them: <c>*</c> for anything, <c>$</c> for the end, the longest
    /// rule deciding and an allowing one winning a tie.
    /// </summary>
    private static bool MayCrawl(IEnumerable<string> rules, string path)
    {
        var deciding = rules.Select(rule => rule.Split(": ", 2))
                            .Where(parts => parts.Length == 2 && parts[0] is "Allow" or "Disallow")
                            .Where(parts => Regex.IsMatch(path, "^" + Regex.Escape(parts[1]).Replace("\\*", ".*").Replace("\\$", "$")))
                            .OrderByDescending(parts => parts[1].Length)
                            .ThenBy(parts => parts[0] == "Allow" ? 0 : 1)
                            .FirstOrDefault();

        return deciding is null || deciding[0] == "Allow";
    }

    private static async Task<LambdaResponse> PublishAsync(LambdaFixture fixture, string key, string? product)
    {
        var lambda = await fixture.CreateLambdaAsync(key);

        if (product != null)
        {
            using var saved = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/versions",
                                                      new VersionRequest([new LambdaFile(LambdaSource.EntryName, "return Inline.Create();"),
                                                                          new LambdaFile(LambdaSource.ProductDoc, product)]));

            Assert.AreEqual(HttpStatusCode.Created, saved.StatusCode);
        }

        using var published = await fixture.SendAsync(HttpMethod.Put, $"/api/v1/lambdas/{lambda.PrivateKey}/source", new SourceRequest(null, null));

        Assert.AreEqual(HttpStatusCode.OK, published.StatusCode);

        return lambda;
    }

}
