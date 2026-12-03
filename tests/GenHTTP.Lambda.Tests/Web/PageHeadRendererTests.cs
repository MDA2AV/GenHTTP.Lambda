using System.Text.RegularExpressions;

using GenHTTP.Lambda.Services.Branding;
using GenHTTP.Lambda.Web;

namespace GenHTTP.Lambda.Tests.Web;

/// <summary>
/// Unit tests for <see cref="PageHeadRenderer"/>: single-pass meta tag
/// replacement and removal, literal handling of special characters, and
/// branded link-preview rules.
/// </summary>
[TestClass]
public sealed class PageHeadRendererTests
{

    private const string Markup = """
        <!doctype html>
        <html lang="en" class="dark">
        <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Initial description" />
        <meta property="og:site_name" content="GenHTTP Lambda" />
        <meta property="og:title" content="Initial title" />
        <meta property="og:image" content="/social/default.png" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:alt" content="Initial alt" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="/social/default.png" />
        <title>Initial - GenHTTP Lambda</title>
        </head>
        <body></body>
        </html>
        """;

    [TestMethod]
    public void ReplacesExistingMetaTagsInPlaceInsertsMissingOnesAndPreservesSpecialCharacters()
    {
        var renderer = new PageHeadRenderer("https://genhttp.dev");
        var page = new SitePage("de", "/pricing", "Preis $100 & $&", "Kosten $1 & \"mehr\"", ["en", "de"], "/social/de/pricing.jpg");

        var rendered = renderer.Render(Markup, page);

        StringAssert.Contains(rendered, "<html lang=\"de\" class=\"dark\">");
        StringAssert.Contains(rendered, "<title>Preis $100 &amp; $&amp; - GenHTTP Lambda</title>");
        StringAssert.Contains(rendered, "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />");
        StringAssert.Contains(rendered, "<meta property=\"og:site_name\" content=\"GenHTTP Lambda\" />");
        StringAssert.Contains(rendered, "<meta name=\"description\" content=\"Kosten $1 &amp; &quot;mehr&quot;\" />");
        StringAssert.Contains(rendered, "<meta property=\"og:title\" content=\"Preis $100 &amp; $&amp; - GenHTTP Lambda\" />");
        StringAssert.Contains(rendered, "<meta property=\"og:description\" content=\"Kosten $1 &amp; &quot;mehr&quot;\" />");
        StringAssert.Contains(rendered, "<meta name=\"twitter:title\" content=\"Preis $100 &amp; $&amp; - GenHTTP Lambda\" />");
        StringAssert.Contains(rendered, "<meta name=\"twitter:description\" content=\"Kosten $1 &amp; &quot;mehr&quot;\" />");
        StringAssert.Contains(rendered, "<meta property=\"og:locale\" content=\"de_DE\" />");
        StringAssert.Contains(rendered, "<meta property=\"og:locale:alternate\" content=\"en_US\" />");
        StringAssert.Contains(rendered, "<meta property=\"og:image\" content=\"https://genhttp.dev/social/de/pricing.jpg\" />");
        StringAssert.Contains(rendered, "<meta property=\"og:image:type\" content=\"image/jpeg\" />");
        StringAssert.Contains(rendered, "<meta property=\"og:image:alt\" content=\"Preis $100 &amp; $&amp; - GenHTTP Lambda\" />");
        StringAssert.Contains(rendered, "<meta name=\"twitter:card\" content=\"summary_large_image\" />");
        StringAssert.Contains(rendered, "<meta name=\"twitter:image\" content=\"https://genhttp.dev/social/de/pricing.jpg\" />");
        StringAssert.Contains(rendered, "<meta property=\"og:url\" content=\"https://genhttp.dev/de/pricing\" />");
        StringAssert.Contains(rendered, "<link rel=\"canonical\" href=\"https://genhttp.dev/de/pricing\" />");
        StringAssert.Contains(rendered, "<link rel=\"alternate\" hreflang=\"en\" href=\"https://genhttp.dev/en/pricing\" />");
        StringAssert.Contains(rendered, "<link rel=\"alternate\" hreflang=\"de\" href=\"https://genhttp.dev/de/pricing\" />");
        StringAssert.Contains(rendered, "<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://genhttp.dev/pricing\" />");

        Assert.AreEqual(1, Regex.Matches(rendered, "name=\"description\"").Count, "existing meta tags are replaced rather than duplicated");
        Assert.AreEqual(1, Regex.Matches(rendered, "property=\"og:image\"").Count);
        Assert.DoesNotContain("Initial description", rendered);
        Assert.DoesNotContain("Initial title", rendered);
    }

    [TestMethod]
    public void BrandedInstallationUsesRasterLogoRemovesSvgPreviewImagesAndKeepsLambdaImages()
    {
        var renderer = new PageHeadRenderer("https://apps.example.com");
        var page = new SitePage("en", "/", "Home", "Welcome.", ["en"]);

        // name without logo (SVG monogram): removes site preview image tags and switches twitter card to summary
        var monogramBrand = Brand.Platform.Named("Acme Apps");
        var withoutRaster = renderer.Render(Markup, page, monogramBrand);

        Assert.DoesNotContain("og:image", withoutRaster);
        Assert.DoesNotContain("twitter:image", withoutRaster);
        StringAssert.Contains(withoutRaster, "<meta name=\"twitter:card\" content=\"summary\" />");

        // raster PNG logo: replaces image tags with logo and switches twitter card to summary
        var rasterBrand = Brand.Of("Acme Apps", new BrandPicture([1, 2, 3], "image/png", DateTime.UtcNow), BrandLook.Platform);
        var withRaster = renderer.Render(Markup, page, rasterBrand);

        StringAssert.Contains(withRaster, $"<meta property=\"og:image\" content=\"https://apps.example.com{rasterBrand.PicturePath}\" />");
        StringAssert.Contains(withRaster, "<meta property=\"og:image:type\" content=\"image/png\" />");
        StringAssert.Contains(withRaster, $"<meta name=\"twitter:image\" content=\"https://apps.example.com{rasterBrand.PicturePath}\" />");
        StringAssert.Contains(withRaster, "<meta name=\"twitter:card\" content=\"summary\" />");

        // lambda's own picture (ImageType set) stays intact even on a branded installation without raster logo
        var lambdaPage = new SitePage("en", "/source/quiz", "Quiz", "A quiz.", ["en"], "/api/v1/showcases/quiz/image", "image/webp");
        var withLambdaPicture = renderer.Render(Markup, lambdaPage, monogramBrand);

        StringAssert.Contains(withLambdaPicture, "<meta property=\"og:image\" content=\"https://apps.example.com/api/v1/showcases/quiz/image\" />");
        StringAssert.Contains(withLambdaPicture, "<meta property=\"og:image:type\" content=\"image/webp\" />");
        StringAssert.Contains(withLambdaPicture, "<meta name=\"twitter:card\" content=\"summary_large_image\" />");
    }

    [TestMethod]
    public void InsertsLangAttributeWhenMissingAndRendersSourceStructuredDataOnlyWithPublicUrl()
    {
        const string bareHtml = "<!doctype html><html><head><title>App</title></head><body></body></html>";
        var page = new SitePage("pt-pt", "/source/quiz", "Quiz", "Source code.", ["pt-pt"]);
        var schema = new SourceSchema("Quiz", "Source code.", "https://spdx.org/licenses/MIT.html", "Ada", new DateTime(2026, 4, 1), "https://quiz.genhttp.run/");

        var withUrl = new PageHeadRenderer("https://genhttp.dev").RenderSource(bareHtml, page, schema);

        StringAssert.Contains(withUrl, "<html lang=\"pt-PT\">");
        StringAssert.Contains(withUrl, "<script type=\"application/ld+json\">");
        StringAssert.Contains(withUrl, "\"@type\":\"SoftwareSourceCode\"");

        var withoutUrl = new PageHeadRenderer(null).RenderSource(bareHtml, page, schema);

        StringAssert.Contains(withoutUrl, "<html lang=\"pt-PT\">");
        Assert.DoesNotContain("application/ld+json", withoutUrl);
    }

}
