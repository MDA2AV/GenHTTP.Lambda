using GenHTTP.Lambda.Services.Branding;
using GenHTTP.Lambda.Web;

namespace GenHTTP.Lambda.Tests.Web;

/// <summary>
/// Unit tests for <see cref="SitePagesTable"/>: snapshot caching of both raw
/// and filtered non-template page maps, live reload on timestamp changes, and
/// template lookups.
/// </summary>
[TestClass]
public sealed class SitePagesTableTests
{

    private const string SamplePages = """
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
              "en": { "title": "Docs", "description": "How it works." },
              "de": { "title": "Doku", "description": "Wie es läuft.", "image": "/social/de/docs.jpg" }
            }
          },
          "/source/:key": {
            "text": {
              "en": { "title": "{name} - Source", "description": "Built on {platform}." }
            }
          }
        }
        """;

    [TestMethod]
    public void FilteredPagesAndResolvedLookupsAreCachedAcrossCallsAndReloadOnChange()
    {
        var directory = Path.Combine(Path.GetTempPath(), "genhttp-lambda-tests", Guid.NewGuid().ToString("n"));

        Directory.CreateDirectory(directory);

        try
        {
            var pageFile = Path.Combine(directory, "pages.json");

            File.WriteAllText(pageFile, SamplePages);

            var table = new SitePagesTable(Bundle.In(directory));

            Assert.IsTrue(table.HasPages);
            Assert.IsTrue(table.IsPage("/docs"));
            Assert.IsTrue(table.IsPage("/docs/"));
            Assert.IsFalse(table.IsPage("/source/:key"), "template entries are excluded from public pages");

            var firstPages = table.Pages;
            var secondPages = table.Pages;

            Assert.IsTrue(ReferenceEquals(firstPages, secondPages), "filtered pages map is cached in the snapshot");
            Assert.AreEqual(2, firstPages.Count);

            var firstFind = table.Find("/de/docs");
            var secondFind = table.Find("/de/docs/");

            Assert.IsNotNull(firstFind);
            Assert.IsTrue(ReferenceEquals(firstFind, secondFind), "resolved SitePage is cached in the snapshot");
            Assert.AreEqual("/social/de/docs.jpg", firstFind.Image);
            Assert.IsNull(table.Find("/en/source/:key"), "template entries are never resolved as public pages");

            // updating pages.json with a newer timestamp replaces the cached snapshot
            const string updatedPages = """
                {
                  "/": {
                    "text": {
                      "en": { "title": "Updated", "description": "Fresh build." }
                    }
                  }
                }
                """;

            File.WriteAllText(pageFile, updatedPages);
            File.SetLastWriteTimeUtc(pageFile, DateTime.UtcNow.AddSeconds(5));

            var reloaded = table.Pages;

            Assert.IsFalse(ReferenceEquals(firstPages, reloaded), "newer timestamp refreshes the snapshot");
            Assert.AreEqual(1, reloaded.Count);
            Assert.AreEqual("Updated", table.Find("/en")?.Title);
            Assert.IsNull(table.Find("/de/docs"));
        }
        finally
        {
            Directory.Delete(directory, recursive: true);
        }
    }

    [TestMethod]
    public void FixedTableResolvesWordsSourceTemplatesAndFallbacks()
    {
        var table = SitePagesTable.From(SamplePages);

        Assert.IsTrue(ReferenceEquals(table.Pages, table.Pages), "fixed tables reuse their filtered map");

        var brand = Brand.Platform.Named("Acme Apps");
        var source = table.Source("en", "/source/quiz", "Quiz", null, null, brand);

        Assert.AreEqual("Quiz - Source", source.Title);
        Assert.AreEqual("Built on Acme Apps.", source.Description);
        CollectionAssert.AreEqual(new[] { "en" }, source.Languages.ToList());

        var custom = table.Source("de", "/source/quiz", "Quiz", "Custom summary", "/img.png", brand);

        Assert.AreEqual("Custom summary", custom.Description, "explicit about takes precedence over template description");
        Assert.AreEqual("/img.png", custom.Image);
        CollectionAssert.AreEqual(new[] { "en", "de" }, custom.Languages.ToList(), "requested language is included when not in template");

        var fallback = new SiteText("Fallback", "Fallback description");

        var (enLang, enText) = table.Words(SitePagesTable.SourceTemplate, "en", fallback);
        Assert.AreEqual("en", enLang);
        Assert.AreEqual("{name} - Source", enText.Title);

        var (missingLang, missingText) = table.Words(SitePagesTable.SourceTemplate, "fr", fallback);
        Assert.AreEqual("en", missingLang, "missing language falls back to default language");
        Assert.AreEqual("{name} - Source", missingText.Title);

        var (unknownLang, unknownText) = table.Words("hosting:/missing", "de", fallback);
        Assert.AreEqual("en", unknownLang);
        Assert.AreEqual(fallback, unknownText);
    }

    [TestMethod]
    public void MissingOrMalformedPageFileYieldsAnEmptyTable()
    {
        var directory = Path.Combine(Path.GetTempPath(), "genhttp-lambda-tests", Guid.NewGuid().ToString("n"));

        Directory.CreateDirectory(directory);

        try
        {
            var table = new SitePagesTable(Bundle.In(directory));

            Assert.IsFalse(table.HasPages);
            Assert.IsNull(table.Find("/en"));

            var pageFile = Path.Combine(directory, "pages.json");

            File.WriteAllText(pageFile, "{ not valid json");
            File.SetLastWriteTimeUtc(pageFile, DateTime.UtcNow.AddSeconds(5));

            Assert.IsFalse(table.HasPages);
            Assert.AreEqual(SiteLanguages.All.Count, table.SourceLanguages().Count);
        }
        finally
        {
            Directory.Delete(directory, recursive: true);
        }
    }

}
