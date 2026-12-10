using GenHTTP.Lambda.Web;

namespace GenHTTP.Lambda.Tests.Web;

/// <summary>
/// Unit tests for <see cref="Bundle"/>: timestamp-based caching and hot reload
/// of <c>index.html</c> and <c>manifest.json</c>, including fallback behavior
/// when files appear, change, or are removed.
/// </summary>
[TestClass]
public sealed class BundleTests
{

    [TestMethod]
    public void IndexAndManifestAreCachedAcrossCallsAndReloadOnChange()
    {
        var directory = Path.Combine(Path.GetTempPath(), "genhttp-lambda-tests", Guid.NewGuid().ToString("n"));

        Directory.CreateDirectory(directory);

        try
        {
            var bundle = Bundle.In(directory);

            // missing files return their fallbacks
            var placeholder = bundle.Index();

            StringAssert.Contains(placeholder, "The frontend has not been built yet", "missing index returns placeholder markup");
            Assert.IsTrue(ReferenceEquals(placeholder, bundle.Index()), "missing index caches the placeholder reference");
            Assert.IsNull(bundle.Manifest(), "missing manifest returns null");

            // writing both files loads and caches them by timestamp
            var indexFile = Path.Combine(directory, "index.html");
            var manifestFile = Path.Combine(directory, "manifest.json");

            File.WriteAllText(indexFile, "<!doctype html><title>v1</title>");
            File.WriteAllText(manifestFile, "{\"name\":\"v1\"}");

            var firstIndex = bundle.Index();
            var firstManifest = bundle.Manifest();

            Assert.AreEqual("<!doctype html><title>v1</title>", firstIndex);
            Assert.IsTrue(ReferenceEquals(firstIndex, bundle.Index()), "index string is cached across calls");

            Assert.AreEqual("{\"name\":\"v1\"}", firstManifest);
            Assert.IsTrue(ReferenceEquals(firstManifest, bundle.Manifest()), "manifest string is cached across calls");

            // updating with a newer timestamp refreshes both caches
            var newer = DateTime.UtcNow.AddSeconds(5);

            File.WriteAllText(indexFile, "<!doctype html><title>v2</title>");
            File.SetLastWriteTimeUtc(indexFile, newer);

            File.WriteAllText(manifestFile, "{\"name\":\"v2\"}");
            File.SetLastWriteTimeUtc(manifestFile, newer);

            var secondIndex = bundle.Index();
            var secondManifest = bundle.Manifest();

            Assert.AreEqual("<!doctype html><title>v2</title>", secondIndex);
            Assert.IsFalse(ReferenceEquals(firstIndex, secondIndex), "newer index timestamp replaces cached markup");

            Assert.AreEqual("{\"name\":\"v2\"}", secondManifest);
            Assert.IsFalse(ReferenceEquals(firstManifest, secondManifest), "newer manifest timestamp replaces cached content");

            // deleting both files returns to their fallbacks
            File.Delete(indexFile);
            File.Delete(manifestFile);

            StringAssert.Contains(bundle.Index(), "The frontend has not been built yet", "deleted index falls back to placeholder");
            Assert.IsNull(bundle.Manifest(), "deleted manifest falls back to null");
        }
        finally
        {
            Directory.Delete(directory, recursive: true);
        }
    }

}
