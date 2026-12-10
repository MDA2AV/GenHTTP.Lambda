using System.IO.Compression;
using System.Net;
using System.Text;

using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

namespace GenHTTP.Lambda.Tests.Api;

/// <summary>
/// Versions and drafts downloaded and uploaded as a zip archive.
/// </summary>
[TestClass]
public sealed class ArchiveTests
{

    [TestMethod]
    public async Task TheCodeGoesOutAsAZipAndComesBackChanged()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var lambda = await fixture.CreateLambdaAsync();

        using (var downloaded = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}/versions/1/zip"))
        {
            Assert.AreEqual(HttpStatusCode.OK, downloaded.StatusCode);
            Assert.AreEqual("application/zip", downloaded.Content.Headers.ContentType?.MediaType);

            using var zip = new ZipArchive(new MemoryStream(await downloaded.Content.ReadAsByteArrayAsync()));

            Assert.IsNotNull(zip.GetEntry("lambda.cs"), "the files keep the names they have in the lambda");
        }

        // text as editors write it, with byte order marks - and a picture that happens to begin with one
        byte[] mark = [0xEF, 0xBB, 0xBF];

        byte[] picture = [.. mark, 0x47, 0x49, 0x46, 0x38, 0x39, 0x61, 0x00, 0xFF];

        var changed = Zip(("lambda.cs", [.. mark, .. Encoding.UTF8.GetBytes("return Content.From(Resource.FromString(Greeter.Text));")]),
                          ("Greeter.cs", Encoding.UTF8.GetBytes("static class Greeter { public const string Text = \"from a zip\"; }")),
                          ("resources/site/logo.gif", picture),
                          ("resources/site/page.html", [.. mark, .. mark, .. Encoding.UTF8.GetBytes("<p>twice</p>")]));

        var content = await UploadAsync(fixture, lambda.PrivateKey, changed);

        CollectionAssert.AreEqual(new[] { "lambda.cs", "Greeter.cs", "resources/site/logo.gif", "resources/site/page.html" }, content.Files.Select(f => f.Name).ToArray());

        Assert.AreEqual("base64", content.Files[2].Encoding, "binary files are kept as base64");
        CollectionAssert.AreEqual(picture, content.Files[2].Bytes, "as they came, whatever they begin with");

        Assert.AreEqual("return Content.From(Resource.FromString(Greeter.Text));", content.Files[0].Code, "text without its byte order mark");
        Assert.AreEqual("<p>twice</p>", content.Files[3].Code, "and without every one it begins with");

        Assert.IsTrue((await fixture.DeployAsync(lambda.PrivateKey)).Success);

        using (var served = await fixture.GetAsync($"http://{lambda.PublicKey}.localhost/"))
        {
            Assert.AreEqual("from a zip", await served.GetContentAsync());
        }

        // a wrapping folder and hidden files are left out
        var wrapped = await UploadAsync(fixture, lambda.PrivateKey, Zip(("project/lambda.cs", Encoding.UTF8.GetBytes("return Content.From(Resource.FromString(\"hi\"));")),
                                                                        ("project/resources/site/app.css", Encoding.UTF8.GetBytes("body { margin: 0 }")),
                                                                        ("project/.git/HEAD", Encoding.UTF8.GetBytes("ref: refs/heads/main")),
                                                                        ("project/.DS_Store", [0x00, 0x01])));

        CollectionAssert.AreEqual(new[] { "lambda.cs", "resources/site/app.css" }, wrapped.Files.Select(f => f.Name).ToArray());
        Assert.IsNull(wrapped.Files[1].Encoding, "text files stay text");

        // notes sent in the query are kept as they were written - with a space as curl and every URL builder send one
        using (var request = fixture.Host.GetRequest($"/api/v1/lambdas/{lambda.PrivateKey}/versions/zip?change=Says%20hello+again", HttpMethod.Post))
        {
            request.Content = new ByteArrayContent(Zip(("lambda.cs", Encoding.UTF8.GetBytes("return Content.From(Resource.FromString(\"hello\"));"))));
            request.Content.Headers.ContentType = new("application/zip");

            using var uploaded = await fixture.Host.GetResponseAsync(request);

            Assert.AreEqual("Says hello again", (await uploaded.GetContentAsync<SavedVersionResponse>()).Change);
        }

        // what is no zip of a lambda is refused
        foreach (var (archive, what) in new[] { (Encoding.UTF8.GetBytes("not a zip"), "not a zip"), (Zip(("Other.cs", Encoding.UTF8.GetBytes("class Other { }"))), "no entry file") })
        {
            using var refused = await SendAsync(fixture, lambda.PrivateKey, archive);

            Assert.AreEqual(HttpStatusCode.BadRequest, refused.StatusCode, what);
        }

        var versions = await VersionsAsync(fixture, lambda.PrivateKey);

        // a draft is downloaded, changed and put back as often as it takes
        using var created = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/features", new CreateFeatureRequest("Second"));

        var feature = await created.GetContentAsync<FeatureResponse>();

        using (var downloaded = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}/features/{feature.Key}/zip"))
        {
            using var zip = new ZipArchive(new MemoryStream(await downloaded.Content.ReadAsByteArrayAsync()));

            Assert.IsNotNull(zip.GetEntry("lambda.cs"), "a feature downloads like a version");
        }

        for (var i = 0; i < 2; i++)
        {
            using var request = fixture.Host.GetRequest($"/api/v1/lambdas/{lambda.PrivateKey}/features/{feature.Key}/zip?deploy=true&change=Says%20second", HttpMethod.Put);

            request.Content = new ByteArrayContent(Zip(("lambda.cs", Encoding.UTF8.GetBytes($"return Content.From(Resource.FromString(\"second {i}\"));"))));
            request.Content.Headers.ContentType = new("application/zip");

            using var put = await fixture.Host.GetResponseAsync(request);

            Assert.AreEqual(HttpStatusCode.OK, put.StatusCode, await put.Content.ReadAsStringAsync());

            var saved = await put.GetContentAsync<FeatureSavedResponse>();

            Assert.AreEqual("Says second", saved.Feature.Change);
            Assert.IsTrue(saved.Preview?.Success);
        }

        using (var preview = await fixture.GetAsync($"/features/{feature.Key}/"))
        {
            Assert.AreEqual("second 1", await preview.GetContentAsync());
        }

        using (var live = await fixture.GetAsync($"http://{lambda.PublicKey}.localhost/"))
        {
            Assert.AreEqual("from a zip", await live.GetContentAsync(), "and the lambda itself is not touched");
        }

        Assert.AreEqual(versions, await VersionsAsync(fixture, lambda.PrivateKey), "however often a feature is saved, no version is made");
    }

    private static async Task<HttpResponseMessage> SendAsync(LambdaFixture fixture, string privateKey, byte[] archive)
    {
        using var request = fixture.Host.GetRequest($"/api/v1/lambdas/{privateKey}/versions/zip", HttpMethod.Post);

        request.Content = new ByteArrayContent(archive);
        request.Content.Headers.ContentType = new("application/zip");

        return await fixture.Host.GetResponseAsync(request);
    }

    /// <summary>
    /// Uploads an archive as a new version, and reads that version back.
    /// </summary>
    private static async Task<VersionContentResponse> UploadAsync(LambdaFixture fixture, string privateKey, byte[] archive)
    {
        using var uploaded = await SendAsync(fixture, privateKey, archive);

        Assert.AreEqual(HttpStatusCode.Created, uploaded.StatusCode, await uploaded.Content.ReadAsStringAsync());

        var version = await uploaded.GetContentAsync<VersionResponse>();

        using var read = await fixture.GetAsync($"/api/v1/lambdas/{privateKey}/versions/{version.Version}");

        return await read.GetContentAsync<VersionContentResponse>();
    }

    private static async Task<int> VersionsAsync(LambdaFixture fixture, string privateKey)
    {
        using var listed = await fixture.GetAsync($"/api/v1/lambdas/{privateKey}/versions");

        return (await listed.GetContentAsync<List<VersionResponse>>()).Count;
    }

    private static byte[] Zip(params (string Name, byte[] Content)[] files)
    {
        using var buffer = new MemoryStream();

        using (var zip = new ZipArchive(buffer, ZipArchiveMode.Create, true))
        {
            foreach (var (name, content) in files)
            {
                using var target = zip.CreateEntry(name).Open();

                target.Write(content);
            }
        }

        return buffer.ToArray();
    }

}
