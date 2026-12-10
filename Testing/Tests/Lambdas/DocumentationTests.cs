using System.IO.Compression;
using System.Net;
using System.Text;
using System.Text.Json.Nodes;

using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Services.Deployment.Model;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

namespace GenHTTP.Lambda.Tests.Lambdas;

/// <summary>
/// What a version keeps about itself in its code: its documentation and its
/// tests, in docs/ and tests/ - folders like any other, which the editor and
/// the agents read for what they are.
/// </summary>
[TestClass]
public sealed class DocumentationTests
{
    private const string Product = """
        # Guest book

        <!-- written by the agent -->

        A guest book people can **sign** with a name and a message, newest entries first - see [the page](web/index.html).

        ## Who it is for

        Visitors of a small website.
        """;

    private const string Decisions = "# Decisions\n\n## Entries are one JSON file\n\nA few hundred need no database.\n";

    private const string Testing = "# How it is tested\n\n`node smoke.mjs <address>` signs it once and reads it back.\n";

    private const string Snippet = "return Content.From(Resource.FromString(\"hello\"));";

    #region Kept with the version

    [TestMethod]
    public async Task TheDocumentationAndTestsAreFilesOfTheVersionWhichOwnersReadAndAgentsWrite()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        await DocumentationAndTestsAreKeptWithTheirVersionAsync(fixture);
        await DocumentationAndTestsAreNeitherCompiledNorServedAsync(fixture);
        await TheDocumentationAndTheTestsAreFilesLikeAnyOtherAsync(fixture);
        await AVersionCanBeReadForItsDocumentationAloneAsync(fixture);
        await TheSummarySaysWhatTheAppIsForAsync(fixture);
        await AFeatureCarriesItsDocumentationIntoTheVersionItBecomesAsync(fixture);
        await TheZipOfAVersionHoldsItsDocumentationAndTestsAsync(fixture);
        await ASecretTheDocumentationMentionsIsNotOneTheCodeReadsAsync(fixture);
        await AnAgentIsHandedTheDocumentationBeforeTheFilesAsync(fixture);
        await AnAgentIsToldWhatIsNotWrittenYetAsync(fixture);
        await AnAgentIsToldToWriteAndKeepTheDocumentationAsync(fixture);
        await ADocumentNamingTheLiveAddressIsNotALinkThatLeaksAsync(fixture);
    }

    private static async Task DocumentationAndTestsAreKeptWithTheirVersionAsync(LambdaFixture fixture)
    {
        var lambda = await fixture.CreateLambdaAsync();

        var documented = await SaveAsync(fixture, lambda.PrivateKey, Documented(Snippet));

        // a change of the code alone keeps what is written about it
        var changed = await ChangeAsync(fixture, lambda.PrivateKey, new VersionChangeRequest(null, null,
            [new FileEdit(LambdaSource.EntryName, "hello", "hello again")]));

        var read = await ReadAsync(fixture, lambda.PrivateKey, changed);

        Assert.AreEqual(Product, File(read, LambdaSource.ProductDoc), "the documentation goes on with the program");
        Assert.AreEqual("console.log('ok');", File(read, "tests/smoke.mjs"), "and so do the tests");

        // and a change of the documentation leaves the version before it as it was
        var described = await ChangeAsync(fixture, lambda.PrivateKey, new VersionChangeRequest(null, null,
            [new FileEdit(LambdaSource.ProductDoc, "newest entries first", "newest entries first, and it keeps them for a year")]));

        StringAssert.Contains(File(await ReadAsync(fixture, lambda.PrivateKey, described), LambdaSource.ProductDoc), "for a year");

        Assert.AreEqual(Product, File(await ReadAsync(fixture, lambda.PrivateKey, documented), LambdaSource.ProductDoc),
                        "a version never changes, so rolling back brings back the documentation that was true of it");
    }

    private static async Task DocumentationAndTestsAreNeitherCompiledNorServedAsync(LambdaFixture fixture)
    {
        var lambda = await fixture.CreateLambdaAsync();

        await SaveAsync(fixture, lambda.PrivateKey, new VersionRequest(
        [
            new LambdaFile(LambdaSource.EntryName, "return Layout.Create().Add(Resources.Files());"),
            new LambdaFile("resources/index.html", "<p>the page</p>"),
            new LambdaFile(LambdaSource.ProductDoc, Product),
            // a test script - of a language that is not compiled, and not a program anybody could compile
            new LambdaFile("tests/check.mjs", "this is a test script, not code of the lambda"),
        ]));

        var deployed = await fixture.DeployAsync(lambda.PrivateKey);

        Assert.IsTrue(deployed.Success, "a script among the tests is not compiled");

        using var page = await fixture.GetAsync($"http://{lambda.PublicKey}.localhost/index.html");

        Assert.AreEqual("<p>the page</p>", await page.GetContentAsync(), "the resources are served");

        using var documentation = await fixture.GetAsync($"http://{lambda.PublicKey}.localhost/docs/product.md");

        Assert.AreEqual(HttpStatusCode.NotFound, documentation.StatusCode, "what is written about it is not");

        using var summary = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}/summary");

        var storage = (await summary.GetContentAsync<LambdaSummaryResponse>()).Storage;

        Assert.AreEqual(3, storage.CodeFiles, "the documentation and the test are files of the code");
        Assert.AreEqual(1, storage.ResourceFiles, "and not resources");
    }

    private static async Task TheDocumentationAndTheTestsAreFilesLikeAnyOtherAsync(LambdaFixture fixture)
    {
        var lambda = await fixture.CreateLambdaAsync();

        // what a folder of the code may hold: a hidden page, a page as base64,
        // and a test without an extension - nothing infers a type from one
        await SaveAsync(fixture, lambda.PrivateKey, new VersionRequest(
        [
            new(LambdaSource.EntryName, Snippet),
            new("docs/.notes.md", "# Notes"),
            new(LambdaSource.ProductDoc, Convert.ToBase64String("# Product"u8.ToArray()), "base64"),
            new("tests/Makefile", "test:\n\tnode smoke.mjs")
        ]));

        foreach (var name in (string[])[".lambda/notes.md", ".lambda/docs/product.md", ".Lambda/tests/README.md"])
        {
            using var refused = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/versions",
                                                        new VersionRequest([new(LambdaSource.EntryName, Snippet), new(name, "# Notes")]));

            Assert.AreEqual(HttpStatusCode.BadRequest, refused.StatusCode, $"'{name}': the folder a lambda kept them in once is no more");

            var said = await refused.Content.ReadAsStringAsync();

            StringAssert.Contains(said, name, "the refusal says which file");
            StringAssert.Contains(said, "docs/", "and where it goes instead");
        }
    }

    [TestMethod]
    public async Task DocumentationCountsTowardsWhatAVersionMayComeTo()
    {
        await using var fixture = await LambdaFixture.CreateAsync(o => o.WithSizes(build: 1024, productionBuild: 1024));

        var lambda = await fixture.CreateLambdaAsync();

        using var refused = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/versions",
                                                    new VersionRequest([new(LambdaSource.EntryName, Snippet), new("tests/data.json", new string('x', 2000))]));

        Assert.AreEqual(HttpStatusCode.BadRequest, refused.StatusCode, "every version carries its own copy of all of its code");
        StringAssert.Contains(await refused.Content.ReadAsStringAsync(), "The code and the resources of a version must not exceed 1 KB together");
    }

    private static async Task AVersionCanBeReadForItsDocumentationAloneAsync(LambdaFixture fixture)
    {
        var lambda = await fixture.CreateLambdaAsync();

        var version = await SaveAsync(fixture, lambda.PrivateKey, Documented(Snippet, new LambdaFile("resources/web/big.gif", Convert.ToBase64String(new byte[4096]), "base64")));

        foreach (var folder in (string[])["docs/", "docs%2F"])
        {
            using var answer = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}/versions/{version}?folder={folder}");

            var files = (await answer.GetContentAsync<VersionContentResponse>()).Files.Select(f => f.Name).ToList();

            CollectionAssert.AreEquivalent(new[] { LambdaSource.ProductDoc, LambdaSource.DecisionsDoc }, files,
                                           $"only what is below {folder}, without the program and its resources");
        }
    }

    private static async Task TheSummarySaysWhatTheAppIsForAsync(LambdaFixture fixture)
    {
        var lambda = await fixture.CreateLambdaAsync();

        await SaveAsync(fixture, lambda.PrivateKey, new VersionRequest([new(LambdaSource.EntryName, Snippet), new(LambdaSource.ProductDoc, Product)]));

        using var summary = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}/summary");

        var documentation = (await summary.GetContentAsync<LambdaSummaryResponse>()).Documentation;

        Assert.AreEqual("A guest book people can sign with a name and a message, newest entries first - see the page.", documentation.About,
                        "the paragraph the page begins with, without its markup, its heading or its comment");

        Assert.IsTrue(documentation.Product);
        Assert.IsFalse(documentation.Decisions, "what is not written is said to be missing");
        Assert.IsFalse(documentation.Tests);
    }

    #endregion

    #region Features and archives

    private static async Task AFeatureCarriesItsDocumentationIntoTheVersionItBecomesAsync(LambdaFixture fixture)
    {
        var lambda = await fixture.CreateLambdaAsync();

        await SaveAsync(fixture, lambda.PrivateKey, Documented(Snippet));

        using var created = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/features", new CreateFeatureRequest("A year of entries"));

        var feature = await created.GetContentAsync<FeatureResponse>();

        using var copied = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}/features/{feature.Key}?folder=docs/");

        var copy = await copied.GetContentAsync<FeatureContentResponse>();

        CollectionAssert.AreEquivalent(new[] { LambdaSource.ProductDoc, LambdaSource.DecisionsDoc }, copy.Files.Select(f => f.Name).ToList(),
                                       "a feature starts with the documentation of its version");

        using var changed = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/features/{feature.Key}/changes",
            new VersionChangeRequest([new(LambdaSource.DecisionsDoc, "# Decisions\n\nEntries are kept for a year.\n")], null,
                                     [new FileEdit(LambdaSource.EntryName, "hello", "hello for a year")]));

        Assert.AreEqual(HttpStatusCode.OK, changed.StatusCode, await changed.Content.ReadAsStringAsync());

        using var merged = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/features/{feature.Key}/merge", new MergeFeatureRequest());

        var version = (await merged.GetContentAsync<FeatureMergeResponse>()).Version!.Version;

        var read = await ReadAsync(fixture, lambda.PrivateKey, version);

        StringAssert.Contains(File(read, LambdaSource.DecisionsDoc), "kept for a year", "the change and what is written about it are merged together");
        Assert.AreEqual(Product, File(read, LambdaSource.ProductDoc));
    }

    private static async Task TheZipOfAVersionHoldsItsDocumentationAndTestsAsync(LambdaFixture fixture)
    {
        var lambda = await fixture.CreateLambdaAsync();

        // zipped as a folder, with what an operating system and a repository leave behind
        var archive = Zip(("project/lambda.cs", Snippet),
                          ("project/docs/product.md", Product),
                          ("project/tests/smoke.mjs", "console.log('ok');"),
                          ("project/tests/.DS_Store", "x"),
                          ("project/.git/HEAD", "ref: refs/heads/main"),
                          (".DS_Store", "x"));

        using var request = fixture.Host.GetRequest($"/api/v1/lambdas/{lambda.PrivateKey}/versions/zip", HttpMethod.Post);

        request.Content = new ByteArrayContent(archive);
        request.Content.Headers.ContentType = new("application/zip");

        using var uploaded = await fixture.Host.GetResponseAsync(request);

        Assert.AreEqual(HttpStatusCode.Created, uploaded.StatusCode, await uploaded.Content.ReadAsStringAsync());

        var version = (await uploaded.GetContentAsync<SavedVersionResponse>()).Version;

        var read = await ReadAsync(fixture, lambda.PrivateKey, version);

        CollectionAssert.AreEqual(new[] { LambdaSource.EntryName, LambdaSource.ProductDoc, "tests/smoke.mjs" }, read.Files.Select(f => f.Name).ToArray(),
                                  "the documentation and the tests are kept, the program first - and not what an operating system or a repository left");

        using var downloaded = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}/versions/{version}/zip");

        using var zip = new ZipArchive(new MemoryStream(await downloaded.Content.ReadAsByteArrayAsync()));

        Assert.IsNotNull(zip.GetEntry(LambdaSource.ProductDoc), "and it comes back in the zip, to be changed and uploaded again");
    }

    #endregion

    #region Secrets

    private static async Task ASecretTheDocumentationMentionsIsNotOneTheCodeReadsAsync(LambdaFixture fixture)
    {
        var lambda = await fixture.CreateLambdaAsync();

        await SaveAsync(fixture, lambda.PrivateKey, new VersionRequest(
        [
            new(LambdaSource.EntryName, Snippet),
            new(LambdaSource.DecisionsDoc, "It could read `Secret.Read(\"WEATHER_KEY\")` one day."),
            new("tests/check.mjs", "const key = 'Secret.Read(\"TEST_KEY\")';"),
        ]));

        using var listed = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}/secrets");

        var secrets = await listed.GetContentAsync<SecretListingResponse>();

        Assert.IsEmpty(secrets.Missing, "only the program is asked what it reads");
    }

    #endregion

    #region Agents

    private static async Task AnAgentIsHandedTheDocumentationBeforeTheFilesAsync(LambdaFixture fixture)
    {
        var lambda = await fixture.CreateLambdaAsync();

        await SaveAsync(fixture, lambda.PrivateKey, Documented(Snippet));

        var read = Structured(await CallToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = lambda.PrivateKey }));

        var pages = (JsonArray)read["documentation"]!["pages"]!;

        Assert.AreEqual(LambdaSource.ProductDoc, pages[0]!["name"]!.GetValue<string>(), "what the app is for comes first");
        Assert.AreEqual(Product, pages[0]!["content"]!.GetValue<string>());
        Assert.AreEqual(LambdaSource.DecisionsDoc, pages[1]!["name"]!.GetValue<string>());

        Assert.AreEqual(Testing, read["tests"]!["pages"]![0]!["content"]!.GetValue<string>(), "then how it is tested");
        Assert.AreEqual("tests/smoke.mjs", read["tests"]!["files"]![0]!["name"]!.GetValue<string>(), "with its scripts by name");

        var files = ((JsonArray)read["files"]!).Select(f => f!["name"]!.GetValue<string>()).ToList();

        CollectionAssert.AreEqual(new[] { LambdaSource.EntryName }, files, "the files are the program, the documentation and the tests are not repeated among them");

        Assert.IsNull(read["documentationNote"], "nothing is missing, so nothing is said about it");

        var script = Structured(await CallToolAsync(fixture, "read_lambda", new JsonObject
        {
            ["privateKey"] = lambda.PrivateKey,
            ["file"] = "tests/smoke.mjs"
        }));

        Assert.AreEqual("console.log('ok');", script["files"]![0]!["code"]!.GetValue<string>(), "a test is read like any file");
    }

    private static async Task AnAgentIsToldWhatIsNotWrittenYetAsync(LambdaFixture fixture)
    {
        var lambda = await fixture.CreateLambdaAsync();

        var bare = Structured(await CallToolAsync(fixture, "write_code", new JsonObject
        {
            ["privateKey"] = lambda.PrivateKey,
            ["files"] = new JsonArray(new JsonObject { ["name"] = LambdaSource.EntryName, ["code"] = Snippet })
        }));

        StringAssert.Contains(bare["documentation"]!.GetValue<string>(), LambdaSource.ProductDoc, "a save without any says what to write");

        var read = Structured(await CallToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = lambda.PrivateKey }));

        StringAssert.Contains(read["documentationNote"]!.GetValue<string>(), LambdaSource.TestingDoc, "and so does reading it");

        var partly = Structured(await CallToolAsync(fixture, "change_code", new JsonObject
        {
            ["privateKey"] = lambda.PrivateKey,
            ["files"] = new JsonArray(new JsonObject { ["name"] = LambdaSource.ProductDoc, ["code"] = Product })
        }));

        var said = partly["documentation"]!.GetValue<string>();

        Assert.DoesNotContain(LambdaSource.ProductDoc, said, "what is there is not asked for again");
        StringAssert.Contains(said, LambdaSource.DecisionsDoc, "what is still missing is");

        var complete = Structured(await CallToolAsync(fixture, "change_code", new JsonObject
        {
            ["privateKey"] = lambda.PrivateKey,
            ["files"] = new JsonArray(new JsonObject { ["name"] = LambdaSource.DecisionsDoc, ["code"] = Decisions },
                                      new JsonObject { ["name"] = LambdaSource.TestingDoc, ["code"] = Testing })
        }));

        Assert.IsNull(complete["documentation"], "and once everything is written, nothing is said");
    }

    private static async Task AnAgentIsToldToWriteAndKeepTheDocumentationAsync(LambdaFixture fixture)
    {
        var instructions = (await CallAsync(fixture, "initialize", new JsonObject()))["result"]!["instructions"]!.GetValue<string>();

        foreach (var page in (string[])["docs/product.md", "docs/decisions.md", "tests/README.md"])
        {
            StringAssert.Contains(instructions, page, "the instructions name every page");
        }

        StringAssert.Contains(instructions, "update", "and say to keep them up to date");
        StringAssert.Contains(instructions, "in proportion", "without a test suite for a small lambda");

        var guide = Guide.Section(await Guide.ReadAsync(fixture), "documentationAndTests");

        // what goes into each page, how much, when it is written and what it is for
        foreach (var said in (string[])["docs/product.md", "docs/decisions.md", "tests/README.md", "In proportion", "When:", "Use:"])
        {
            StringAssert.Contains(guide, said, $"the guide says {said}");
        }

        var tools = (JsonArray)(await CallAsync(fixture, "tools/list", new JsonObject()))["result"]!["tools"]!;

        string Describe(string name) => tools.Single(t => t!["name"]!.GetValue<string>() == name)!["description"]!.GetValue<string>();

        StringAssert.Contains(Describe("write_code"), "docs/product.md", "where a tool is picked");
        StringAssert.Contains(Describe("change_code"), "docs/ and tests/");
        StringAssert.Contains(Describe("merge_feature"), "docs/ and tests/");
    }

    private static async Task ADocumentNamingTheLiveAddressIsNotALinkThatLeaksAsync(LambdaFixture fixture)
    {
        var lambda = await fixture.CreateLambdaAsync("guests");

        await SaveAsync(fixture, lambda.PrivateKey, new VersionRequest(
        [
            new(LambdaSource.EntryName, Snippet),
            new(LambdaSource.ProductDoc, "# Guests\n\nIt answers at /lambda/guests/ on the platform.\n"),
        ]));

        var feature = Structured(await CallToolAsync(fixture, "create_feature", new JsonObject { ["privateKey"] = lambda.PrivateKey, ["name"] = "Nothing" }));

        var deployed = Structured(await CallToolAsync(fixture, "deploy", new JsonObject
        {
            ["privateKey"] = lambda.PrivateKey,
            ["feature"] = feature["feature"]!["feature"]!.GetValue<string>()
        }));

        Assert.IsTrue(deployed["ok"]!.GetValue<bool>());
        Assert.IsNull(deployed["warning"], "saying where the lambda is is not linking there from a page");
    }

    #endregion

    #region Plumbing

    private static VersionRequest Documented(string snippet, params LambdaFile[] more)
        => new(
        [
            new(LambdaSource.EntryName, snippet),
            .. more,
            new(LambdaSource.ProductDoc, Product),
            new(LambdaSource.DecisionsDoc, Decisions),
            new(LambdaSource.TestingDoc, Testing),
            new("tests/smoke.mjs", "console.log('ok');"),
        ]);

    private static async Task<int> SaveAsync(LambdaFixture fixture, string privateKey, VersionRequest version)
    {
        using var saved = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{privateKey}/versions", version);

        Assert.AreEqual(HttpStatusCode.Created, saved.StatusCode, await saved.Content.ReadAsStringAsync());

        return (await saved.GetContentAsync<SavedVersionResponse>()).Version;
    }

    private static async Task<int> ChangeAsync(LambdaFixture fixture, string privateKey, VersionChangeRequest change)
    {
        using var saved = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{privateKey}/versions/changes", change);

        Assert.AreEqual(HttpStatusCode.Created, saved.StatusCode, await saved.Content.ReadAsStringAsync());

        return (await saved.GetContentAsync<SavedVersionResponse>()).Version;
    }

    private static async Task<VersionContentResponse> ReadAsync(LambdaFixture fixture, string privateKey, int version)
    {
        using var read = await fixture.GetAsync($"/api/v1/lambdas/{privateKey}/versions/{version}");

        return await read.GetContentAsync<VersionContentResponse>();
    }

    private static string? File(VersionContentResponse content, string name) => content.Files.FirstOrDefault(f => f.Name == name)?.Code;

    private static byte[] Zip(params (string Name, string Content)[] entries)
    {
        using var buffer = new MemoryStream();

        using (var zip = new ZipArchive(buffer, ZipArchiveMode.Create, true))
        {
            foreach (var (name, content) in entries)
            {
                using var stream = zip.CreateEntry(name).Open();

                stream.Write(Encoding.UTF8.GetBytes(content));
            }
        }

        return buffer.ToArray();
    }

    private static JsonObject Structured(JsonObject answer) => (JsonObject)answer["result"]!["structuredContent"]!;

    private static Task<JsonObject> CallToolAsync(LambdaFixture fixture, string tool, JsonObject arguments)
        => CallAsync(fixture, "tools/call", new JsonObject { ["name"] = tool, ["arguments"] = arguments });

    private static async Task<JsonObject> CallAsync(LambdaFixture fixture, string method, JsonObject parameters)
    {
        using var request = fixture.Host.GetRequest("/mcp", HttpMethod.Post);

        request.Headers.Add("Accept", "application/json, text/event-stream");

        request.Content = new StringContent(new JsonObject
        {
            ["jsonrpc"] = "2.0",
            ["id"] = 1,
            ["method"] = method,
            ["params"] = parameters
        }.ToJsonString(), Encoding.UTF8, "application/json");

        using var response = await fixture.Host.GetResponseAsync(request);

        return (JsonObject)JsonNode.Parse(await response.Content.ReadAsStringAsync())!;
    }

    #endregion

}
