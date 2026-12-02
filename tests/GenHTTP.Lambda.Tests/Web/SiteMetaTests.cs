using System.Net;
using System.Text.Json;
using System.Text.RegularExpressions;
using System.Xml.Linq;

using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Tests.Infrastructure;
using GenHTTP.Lambda.Web;

namespace GenHTTP.Lambda.Tests.Web;

/// <summary>
/// What crawlers and link previews are told: each public page named in the
/// markup itself, in the language its address names, with its canonical
/// address and the addresses of its translations, robots.txt and the sitemap
/// - and where a visitor is sent who asked for a page in no language.
/// </summary>
[TestClass]
public sealed class SiteMetaTests
{

    private const string Index = """
        <!doctype html>
        <html lang="en" class="dark">
        <head>
        <meta name="description" content="The front page." />
        <meta property="og:title" content="Front" />
        <title>Front - GenHTTP Lambda</title>
        </head>
        <body><div id="app"></div></body>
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
          "/docs": {
            "image": "/social/docs.png",
            "text": {
              "en": { "title": "How It Works", "description": "Snippets & \"handlers\", hosted." },
              "de": { "title": "So funktioniert es", "description": "Schnipsel & \"Handler\", gehostet.", "image": "/social/de/docs.jpg" }
            }
          }
        }
        """;

    /// <summary>
    /// A web root the way the frontend build leaves it, with or without a
    /// public address configured.
    /// </summary>
    private static Func<LambdaOptions, LambdaOptions> Site(string? publicUrl = "https://genhttp.dev") => options =>
    {
        File.WriteAllText(Path.Combine(LambdaFixture.BundleOf(options, "site"), "index.html"), Index);

        // the editor is a bundle of its own, whose index is left as it is
        File.WriteAllText(Path.Combine(LambdaFixture.BundleOf(options, "editor"), "index.html"), Index);
        File.WriteAllText(Path.Combine(LambdaFixture.BundleOf(options, "site"), "pages.json"), Pages);

        return options with { PublicUrl = publicUrl };
    };

    [TestMethod]
    public async Task EveryPageOfTheSiteIsNamedDescribedAndPreviewedInItsLanguageAndFoundByAgents()
    {
        await using var fixture = await LambdaFixture.CreateAsync(Site());

        await APublicPageIsNamedInItsLanguageBeforeItIsSentAsync(fixture);
        await EveryLanguageOfAPageNamesAllOfThemAsync(fixture);
        await ATrailingSlashIsTheSamePageAsync(fixture);
        await TheFrontPageIsCanonicalAtItsLanguageAsync(fixture);
        await APageWithoutALanguageIsSentOnToThePreferredOneAsync(fixture);
        await TheFrontPageWithoutALanguageIsSentOnAsync(fixture);
        await TheQueryGoesAlongAsync(fixture);
        await TheFeaturesLeadToTheFrontPageAsync(fixture);
        await AnythingElseIsTheIndexPageUntouchedAsync(fixture);
        await APageIsPreviewedWithItsOwnPictureAsync(fixture);
        await APageIsPreviewedWithThePictureDrawnInItsLanguageAsync(fixture);
        await APageWithoutAPictureIsPreviewedWithTheSitesAsync(fixture);
        await OnlyTheFrontPageDescribesTheSiteAsync(fixture);
        await RobotsKeepOutOfThePrivatePartsAndPointAtTheSitemapAsync(fixture);
        await LlmsTextIsMarkdownWithATitleAndLinksAsync(fixture);
        await TheAiCatalogNamesTheMcpServerAndTheApiAsync(fixture);
        await AnAddressThatIsNoPageIsNotFoundAsync(fixture);
        await APersonAskingForNoPageSeesTheApplicationSayItIsNotFoundAsync(fixture);
        await TheEditorAndTheAdministrationAreTheApplicationAsync(fixture);
        await TheSitemapListsEveryPageInEveryLanguageAsync(fixture);
    }

    private static async Task APublicPageIsNamedInItsLanguageBeforeItIsSentAsync(LambdaFixture fixture)
    {
        using var response = await fixture.GetAsync("/de/docs", accept: "text/html");

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);

        var body = await response.Content.ReadAsStringAsync();

        StringAssert.Contains(body, "<html lang=\"de\" class=\"dark\">");
        StringAssert.Contains(body, "<title>So funktioniert es - GenHTTP Lambda</title>");
        StringAssert.Contains(body, "<meta name=\"description\" content=\"Schnipsel &amp; &quot;Handler&quot;, gehostet.\" />");
        StringAssert.Contains(body, "<meta property=\"og:title\" content=\"So funktioniert es - GenHTTP Lambda\" />");
        StringAssert.Contains(body, "<meta property=\"og:locale\" content=\"de_DE\" />");
        StringAssert.Contains(body, "<meta property=\"og:locale:alternate\" content=\"en_US\" />");
        StringAssert.Contains(body, "<link rel=\"canonical\" href=\"https://genhttp.dev/de/docs\" />");
        StringAssert.Contains(body, "<meta property=\"og:url\" content=\"https://genhttp.dev/de/docs\" />");

        Assert.DoesNotContain("The front page.", body, "the front page's description was left in place");
        Assert.DoesNotContain("og:locale:alternate\" content=\"de_DE", body, "a page is not an alternate of itself");
        Assert.AreEqual(true, response.Headers.CacheControl?.NoCache, "a named page names the bundle as well, so it must not be kept");
    }

    /// <summary>
    /// Every language of a page names all of them, itself included, and the
    /// address without a language for whoever matches none - the way a search
    /// engine expects a set of translations to be described.
    /// </summary>
    private static async Task EveryLanguageOfAPageNamesAllOfThemAsync(LambdaFixture fixture)
    {
        await EveryLanguageOfAPageNamesAllOfThemAsync(fixture, "/en/docs");
        await EveryLanguageOfAPageNamesAllOfThemAsync(fixture, "/de/docs");
    }

    private static async Task EveryLanguageOfAPageNamesAllOfThemAsync(LambdaFixture fixture, string path)
    {
        using var response = await fixture.GetAsync(path, accept: "text/html");

        var body = await response.Content.ReadAsStringAsync();

        StringAssert.Contains(body, "<link rel=\"alternate\" hreflang=\"en\" href=\"https://genhttp.dev/en/docs\" />");
        StringAssert.Contains(body, "<link rel=\"alternate\" hreflang=\"de\" href=\"https://genhttp.dev/de/docs\" />");
        StringAssert.Contains(body, "<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://genhttp.dev/docs\" />");

        // only the languages the page is written in, as the sitemap lists them
        Assert.DoesNotContain("hreflang=\"fr\"", body);
        Assert.DoesNotContain("og:locale:alternate\" content=\"fr_FR", body);
    }

    /// <summary>
    /// Portuguese is written twice, as Brazil and as Portugal write it. Each
    /// is tagged with its region, and the Brazilian pages stand for Portuguese
    /// as a whole, for a reader in a country with no variant of its own.
    /// </summary>
    [TestMethod]
    public async Task AVariantOfALanguageIsTaggedWithItsRegion()
    {
        const string pages = """
            {
              "/docs": {
                "text": {
                  "en": { "title": "How It Works", "description": "Snippets, hosted." },
                  "pt": { "title": "Como funciona", "description": "Trechos, hospedados." },
                  "pt-pt": { "title": "Como funciona", "description": "Excertos, alojados." }
                }
              }
            }
            """;

        await using var fixture = await LambdaFixture.CreateAsync(options =>
        {
            options = Site()(options);
            File.WriteAllText(Path.Combine(LambdaFixture.BundleOf(options, "site"), "pages.json"), pages);
            return options;
        });

        using var response = await fixture.GetAsync("/pt-pt/docs", accept: "text/html");

        var body = await response.Content.ReadAsStringAsync();

        StringAssert.Contains(body, "<html lang=\"pt-PT\" class=\"dark\">");
        StringAssert.Contains(body, "<meta name=\"description\" content=\"Excertos, alojados.\" />");
        StringAssert.Contains(body, "<meta property=\"og:locale\" content=\"pt_PT\" />");
        StringAssert.Contains(body, "<meta property=\"og:locale:alternate\" content=\"pt_BR\" />");
        StringAssert.Contains(body, "<link rel=\"canonical\" href=\"https://genhttp.dev/pt-pt/docs\" />");
        StringAssert.Contains(body, "<link rel=\"alternate\" hreflang=\"pt-PT\" href=\"https://genhttp.dev/pt-pt/docs\" />");
        StringAssert.Contains(body, "<link rel=\"alternate\" hreflang=\"pt-BR\" href=\"https://genhttp.dev/pt/docs\" />");
        StringAssert.Contains(body, "<link rel=\"alternate\" hreflang=\"pt\" href=\"https://genhttp.dev/pt/docs\" />");

        using var sitemap = await fixture.GetAsync("/sitemap.xml");

        var xml = await sitemap.Content.ReadAsStringAsync();

        StringAssert.Contains(xml, "<loc>https://genhttp.dev/pt-pt/docs</loc>");
        StringAssert.Contains(xml, "hreflang=\"pt-PT\" href=\"https://genhttp.dev/pt-pt/docs\"");
        StringAssert.Contains(xml, "hreflang=\"pt\" href=\"https://genhttp.dev/pt/docs\"");
    }

    private static async Task ATrailingSlashIsTheSamePageAsync(LambdaFixture fixture)
    {
        using var response = await fixture.GetAsync("/de/docs/", accept: "text/html");

        StringAssert.Contains(await response.Content.ReadAsStringAsync(), "<link rel=\"canonical\" href=\"https://genhttp.dev/de/docs\" />");
    }

    private static async Task TheFrontPageIsCanonicalAtItsLanguageAsync(LambdaFixture fixture)
    {
        await TheFrontPageIsCanonicalAtItsLanguageAsync(fixture, "/en");
        await TheFrontPageIsCanonicalAtItsLanguageAsync(fixture, "/en/");
    }

    private static async Task TheFrontPageIsCanonicalAtItsLanguageAsync(LambdaFixture fixture, string path)
    {
        using var response = await fixture.GetAsync(path, accept: "text/html");

        var body = await response.Content.ReadAsStringAsync();

        StringAssert.Contains(body, "<title>Home - GenHTTP Lambda</title>");
        StringAssert.Contains(body, "<link rel=\"canonical\" href=\"https://genhttp.dev/en\" />");
        StringAssert.Contains(body, "<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://genhttp.dev/\" />");
    }

    /// <summary>
    /// A page asked for without a language is sent on to the one the visitor
    /// chose here before, or the best one their browser accepts - and to the
    /// default for a crawler, which asks in none.
    /// </summary>
    private static async Task APageWithoutALanguageIsSentOnToThePreferredOneAsync(LambdaFixture fixture)
    {
        await APageWithoutALanguageIsSentOnToThePreferredOneAsync(fixture, "de-CH,de;q=0.9,en;q=0.8", null, "/de/docs");
        await APageWithoutALanguageIsSentOnToThePreferredOneAsync(fixture, "zh, fr;q=0, en;q=0.5", null, "/en/docs");
        await APageWithoutALanguageIsSentOnToThePreferredOneAsync(fixture, "ja-JP,ja;q=0.9,en;q=0.8", null, "/ja/docs");
        await APageWithoutALanguageIsSentOnToThePreferredOneAsync(fixture, "in-ID", null, "/id/docs");
        await APageWithoutALanguageIsSentOnToThePreferredOneAsync(fixture, "pt-PT,pt;q=0.9,en;q=0.5", null, "/pt-pt/docs");
        await APageWithoutALanguageIsSentOnToThePreferredOneAsync(fixture, "pt-AO", null, "/pt-pt/docs");
        await APageWithoutALanguageIsSentOnToThePreferredOneAsync(fixture, "pt", null, "/pt/docs");
        await APageWithoutALanguageIsSentOnToThePreferredOneAsync(fixture, "en", "lang=pt-pt", "/pt-pt/docs");
        await APageWithoutALanguageIsSentOnToThePreferredOneAsync(fixture, "it;q=0.4, de;q=0.7", null, "/de/docs");
        await APageWithoutALanguageIsSentOnToThePreferredOneAsync(fixture, "PT-br", null, "/pt/docs");
        await APageWithoutALanguageIsSentOnToThePreferredOneAsync(fixture, "*", null, "/en/docs");
        await APageWithoutALanguageIsSentOnToThePreferredOneAsync(fixture, null, null, "/en/docs");
        await APageWithoutALanguageIsSentOnToThePreferredOneAsync(fixture, "de", "lang=es", "/es/docs");
        await APageWithoutALanguageIsSentOnToThePreferredOneAsync(fixture, "de", "theme=dark; lang=xx", "/de/docs");
    }

    private static async Task APageWithoutALanguageIsSentOnToThePreferredOneAsync(LambdaFixture fixture, string? accepted, string? cookie, string expected)
    {
        using var response = await RequestAsync(fixture, "/docs", accepted, cookie);

        Assert.AreEqual(HttpStatusCode.Found, response.StatusCode);
        Assert.AreEqual(expected, response.Headers.Location?.OriginalString);

        CollectionAssert.IsSubsetOf(new[] { "Accept-Language", "Cookie" }, response.Headers.Vary.ToList(),
                                    "a cache would hand one visitor's language to the next");
    }

    private static async Task TheFrontPageWithoutALanguageIsSentOnAsync(LambdaFixture fixture)
    {
        using var response = await RequestAsync(fixture, "/", "fr-FR,fr;q=0.9");

        Assert.AreEqual(HttpStatusCode.Found, response.StatusCode);
        Assert.AreEqual("/fr", response.Headers.Location?.OriginalString);
    }

    private static async Task TheQueryGoesAlongAsync(LambdaFixture fixture)
    {
        using var response = await RequestAsync(fixture, "/docs/?utm_source=mail&q=a%20b", "de");

        Assert.AreEqual("/de/docs?utm_source=mail&q=a%20b", response.Headers.Location?.OriginalString);
    }

    /// <summary>
    /// The features were a page of their own on genhttp.dev until they became
    /// its front page: a link to them, in a language or in none, leads there
    /// for good, so a search engine moves what it knew of the page along.
    /// </summary>
    private static async Task TheFeaturesLeadToTheFrontPageAsync(LambdaFixture fixture)
    {
        await TheFeaturesLeadToTheFrontPageAsync(fixture, "/de/platform", "/de");
        await TheFeaturesLeadToTheFrontPageAsync(fixture, "/pt-pt/platform/", "/pt-pt");
        await TheFeaturesLeadToTheFrontPageAsync(fixture, "/platform?utm_source=mail", "/?utm_source=mail");
    }

    private static async Task TheFeaturesLeadToTheFrontPageAsync(LambdaFixture fixture, string path, string location)
    {
        using var response = await RequestAsync(fixture, path, "de");

        Assert.AreEqual(HttpStatusCode.MovedPermanently, response.StatusCode);
        Assert.AreEqual(location, response.Headers.Location?.OriginalString);
    }

    [TestMethod]
    public async Task TheCommunityEditionMovesNothing()
    {
        await using var fixture = await LambdaFixture.CreateCommunityAsync(Site());

        using var response = await RequestAsync(fixture, "/de/platform", "de");

        Assert.AreNotEqual(HttpStatusCode.MovedPermanently, response.StatusCode, "it never had the page");
    }

    /// <summary>
    /// The editor, the pages the examples used to have, a path that does not
    /// exist - in a language or in none - and a language the site is not
    /// written in are left alone: the client marks them as not to be indexed.
    /// All but the editor are not found as well.
    /// </summary>
    private static async Task AnythingElseIsTheIndexPageUntouchedAsync(LambdaFixture fixture)
    {
        await AnythingElseIsTheIndexPageUntouchedAsync(fixture, "/editor/create", HttpStatusCode.OK);
        await AnythingElseIsTheIndexPageUntouchedAsync(fixture, "/examples/guestbook", HttpStatusCode.NotFound);
        await AnythingElseIsTheIndexPageUntouchedAsync(fixture, "/nowhere", HttpStatusCode.NotFound);
        await AnythingElseIsTheIndexPageUntouchedAsync(fixture, "/de/nowhere", HttpStatusCode.NotFound);
        await AnythingElseIsTheIndexPageUntouchedAsync(fixture, "/sv/docs", HttpStatusCode.NotFound);
    }

    private static async Task AnythingElseIsTheIndexPageUntouchedAsync(LambdaFixture fixture, string path, HttpStatusCode status)
    {
        using var response = await fixture.GetAsync(path, accept: "text/html");

        Assert.AreEqual(status, response.StatusCode);
        Assert.AreEqual(Index, await response.Content.ReadAsStringAsync());
    }

    [TestMethod]
    public async Task WithoutAPublicAddressAPictureIsNamedByItsPathAndThereIsNoAiCatalog()
    {
        await using var fixture = await LambdaFixture.CreateAsync(Site(publicUrl: null));

        await WithoutAPublicAddressNothingClaimsToBeCanonicalAsync(fixture);
        await WithoutAPublicAddressThePictureIsNamedByItsPathAsync(fixture);
        await WithoutAPublicAddressThereIsNoAiCatalogAsync(fixture);
    }

    private static async Task WithoutAPublicAddressNothingClaimsToBeCanonicalAsync(LambdaFixture fixture)
    {
        using var page = await fixture.GetAsync("/en/docs", accept: "text/html");

        var body = await page.Content.ReadAsStringAsync();

        StringAssert.Contains(body, "<title>How It Works - GenHTTP Lambda</title>");
        Assert.DoesNotContain("canonical", body);
        Assert.DoesNotContain("hreflang", body);
        Assert.DoesNotContain("og:url", body);

        using var sitemap = await fixture.GetAsync("/sitemap.xml");

        Assert.AreEqual(HttpStatusCode.NotFound, sitemap.StatusCode);

        using var robots = await fixture.GetAsync("/robots.txt");

        Assert.DoesNotContain("Sitemap:", await robots.Content.ReadAsStringAsync());
    }

    private static async Task APageIsPreviewedWithItsOwnPictureAsync(LambdaFixture fixture)
    {
        using var response = await fixture.GetAsync("/en/docs", accept: "text/html");

        var body = await response.Content.ReadAsStringAsync();

        StringAssert.Contains(body, "<meta property=\"og:image\" content=\"https://genhttp.dev/social/docs.png\" />");
        StringAssert.Contains(body, "<meta name=\"twitter:image\" content=\"https://genhttp.dev/social/docs.png\" />");
        StringAssert.Contains(body, "<meta property=\"og:image:alt\" content=\"How It Works - GenHTTP Lambda\" />");
        StringAssert.Contains(body, "<meta property=\"og:image:type\" content=\"image/png\" />");
    }

    private static async Task APageIsPreviewedWithThePictureDrawnInItsLanguageAsync(LambdaFixture fixture)
    {
        using var response = await fixture.GetAsync("/de/docs", accept: "text/html");

        var body = await response.Content.ReadAsStringAsync();

        StringAssert.Contains(body, "<meta property=\"og:image\" content=\"https://genhttp.dev/social/de/docs.jpg\" />");
        StringAssert.Contains(body, "<meta name=\"twitter:image\" content=\"https://genhttp.dev/social/de/docs.jpg\" />");
        StringAssert.Contains(body, "<meta property=\"og:image:type\" content=\"image/jpeg\" />");
    }

    private static async Task APageWithoutAPictureIsPreviewedWithTheSitesAsync(LambdaFixture fixture)
    {
        using var response = await fixture.GetAsync("/en", accept: "text/html");

        StringAssert.Contains(await response.Content.ReadAsStringAsync(),
                              "<meta property=\"og:image\" content=\"https://genhttp.dev/social/default.png\" />");
    }

    private static async Task WithoutAPublicAddressThePictureIsNamedByItsPathAsync(LambdaFixture fixture)
    {
        using var response = await fixture.GetAsync("/en/docs", accept: "text/html");

        StringAssert.Contains(await response.Content.ReadAsStringAsync(),
                              "<meta property=\"og:image\" content=\"/social/docs.png\" />");
    }

    [TestMethod]
    [DataRow("https://genhttp.dev")]
    [DataRow(null)]
    public async Task TheFrontPageDescribesTheSiteUnderItsOwnAddress(string? publicUrl)
    {
        await using var fixture = await LambdaFixture.CreateAsync(Site(publicUrl));

        using var response = await fixture.GetAsync("/de", accept: "text/html");

        var graph = Graph(await response.Content.ReadAsStringAsync());

        var types = graph.Select(node => node.GetProperty("@type").GetString()).ToList();

        CollectionAssert.AreEquivalent(new[] { "Organization", "WebSite", "WebApplication" }, types);

        var website = graph.Single(node => node.GetProperty("@type").GetString() == "WebSite");

        Assert.AreEqual("GenHTTP Lambda", website.GetProperty("name").GetString());
        Assert.AreEqual("https://genhttp.dev/", website.GetProperty("url").GetString());
        Assert.AreEqual(SiteLanguages.All.Count, website.GetProperty("inLanguage").GetArrayLength(), "the site is written in every language it has");

        var application = graph.Single(node => node.GetProperty("@type").GetString() == "WebApplication");

        Assert.AreEqual("Die Startseite.", application.GetProperty("description").GetString());
        Assert.AreEqual("de", application.GetProperty("inLanguage").GetString());
        Assert.AreEqual("https://genhttp.dev/de", application.GetProperty("url").GetString());
    }

    private static async Task OnlyTheFrontPageDescribesTheSiteAsync(LambdaFixture fixture)
    {
        using var response = await fixture.GetAsync("/en/docs", accept: "text/html");

        Assert.DoesNotContain("application/ld+json", await response.Content.ReadAsStringAsync());
    }

    private static async Task RobotsKeepOutOfThePrivatePartsAndPointAtTheSitemapAsync(LambdaFixture fixture)
    {
        using var response = await fixture.GetAsync("/robots.txt");

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);
        Assert.AreEqual("text/plain", response.Content.Headers.ContentType?.MediaType);

        var body = await response.Content.ReadAsStringAsync();

        StringAssert.Contains(body, "Disallow: /api/");
        StringAssert.Contains(body, "Disallow: /editor/");
        StringAssert.Contains(body, "Disallow: /features/");
        StringAssert.Contains(body, "Sitemap: https://genhttp.dev/sitemap.xml");
    }

    private static async Task LlmsTextIsMarkdownWithATitleAndLinksAsync(LambdaFixture fixture)
    {
        using var response = await fixture.GetAsync("/llms.txt");

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);
        Assert.AreEqual("text/markdown", response.Content.Headers.ContentType?.MediaType);

        var body = await response.Content.ReadAsStringAsync();

        Assert.IsTrue(body.StartsWith("# GenHTTP Lambda\n"));
        StringAssert.Contains(body, "> The front page.");
        StringAssert.Contains(body, "- [How It Works](https://genhttp.dev/en/docs): Snippets & \"handlers\", hosted.");
        StringAssert.Contains(body, "(https://genhttp.dev/mcp)");
        StringAssert.Contains(body, "(https://genhttp.dev/api/v1/openapi.json)");
    }

    private static async Task TheAiCatalogNamesTheMcpServerAndTheApiAsync(LambdaFixture fixture)
    {
        using var response = await fixture.GetAsync("/.well-known/ai-catalog.json");

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);
        Assert.AreEqual("application/json", response.Content.Headers.ContentType?.MediaType);

        using var catalog = JsonDocument.Parse(await response.Content.ReadAsStringAsync());

        var root = catalog.RootElement;

        Assert.AreEqual("1.0", root.GetProperty("specVersion").GetString());
        Assert.AreEqual("GenHTTP Lambda", root.GetProperty("host").GetProperty("displayName").GetString());

        // the description of the API, which every installation has - the site's guide is gone
        Assert.AreEqual("https://genhttp.dev/api/v1/scalar/", root.GetProperty("host").GetProperty("documentationUrl").GetString());

        var entries = root.GetProperty("entries").EnumerateArray().ToList();

        Assert.AreEqual("urn:air:genhttp.dev:server:lambda", entries[0].GetProperty("identifier").GetString());
        Assert.AreEqual("https://genhttp.dev/mcp", entries[0].GetProperty("data").GetProperty("remotes")[0].GetProperty("url").GetString());
        Assert.AreEqual("https://genhttp.dev/api/v1/openapi.json", entries[1].GetProperty("url").GetString());
    }

    private static async Task AnAddressThatIsNoPageIsNotFoundAsync(LambdaFixture fixture)
    {
        await AnAddressThatIsNoPageIsNotFoundAsync(fixture, "/nothing.txt");
        await AnAddressThatIsNoPageIsNotFoundAsync(fixture, "/.well-known/security.txt");
        await AnAddressThatIsNoPageIsNotFoundAsync(fixture, "/de/nothing");
        await AnAddressThatIsNoPageIsNotFoundAsync(fixture, "/nothing/at/all");
    }

    private static async Task AnAddressThatIsNoPageIsNotFoundAsync(LambdaFixture fixture, string path)
    {
        using var response = await fixture.GetAsync(path);

        Assert.AreEqual(HttpStatusCode.NotFound, response.StatusCode);
        Assert.DoesNotContain("<div id=\"app\">", await response.Content.ReadAsStringAsync());
    }

    private static async Task APersonAskingForNoPageSeesTheApplicationSayItIsNotFoundAsync(LambdaFixture fixture)
    {
        using var response = await fixture.GetAsync("/de/nothing", accept: "text/html");

        Assert.AreEqual(HttpStatusCode.NotFound, response.StatusCode);
        StringAssert.Contains(await response.Content.ReadAsStringAsync(), "<div id=\"app\">");
    }

    private static async Task TheEditorAndTheAdministrationAreTheApplicationAsync(LambdaFixture fixture)
    {
        await TheEditorAndTheAdministrationAreTheApplicationAsync(fixture, "/editor/create");
        await TheEditorAndTheAdministrationAreTheApplicationAsync(fixture, "/editor/some-key/logs");
        await TheEditorAndTheAdministrationAreTheApplicationAsync(fixture, "/admin");
        await TheEditorAndTheAdministrationAreTheApplicationAsync(fixture, "/admin/lambdas");
    }

    private static async Task TheEditorAndTheAdministrationAreTheApplicationAsync(LambdaFixture fixture, string path)
    {
        using var response = await fixture.GetAsync(path, accept: "text/html");

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);
        StringAssert.Contains(await response.Content.ReadAsStringAsync(), "<div id=\"app\">");
    }

    private static async Task WithoutAPublicAddressThereIsNoAiCatalogAsync(LambdaFixture fixture)
    {
        using var response = await fixture.GetAsync("/.well-known/ai-catalog.json");

        Assert.AreEqual(HttpStatusCode.NotFound, response.StatusCode);
    }

    private static async Task TheSitemapListsEveryPageInEveryLanguageAsync(LambdaFixture fixture)
    {
        using var response = await fixture.GetAsync("/sitemap.xml");

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);
        Assert.AreEqual("application/xml", response.Content.Headers.ContentType?.MediaType);

        var sitemap = XDocument.Parse(await response.Content.ReadAsStringAsync());

        XNamespace ns = "http://www.sitemaps.org/schemas/sitemap/0.9";
        XNamespace xhtml = "http://www.w3.org/1999/xhtml";

        var urls = sitemap.Descendants(ns + "url").ToList();

        var locations = urls.Select(url => url.Element(ns + "loc")!.Value).ToList();

        CollectionAssert.AreEquivalent(new[]
        {
            "https://genhttp.dev/en", "https://genhttp.dev/de",
            "https://genhttp.dev/en/docs", "https://genhttp.dev/de/docs"
        }, locations, "only the pages themselves, not the addresses that send a visitor on");

        var docs = urls.Single(url => url.Element(ns + "loc")!.Value == "https://genhttp.dev/de/docs");

        var alternates = docs.Elements(xhtml + "link").ToDictionary(link => link.Attribute("hreflang")!.Value, link => link.Attribute("href")!.Value);

        Assert.AreEqual("https://genhttp.dev/en/docs", alternates["en"]);
        Assert.AreEqual("https://genhttp.dev/de/docs", alternates["de"]);
        Assert.AreEqual("https://genhttp.dev/docs", alternates["x-default"]);
    }

    private static async Task<HttpResponseMessage> RequestAsync(LambdaFixture fixture, string path, string? accepted, string? cookie = null)
    {
        using var request = fixture.Host.GetRequest(path);

        request.Headers.TryAddWithoutValidation("Accept", "text/html");

        if (accepted != null)
        {
            request.Headers.TryAddWithoutValidation("Accept-Language", accepted);
        }

        if (cookie != null)
        {
            request.Headers.TryAddWithoutValidation("Cookie", cookie);
        }

        return await fixture.Host.GetResponseAsync(request);
    }

    private static List<JsonElement> Graph(string body)
    {
        var script = Regex.Match(body, "<script type=\"application/ld\\+json\">(.*?)</script>", RegexOptions.Singleline);

        Assert.IsTrue(script.Success, "the front page carries no structured data");

        return JsonDocument.Parse(script.Groups[1].Value).RootElement.GetProperty("@graph").EnumerateArray().ToList();
    }

}
