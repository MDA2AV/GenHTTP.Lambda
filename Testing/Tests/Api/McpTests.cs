using System.Net;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;

using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Services.Deployment.Model;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

namespace GenHTTP.Lambda.Tests.Api;

/// <summary>
/// The endpoint an agent builds things through.
/// </summary>
[TestClass]
public sealed class McpTests
{

    #region Connecting and the guide

    [TestMethod]
    public async Task AnAgentIsToldWhatItNeedsOnConnectingAndByEveryTool()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var answer = await CallAsync(fixture, "initialize", new JsonObject
        {
            ["protocolVersion"] = "2025-06-18",
            ["capabilities"] = new JsonObject(),
            ["clientInfo"] = new JsonObject { ["name"] = "a test", ["version"] = "1" }
        });

        var result = answer["result"]!;

        Assert.AreEqual("2025-06-18", result["protocolVersion"]!.GetValue<string>(), "a version it speaks is answered with the same version");
        Assert.IsNotNull(result["capabilities"]!["tools"], "it has tools, so it has to say so");
        Assert.IsNotNull(result["serverInfo"]!["name"]);

        // said on connecting, before anything is built or the guide is read
        var instructions = result["instructions"]!.GetValue<string>();

        foreach (var (said, why) in new[]
                 {
                     ("create_lambda", "how to get from nothing to something online"),
                     ("relative paths", "links are relative"),
                     ("create_feature", "a lambda that exists is changed in a feature"),
                     ("merge_feature", "and merged"),
                     ("never in resources", "records and uploads go elsewhere"),
                     ("meant to be found", "a public page is made findable"),
                     ("beingFound", "and where the guide says how"),
                     ("Never poll", "changes are pushed"),
                     ("liveUpdates", "and where the guide says how"),
                     ("await Database.GetConnectionAsync()", "records go in the database"),
                     ("Evolve", "its schema by migrations"),
                     ("Entity Framework Core", "records are read and written through it"),
                     ("ToListAsync, SaveChangesAsync", "and awaited")
                 })
        {
            Assert.Contains(said, instructions, why);
        }

        Assert.AreEqual(-32601, (await CallAsync(fixture, "does/not/exist", new JsonObject()))["error"]!["code"]!.GetValue<int>(), "an unknown method is a protocol error");

        // every tool says what it takes and what it does to the platform
        var tools = (JsonArray)(await CallAsync(fixture, "tools/list", new JsonObject()))["result"]!["tools"]!;

        var named = tools.Select(t => t!["name"]!.GetValue<string>()).ToList();

        foreach (var wanted in (string[])["create_lambda", "update_lambda", "write_code", "change_code", "create_feature", "update_feature", "merge_feature",
                                          "delete_feature", "check_code", "deploy", "read_lambda", "read_logs", "upload_file", "list_files",
                                          "delete_file", "platform_guide"])
        {
            Assert.Contains(wanted, named);
        }

        foreach (var tool in tools)
        {
            Assert.IsNotEmpty(tool!["description"]!.GetValue<string>(), "a tool nobody can read is a tool nobody calls");
            Assert.AreEqual("object", tool["inputSchema"]!["type"]!.GetValue<string>());
            Assert.IsNotEmpty(tool["title"]!.GetValue<string>());
            Assert.IsNotNull(tool["annotations"]?["readOnlyHint"], "without hints a client has to assume the worst of every tool");
        }

        var reading = tools.Where(t => t!["annotations"]!["readOnlyHint"]!.GetValue<bool>())
                           .Select(t => t!["name"]!.GetValue<string>())
                           .Order()
                           .ToList();

        CollectionAssert.AreEqual(new[] { "check_code", "list_demos", "list_files", "list_secrets", "platform_guide", "read_attachment", "read_database", "read_lambda", "read_logs" },
                                  reading, "these look and change nothing, so a client may call them without asking");

        JsonNode Tool(string name) => tools.Single(t => t!["name"]!.GetValue<string>() == name)!;

        string Describe(string name) => Tool(name)["description"]!.GetValue<string>();

        Assert.IsTrue(Tool("delete_file")["annotations"]!["destructiveHint"]!.GetValue<bool>());

        var views = Tool("update_lambda")["inputSchema"]!["properties"]!["view"]!["enum"]!.AsArray().Select(v => v!.GetValue<string>()).Order().ToList();

        CollectionAssert.AreEqual(new[] { "Full", "Simple" }, views, "the tool names the views there are");

        // said again where an agent picks the tool
        Assert.Contains("database", Describe("write_code"));
        Assert.Contains("'database'", Describe("enable_data"));
        Assert.Contains("Read only", Describe("read_database"), "and nothing but the lambda writes to it");
        Assert.Contains("upload_file", Describe("write_code"));
        Assert.Contains("model", Describe("upload_file"));
        Assert.Contains("front end", Describe("write_code"));
        Assert.Contains("Not for the front end", Describe("upload_file"));
        Assert.Contains("every version", Describe("list_files") + Describe("upload_file"));

        var open = Tool("open_source");

        Assert.Contains("never its data", open["description"]!.GetValue<string>());
        Assert.IsFalse(open["annotations"]!["readOnlyHint"]!.GetValue<bool>());

        var license = open["inputSchema"]!["properties"]!["license"]!["description"]!.GetValue<string>();

        foreach (var offered in GenHTTP.Lambda.Services.Source.SourceLicenses.All)
        {
            Assert.Contains(offered.Id, license, "the tool names every license there is to choose from");
        }
    }

    [TestMethod]
    public async Task TheGuideSaysWhatAnAgentNeedsInOneToolResult()
    {
        await using var fixture = await LambdaFixture.CreateAsync(o => o with { Terms = "Do no harm to the server or to others." });

        var answer = await Guide.AnswerAsync(fixture);

        var guide = Guide.Text(answer);

        // at 65 KB, agents' clients wrote it to a file to be read apart - and
        // as an object it went over the wire twice, as text and structured
        Assert.IsLessThan(28_000, Encoding.UTF8.GetByteCount(guide), "small enough for a tool result an agent reads in full");
        Assert.IsNull(answer["result"]!["structuredContent"], "sent once, as text");

        Assert.StartsWith("# Platform guide", guide, "a document read from beginning to end");

        // every section the tools, the instructions and the briefs point to
        foreach (var section in (string[])["lifecycle", "git", "restApi", "code", "builtWithATool", "resources", "paths", "compiling", "requests",
                                           "database", "workspace", "secrets", "connectivity", "liveUpdates", "toolsForAgents", "describingAnApi",
                                           "documentationAndTests", "beingFound", "backlink", "limits", "analytics", "showcase", "openSource", "terms"])
        {
            Assert.IsNotEmpty(Guide.Section(guide, section).Trim(), $"the guide has a section {section}");
        }

        Assert.Contains("Do no harm", Guide.Section(guide, "terms"), "and the installation's terms");

        // how versions, features and data live - said before anything else about
        // files, because it decides where every one of them goes and how a change is made
        Assert.IsLessThan(guide.IndexOf("\n## resources\n", StringComparison.Ordinal), guide.IndexOf("\n## lifecycle\n", StringComparison.Ordinal),
                          "the lifecycle comes before the details");

        var lifecycle = Guide.Section(guide, "lifecycle");

        foreach (var (said, why) in new[]
                 {
                     ("Never changes once saved", "a version"), ("keeps serving the version online", "a lambda in use is changed in a feature"),
                     ("merge_feature", "and merged"), ("a copy of its files and of the lambda's data", "a feature"),
                     ("update_feature", "and how to get a feature that fell behind merged"), ("Nothing merges or rebases for you", "the agent does"),
                     ("shared by every version", "data"), ("untouched by saves, deploys, rollbacks and merges", "data"),
                     ("enable_data switches on what you build needs", "an agent switches on what it builds needs"),
                     ("only the owner does it", "and never switches anything off, which deletes it"),
                     ("the whole front end", "resources"), ("accounts", "records"), ("users upload", "the workspace"),
                     ("No feature needed", "the flow without features stays"), ("create_feature", "and with one"),
                     ("its branch, or its name where no other feature has it", "a feature is named to the tools by its key, its branch or a name of its own"),
                     ("the front end in resources/web/ served by Resources.App(\"web\")", "the front end is part of the program, and shipped with it"),
                     ("never the front end in the workspace", "the front end"),
                     ("Records - entries, accounts, sessions, orders, votes, scores - in the database", "records"),
                     ("large inputs that are not program - a model, a dataset, media - in the workspace", "large data")
                 })
        {
            Assert.Contains(said, lifecycle, why);
        }

        // the things that catch people out
        Assert.Contains("Workspace", guide);
        Assert.Contains("anonymous", guide, "returning an anonymous type from a route is the first thing anybody hits");
        Assert.Contains("Inline.Create", guide);

        // any handler GenHTTP offers, which its documentation describes - not
        // a few the guide happens to name
        Assert.Contains("any IHandler or IHandlerBuilder", guide);
        Assert.Contains("https://genhttp.org/documentation/content/", guide);

        var compiling = Guide.Section(guide, "compiling");

        Assert.Contains("Webservices", compiling, "and it names the modules that are here");
        Assert.Contains("No source generators run", compiling, "which a local build of a clone does run");
        Assert.Contains("plain forms are for older code", compiling);

        // an agent shipping a front end has to be told it can put it in a
        // folder, or it will flatten everything into the root and wonder why
        var resources = Guide.Section(guide, "resources");

        Assert.Contains("Resources.App(\"web\") serves resources/web/", resources, "the guide has to say a folder can be served by naming it");
        Assert.Contains("belongs in the workspace", resources, "and the resources say where their large files belong");

        // an agent has no Data panel, so the guide has to name the tool that puts a file there
        Assert.Contains("upload_file", Guide.Section(guide, "workspace"), "the guide has to name the tool that puts a file in the workspace");

        // what an agent building a lambda had to find out with a lambda of
        // its own that logged what it was sent (issue 140)
        var requests = Guide.Section(guide, "requests");

        Assert.Contains("a record or a Stream parameter alike", requests, "a body taken releases the headers before the method runs");
        Assert.Contains("X-Forwarded-For", requests, "and what the sender writes is not where a request came from");
        Assert.Contains("\"title\":\"NotFound\"", requests, "and how an error is answered");

        // the preview of a feature answers below /features/ on the platform,
        // where a path starting with / or the full address leaves it
        var paths = Guide.Section(guide, "paths");

        Assert.Contains("Link relatively", paths);
        Assert.Contains("/features/", paths);
        Assert.Contains("http://{publicKey}.localhost:8080/", paths, "and where the lambda itself answers");
        Assert.Contains("(see beingFound)", paths, "the rule about relative paths names its exception");

        var found = Guide.Section(guide, "beingFound");

        foreach (var said in new[] { "<title>", "<meta name=\"description\"", "rel=\"icon\"", "og:image", "In proportion" })
        {
            Assert.Contains(said, found);
        }

        Assert.Contains("domainUrl", found, "a social network does not resolve a relative picture");
        Assert.Contains("rel=\"canonical\"", found, "a lambda on a domain is listed under the domain");

        var live = Guide.Section(guide, "liveUpdates");

        Assert.Contains("Never poll", live);
        Assert.Contains("server-sent events", live);
        Assert.Contains("demo-live", live, "a page that only listens is shown server-sent events");
        Assert.Contains("demo-game", live, "and one that talks back a websocket");

        var database = Guide.Section(guide, "database");

        Assert.Contains("new Evolve(connection", database);
        Assert.Contains("await Database.GetConnectionAsync()", database);
        Assert.Contains("options.UseDatabase(connection)", database, "the code names no database, so it runs on whichever keeps it");
        Assert.DoesNotContain("UseSqlite", database);
        Assert.DoesNotContain("SqliteConnection", database);
        Assert.Contains("Awaited: ToListAsync, FindAsync, SaveChangesAsync", database, "named, as what to call");
        Assert.Contains("EnsureCreated", database, "the schema is Evolve's");

        // what each tier allows, and who decides it
        var limits = Guide.Section(guide, "limits");

        Assert.Contains("the operator assigns it", limits, "which tier a lambda is in, and who decides it");
        Assert.Contains("a new lambda starts in the sandbox", limits);

        string Tier(string name) => limits.Split('\n').Single(l => l.StartsWith($"- {name}", StringComparison.Ordinal));

        var sandbox = Tier("The sandbox");
        var production = Tier("Production");

        Assert.Contains("A version: 32 MB - its code and its resources together", sandbox);
        Assert.Contains("Its data: 512 MB - its database and its workspace together", sandbox);
        Assert.Contains("Taken offline after 30 days without visits or edits", sandbox);

        Assert.Contains("A version: 128 MB", production);
        Assert.Contains("Its data: 4 GB", production);
        Assert.Contains("A domain of its own", production);

        Assert.DoesNotContain("characters", limits, "nothing counts the files of the code, nor the characters of the C#");

        // and what a published source holds and never does
        var source = Guide.Section(guide, "openSource");

        Assert.Contains("Only when the user asks", source);
        Assert.Contains("Never published: the data (the database", source);
        Assert.Contains("Starting from one", source, "how an agent makes a lambda of a download");
        Assert.Contains("becomes lambda.cs", source);
    }

    [TestMethod]
    public async Task AnAgentIsToldWhatTheInstallationCallsItselfAndItsTiers()
    {
        await using var fixture = await LambdaFixture.CreateAsync(o => o with
        {
            PublicUrl = "https://genhttp.dev",
            Sandbox = o.Sandbox with { Label = "Free" },
            Production = o.Production with { Label = "Premium" }
        });

        var instructions = (await CallAsync(fixture, "initialize", new JsonObject()))["result"]!["instructions"]!.GetValue<string>();

        Assert.Contains("\"Made with\" line naming this platform", instructions, "asked on connecting, before anything is built - in words that hold whatever the installation is called");
        Assert.Contains("does not want it", instructions, "as a request the user may turn down");

        var guide = await Guide.ReadAsync(fixture);

        var backlink = Guide.Section(guide, "backlink");

        Assert.Contains("<a href=\"https://genhttp.dev/\" rel=\"nofollow\">Made with GenHTTP Lambda</a>", backlink,
                        "to the address the site is meant to be found at, not the one the agent called");
        Assert.Contains("With a domain of its own the line is plain text", backlink, "a lambda on a domain of its own names the platform without linking to it");
        Assert.Contains("A line that links without rel=\"nofollow\" is given it", backlink, "and a link written before the lambdas had hosts of their own is given it");
        Assert.Contains("not a rule", backlink);
        Assert.Contains("decisions.md", backlink, "a link the user took out stays out");

        var limits = Guide.Section(guide, "limits");

        Assert.Contains("the sandbox ('Free' here)", limits);
        Assert.Contains("Production ('Premium' here)", limits);

        var lambda = await fixture.CreateLambdaAsync();

        var read = Structured(await CallToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = lambda.PrivateKey }));

        Assert.AreEqual("Sandbox", read["tier"]!.GetValue<string>(), "named by its purpose");
        Assert.AreEqual("Free", read["tierLabel"]!.GetValue<string>(), "and told what it is called here");
        Assert.AreEqual("Premium", read["limits"]!["above"]!["label"]!.GetValue<string>());
    }

    #endregion

    #region Writing code

    [TestMethod]
    public async Task AnAgentGetsFromNothingToSomethingOnlineAndChangesItPieceByPiece()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var refusedTerms = await CallToolAsync(fixture, "create_lambda", new JsonObject());

        Assert.IsTrue(refusedTerms["result"]!["isError"]!.GetValue<bool>(), "nothing is created without the terms being accepted");
        Assert.AreEqual(0, (await fixture.Catalog.CountAsync()).Lambdas, "and no lambda was made anyway");

        var made = Structured(await CallToolAsync(fixture, "create_lambda", new JsonObject { ["acceptTerms"] = true, ["publicKey"] = "agent-built" }));

        Assert.IsTrue(made["ok"]!.GetValue<bool>());

        var privateKey = made["privateKey"]!.GetValue<string>();

        // checked, written and put online - in two files, to prove that reaches the compiler as two
        var files = new JsonArray(
            new JsonObject { ["name"] = "lambda.cs", ["code"] = "return Inline.Create().Get(() => Greeter.Greet());" },
            new JsonObject { ["name"] = "Greeter.cs", ["code"] = "static class Greeter { public static Greeting Greet() => new Greeting(\"built by an agent\"); }\n\npublic record Greeting(string Text);" });

        var checked_ = Structured(await CallToolAsync(fixture, "check_code", new JsonObject { ["privateKey"] = privateKey, ["files"] = files.DeepClone() }));

        Assert.IsTrue(checked_["compiles"]!.GetValue<bool>(), checked_.ToJsonString());

        var written = Structured(await CallToolAsync(fixture, "write_code", new JsonObject { ["privateKey"] = privateKey, ["files"] = files.DeepClone() }));

        var deployed = Structured(await CallToolAsync(fixture, "deploy", new JsonObject { ["privateKey"] = privateKey, ["version"] = written["version"]!.GetValue<int>() }));

        Assert.IsTrue(deployed["ok"]!.GetValue<bool>(), deployed.ToJsonString());

        // and the thing it built actually answers, at a link that can be followed as it is
        var address = new Uri(deployed["publicUrl"]!.GetValue<string>());

        Assert.IsTrue(address.IsAbsoluteUri);

        using (var served = await fixture.GetAsync(address.ToString()))
        {
            Assert.AreEqual(HttpStatusCode.OK, served.StatusCode);
            Assert.Contains("built by an agent", await served.Content.ReadAsStringAsync());
        }

        // code that does not compile comes back with the file and the line
        var broken = Structured(await CallToolAsync(fixture, "check_code", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["files"] = new JsonArray(
                new JsonObject { ["name"] = "lambda.cs", ["code"] = "return Inline.Create().Get(() => Broken.Thing());" },
                new JsonObject { ["name"] = "Broken.cs", ["code"] = "static class Broken\n{\n    public static string Thing() => nope;\n}" })
        }));

        Assert.IsFalse(broken["compiles"]!.GetValue<bool>());

        var complaint = ((JsonArray)broken["diagnostics"]!).First(d => d!["file"]!.GetValue<string>() == "Broken.cs");

        Assert.AreEqual(3, complaint!["line"]!.GetValue<int>(), "an agent fixing this needs to be told which file and which line");

        // a change sends only what changes, and can go online at once
        var rewritten = Structured(await CallToolAsync(fixture, "write_code", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["deploy"] = true,
            ["files"] = new JsonArray(
                new JsonObject { ["name"] = "lambda.cs", ["code"] = "return Content.From(Resource.FromString(Greeter.Text));" },
                new JsonObject { ["name"] = "Greeter.cs", ["code"] = "static class Greeter { public const string Text = \"first\"; }" },
                new JsonObject { ["name"] = "notes.txt", ["code"] = "to be removed" })
        }));

        Assert.IsTrue(rewritten["ok"]!.GetValue<bool>(), rewritten.ToJsonString());
        Assert.IsNotNull(rewritten["publicUrl"], "deploy: true answers the way deploy does");

        var changed = Structured(await CallToolAsync(fixture, "change_code", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["deploy"] = true,
            ["remove"] = new JsonArray("notes.txt"),
            ["edits"] = new JsonArray(new JsonObject { ["file"] = "Greeter.cs", ["find"] = "\"first\"", ["replace"] = "\"second\"" })
        }));

        Assert.IsTrue(changed["ok"]!.GetValue<bool>(), changed.ToJsonString());

        Assert.AreEqual("second", await ServedAsync(fixture));

        var read = Structured(await CallToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = privateKey }));

        CollectionAssert.AreEqual(new[] { "lambda.cs", "Greeter.cs" }, ((JsonArray)read["files"]!).Select(f => f!["name"]!.GetValue<string>()).ToList(),
                                  "the file not named stays, the removed one is gone");

        // a change can be compiled without going online: saved either way, and said what is wrong without the files being sent again
        var online = changed["version"]!.GetValue<int>();

        var unfinished = Structured(await CallToolAsync(fixture, "change_code", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["check"] = true,
            ["edits"] = new JsonArray(new JsonObject { ["file"] = "lambda.cs", ["find"] = "Greeter.Text", ["replace"] = "Greeter.Text +" })
        }));

        Assert.IsTrue(unfinished["ok"]!.GetValue<bool>(), "the version is saved either way");
        Assert.AreEqual(online + 1, unfinished["version"]!.GetValue<int>());
        Assert.IsFalse(unfinished["compiles"]!.GetValue<bool>());
        Assert.IsNotEmpty((JsonArray)unfinished["diagnostics"]!, "and says what is wrong without the files being sent again");

        var fixedUp = Structured(await CallToolAsync(fixture, "change_code", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["check"] = true,
            ["edits"] = new JsonArray(new JsonObject { ["file"] = "lambda.cs", ["find"] = "Greeter.Text +", ["replace"] = "Greeter.Text" })
        }));

        Assert.IsTrue(fixedUp["compiles"]!.GetValue<bool>(), fixedUp.ToJsonString());
        Assert.AreEqual("second", await ServedAsync(fixture), "checking puts nothing online");

        // a deployment that is refused names the version and what is still online
        var refused = Structured(await CallToolAsync(fixture, "change_code", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["deploy"] = true,
            ["edits"] = new JsonArray(new JsonObject { ["file"] = "lambda.cs", ["find"] = ");", ["replace"] = ")" })
        }));

        Assert.IsFalse(refused["ok"]!.GetValue<bool>());
        Assert.AreEqual(online + 3, refused["version"]!.GetValue<int>(), "the version was saved, and which one it is matters");
        Assert.AreEqual(online, refused["stillOnline"]!.GetValue<int>(), "and nothing went offline");
        Assert.IsNotEmpty((JsonArray)refused["diagnostics"]!);

        // an edit that matches twice is refused
        await CallToolAsync(fixture, "change_code", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["files"] = new JsonArray(new JsonObject { ["name"] = "twice.txt", ["code"] = "// a\n// a\n" })
        });

        var twice = await CallToolAsync(fixture, "change_code", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["edits"] = new JsonArray(new JsonObject { ["file"] = "twice.txt", ["find"] = "// a", ["replace"] = "// b" })
        });

        Assert.IsTrue(twice["result"]!["isError"]!.GetValue<bool>());
        Assert.Contains("more than once", Problem(twice));

        // an agent says why, and it is kept for the next agent to read
        var explained = Structured(await CallToolAsync(fixture, "write_code", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["specification"] = "a page that says hello",
            ["change"] = "Answers every request with hello",
            ["files"] = new JsonArray(new JsonObject { ["name"] = "lambda.cs", ["code"] = "return Inline.Create().Get(() => \"hello\");" })
        }));

        Assert.IsTrue(explained["ok"]!.GetValue<bool>(), explained.ToJsonString());

        var versions = await fixture.Versions.GetVersionsAsync(privateKey);

        Assert.AreEqual("a page that says hello", versions[0].Specification);
        Assert.AreEqual("Answers every request with hello", versions[0].Change);
        Assert.AreEqual("agent", versions[0].Origin, "what came through MCP says so");

        read = Structured(await CallToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = privateKey }));

        Assert.AreEqual("Answers every request with hello", read["change"]!.GetValue<string>());
        Assert.AreEqual("Answers every request with hello", read["history"]![0]!["change"]!.GetValue<string>());

        Structured(await CallToolAsync(fixture, "deploy", new JsonObject { ["privateKey"] = privateKey }));

        Assert.AreEqual("agent", (await fixture.Versions.GetActivationsAsync(privateKey))[0].Origin);

        // and a change keeps its note too
        var noted = Structured(await CallToolAsync(fixture, "change_code", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["change"] = "Adds a readme",
            ["files"] = new JsonArray(new JsonObject { ["name"] = "readme.txt", ["code"] = "hello" })
        }));

        Assert.IsTrue(noted["ok"]!.GetValue<bool>(), noted.ToJsonString());

        versions = await fixture.Versions.GetVersionsAsync(privateKey);

        Assert.AreEqual("Adds a readme", versions[0].Change);
        Assert.AreEqual("agent", versions[0].Origin);

        // a tool that fails must not fail the call: the model has to be able to read what went wrong and try again
        var failed = await CallToolAsync(fixture, "deploy", new JsonObject { ["privateKey"] = "not-a-key" });

        Assert.IsNull(failed["error"], "a tool going wrong is not the protocol going wrong");
        Assert.IsTrue(failed["result"]!["isError"]!.GetValue<bool>());
        Assert.IsNotEmpty(failed["result"]!["content"]![0]!["text"]!.GetValue<string>());
    }

    [TestMethod]
    public async Task AnAgentReadsALambdaItsLogsAndItsLimitsWithinWhatAnAnswerCarries()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var privateKey = Structured(await CallToolAsync(fixture, "create_lambda", new JsonObject { ["acceptTerms"] = true }))["privateKey"]!.GetValue<string>();

        // more than one answer carries: every file in full used to overflow
        // what a client accepts, and then the agent saw nothing at all
        var large = "public static class Lore\n{\n    public const string Text = \"" + new string('a', 40_000) + "\";\n}\n";

        await CallToolAsync(fixture, "write_code", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["files"] = new JsonArray(
                new JsonObject { ["name"] = "lambda.cs", ["code"] = "return Content.From(Resource.FromString(Lore.Text));" },
                new JsonObject { ["name"] = "Lore.cs", ["code"] = large })
        });

        var listed = Structured(await CallToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = privateKey }));

        Assert.IsTrue(listed["filesOmitted"]!.GetValue<bool>());
        Assert.IsNotNull(listed["note"]);

        var lore = ((JsonArray)listed["files"]!).Single(f => f!["name"]!.GetValue<string>() == "Lore.cs")!;

        Assert.IsNull(lore["code"], "over the budget, the answer lists files rather than carrying them");
        Assert.AreEqual(large.Length, lore["length"]!.GetValue<int>());

        var only = ((JsonArray)Structured(await CallToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = privateKey, ["file"] = "Lore.cs" }))["files"]!).Single()!;

        Assert.AreEqual("Lore.cs", only["name"]!.GetValue<string>());
        Assert.AreEqual(large, only["code"]!.GetValue<string>(), "a file asked for comes back in full, however large");

        // a file too large to send is left to the archive - well within what
        // any lambda may ship, and more than an answer should carry however it is asked for
        var lambda = await fixture.CreateLambdaAsync("observed");

        var huge = new string('a', 1024 * 1024 + 1);

        using (var saved = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/versions", new VersionRequest([
                   new LambdaFile(LambdaSource.EntryName, "return Inline.Create().Get(() => { throw new InvalidOperationException(\"it broke here\"); return \"never\"; });"),
                   new LambdaFile("large.txt", huge)
               ])))
        {
            Assert.AreEqual(HttpStatusCode.Created, saved.StatusCode, await saved.Content.ReadAsStringAsync());
        }

        var read = Structured(await CallToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = lambda.PrivateKey, ["file"] = "large.txt" }));

        var file = ((JsonArray)read["files"]!).Single()!;

        Assert.IsNull(file["code"], "a file this large is named rather than sent");
        Assert.AreEqual(huge.Length, file["length"]!.GetValue<int>());
        Assert.IsTrue(read["filesOmitted"]!.GetValue<bool>());
        Assert.Contains("/zip", read["note"]!.GetValue<string>(), "and the agent is told where to get it");

        // how its lambda is doing: the exception is what an agent needs to see
        Structured(await CallToolAsync(fixture, "deploy", new JsonObject { ["privateKey"] = lambda.PrivateKey }));

        using (await fixture.GetAsync("http://observed.localhost/")) { }

        var logs = Structured(await CallToolAsync(fixture, "read_logs", new JsonObject { ["privateKey"] = lambda.PrivateKey }));

        Assert.IsTrue(logs["ok"]!.GetValue<bool>(), logs.ToJsonString());
        Assert.AreEqual(1, logs["traffic"]!["lastHour"]!["serverErrors"]!.GetValue<int>());
        Assert.Contains("it broke here", logs["lines"]!.ToJsonString(), "the exception is what an agent needs to see");
        Assert.DoesNotContain("\"client\"", logs.ToJsonString());

        Assert.IsTrue((await CallToolAsync(fixture, "read_logs", new JsonObject { ["privateKey"] = "not-a-key" }))["result"]!["isError"]!.GetValue<bool>());

        // what its tier allows, and what the tier above does
        var sandbox = Structured(await CallToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = lambda.PrivateKey }))["limits"]!;

        Assert.AreEqual(fixture.Limits.PolicyOf(LambdaTier.Sandbox).MaxVersionBytes, sandbox["buildBytes"]!.GetValue<long>());
        Assert.AreEqual(fixture.Limits.PolicyOf(LambdaTier.Sandbox).MaxDataBytes, sandbox["dataBytes"]!.GetValue<long>());
        Assert.IsTrue(sandbox["offlineWhenUnused"]!.GetValue<bool>());
        Assert.IsFalse(sandbox["ownDomain"]!.GetValue<bool>());
        Assert.AreEqual("Production", sandbox["above"]!["tier"]!.GetValue<string>(), "and what the tier above allows");
        Assert.AreEqual(fixture.Limits.PolicyOf(LambdaTier.Production).MaxVersionBytes, sandbox["above"]!["buildBytes"]!.GetValue<long>());

        await fixture.ChangeTierAsync(lambda.PrivateKey, LambdaTier.Production);

        var production = Structured(await CallToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = lambda.PrivateKey }))["limits"]!;

        Assert.AreEqual(fixture.Limits.PolicyOf(LambdaTier.Production).MaxVersionBytes, production["buildBytes"]!.GetValue<long>());
        Assert.AreEqual(fixture.Limits.PolicyOf(LambdaTier.Production).MaxDataBytes, production["dataBytes"]!.GetValue<long>());
        Assert.IsFalse(production["offlineWhenUnused"]!.GetValue<bool>());
        Assert.IsNull(production["above"], "nothing beyond production for an app");
    }

    [TestMethod]
    public async Task AnAgentBuildsForSomebodyWhoWritesNoCodeAndPublishesTheSourceOnlyWhenAsked()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var plain = Structured(await CallToolAsync(fixture, "create_lambda", new JsonObject { ["acceptTerms"] = true, ["publicKey"] = "shared" }));

        Assert.AreEqual("Full", plain["view"]!.GetValue<string>(), "a lambda opens in the full view unless asked otherwise");

        var made = Structured(await CallToolAsync(fixture, "create_lambda", new JsonObject { ["acceptTerms"] = true, ["publicKey"] = "for-the-owner", ["view"] = "Simple" }));

        Assert.AreEqual("Simple", made["view"]!.GetValue<string>());

        var privateKey = made["privateKey"]!.GetValue<string>();

        Assert.AreEqual("Simple", Structured(await CallToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = privateKey }))["view"]!.GetValue<string>(),
                        "reading it says which view it opens in");

        var full = Structured(await CallToolAsync(fixture, "update_lambda", new JsonObject { ["privateKey"] = privateKey, ["view"] = "full" }));

        Assert.AreEqual("Full", full["view"]!.GetValue<string>());
        Assert.AreEqual("Full", (await fixture.Catalog.GetAsync(privateKey))!.View, "and it is kept");

        // a view there is not is refused, and nothing is changed or made for it
        var refused = await CallToolAsync(fixture, "update_lambda", new JsonObject { ["privateKey"] = privateKey, ["view"] = "minimal" });

        Assert.IsTrue(refused["result"]!["isError"]!.GetValue<bool>());
        Assert.Contains("view", Problem(refused), "the refusal says which argument does not fit");
        Assert.AreEqual("Full", (await fixture.Catalog.GetAsync(privateKey))!.View, "and nothing was changed");

        Assert.IsTrue((await CallToolAsync(fixture, "update_lambda", new JsonObject { ["privateKey"] = privateKey }))["result"]!["isError"]!.GetValue<bool>(),
                      "there is nothing to change without a view");

        var wrong = await CallToolAsync(fixture, "create_lambda", new JsonObject { ["acceptTerms"] = true, ["view"] = "minimal" });

        Assert.IsTrue(wrong["result"]!["isError"]!.GetValue<bool>());
        Assert.AreEqual(2, (await fixture.Catalog.CountAsync()).Lambdas, "and no lambda was made for it");

        // asked with only the key, it says how things are and changes nothing
        var shared = plain["privateKey"]!.GetValue<string>();

        var state = Structured(await CallToolAsync(fixture, "open_source", new JsonObject { ["privateKey"] = shared }));

        Assert.IsFalse(state["published"]!.GetValue<bool>());
        Assert.Contains("only if the user asked", state["note"]!.GetValue<string>());

        using (var nothing = await fixture.GetAsync("/api/v1/sources/shared"))
        {
            Assert.AreEqual(HttpStatusCode.NotFound, nothing.StatusCode);
        }

        var published = Structured(await CallToolAsync(fixture, "open_source", new JsonObject { ["privateKey"] = shared, ["license"] = "apache-2.0", ["author"] = "Jane Doe" }));

        Assert.IsTrue(published["published"]!.GetValue<bool>());
        Assert.AreEqual("Apache-2.0", published["license"]!.GetValue<string>(), "the identifier however it was capitalised");
        Assert.AreEqual("Jane Doe", published["holder"]!.GetValue<string>());
        Assert.EndsWith("/source/shared", published["url"]!.GetValue<string>());
        Assert.Contains("never write keys", published["note"]!.GetValue<string>(), StringComparison.OrdinalIgnoreCase);

        // and from then on, whoever reads the lambda is told its files are public
        var read = Structured(await CallToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = shared }));

        Assert.AreEqual("Apache-2.0", read["openSource"]!["license"]!.GetValue<string>());
        Assert.Contains("public", read["openSource"]!["note"]!.GetValue<string>());

        Assert.IsTrue((await CallToolAsync(fixture, "open_source", new JsonObject { ["privateKey"] = shared, ["license"] = "proprietary" }))["result"]!["isError"]!.GetValue<bool>());

        Assert.IsFalse(Structured(await CallToolAsync(fixture, "open_source", new JsonObject { ["privateKey"] = shared, ["remove"] = true }))["published"]!.GetValue<bool>());

        Assert.IsNull(Structured(await CallToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = shared }))["openSource"]);
    }

    #endregion

    #region Features

    [TestMethod]
    public async Task AnAgentChangesALambdaInAFeatureAndMergesItOnceItIsBasedOnTheNewest()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var privateKey = Structured(await CallToolAsync(fixture, "create_lambda", new JsonObject { ["acceptTerms"] = true, ["publicKey"] = "in-a-feature" }))["privateKey"]!.GetValue<string>();

        var deployed = Structured(await CallToolAsync(fixture, "write_code", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["deploy"] = true,
            ["change"] = "Greets",
            ["files"] = new JsonArray(new JsonObject { ["name"] = "lambda.cs", ["code"] = "return Content.From(Resource.FromString(\"live\"));" })
        }));

        Assert.Contains("create_feature", deployed["next"]!.GetValue<string>(), "an agent that just put something online is told how the next change is made");

        var created = Structured(await CallToolAsync(fixture, "create_feature", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["name"] = "Louder greeting",
            ["specification"] = "Make the greeting louder"
        }));

        Assert.IsTrue(created["ok"]!.GetValue<bool>(), created.ToJsonString());

        var feature = created["feature"]!["feature"]!.GetValue<string>();

        Assert.AreEqual(2, created["feature"]!["base"]!.GetValue<int>());
        Assert.IsTrue(created["feature"]!["mergeable"]!.GetValue<bool>());

        var previewUrl = new Uri(created["feature"]!["previewUrl"]!.GetValue<string>());

        Assert.AreEqual($"/features/{feature}/", previewUrl.AbsolutePath);

        // two attempts, both in the feature, both tried at its own address
        foreach (var attempt in (string[])["LIVE?", "LIVE!"])
        {
            var changed = Structured(await CallToolAsync(fixture, "change_code", new JsonObject
            {
                ["privateKey"] = privateKey,
                ["feature"] = feature,
                ["deploy"] = true,
                ["change"] = "Greets louder",
                ["files"] = new JsonArray(new JsonObject { ["name"] = "lambda.cs", ["code"] = $"return Content.From(Resource.FromString(\"{attempt}\"));" })
            }));

            Assert.IsTrue(changed["ok"]!.GetValue<bool>(), changed.ToJsonString());
            Assert.IsNull(changed["online"], "a preview is not the lambda going online");
            Assert.IsNull(changed["onlineUntil"]);

            using var preview = await fixture.GetAsync(previewUrl.AbsolutePath);

            Assert.AreEqual(attempt, await preview.GetContentAsync());

            Assert.AreEqual("live", await ServedAsync(fixture, "in-a-feature"), "the lambda goes on serving its visitors");
        }

        var logs = Structured(await CallToolAsync(fixture, "read_logs", new JsonObject { ["privateKey"] = privateKey, ["feature"] = feature }));

        var texts = ((JsonArray)logs["lines"]!).Select(l => l!["text"]!.GetValue<string>()).ToList();

        Assert.IsTrue(texts.Any(t => t.Contains($"/features/{feature}/")), string.Join(" | ", texts));
        Assert.IsFalse(texts.Any(t => t.Contains("in-a-feature.localhost/")), "what the lambda's visitors caused is not the feature's");

        var read = Structured(await CallToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = privateKey }));

        Assert.AreEqual(2, read["latestVersion"]!.GetValue<int>(), "however often a feature is changed, no version is made");
        Assert.AreEqual(feature, ((JsonArray)read["features"]!).Single()!["feature"]!.GetValue<string>());

        var merged = Structured(await CallToolAsync(fixture, "merge_feature", new JsonObject { ["privateKey"] = privateKey, ["feature"] = feature, ["deploy"] = true }));

        Assert.IsTrue(merged["ok"]!.GetValue<bool>(), merged.ToJsonString());
        Assert.AreEqual(3, merged["version"]!.GetValue<int>());

        Assert.AreEqual("LIVE!", await ServedAsync(fixture, "in-a-feature"));

        using (var gone = await fixture.GetAsync(previewUrl.AbsolutePath))
        {
            Assert.AreEqual(HttpStatusCode.NotFound, gone.StatusCode, "a merged feature is gone, its preview with it");
        }

        var after = Structured(await CallToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = privateKey }));

        Assert.IsEmpty((JsonArray)after["features"]!);
        Assert.AreEqual("Greets louder", after["change"]!.GetValue<string>(), "the version keeps what the feature said about itself");
        Assert.AreEqual("Make the greeting louder", after["specification"]!.GetValue<string>());

        // a feature behind the newest version is merged only once its base moves
        var behind = await CreateFeatureAsync(fixture, privateKey, "Something");

        Structured(await CallToolAsync(fixture, "change_code", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["feature"] = behind,
            ["edits"] = new JsonArray(new JsonObject { ["file"] = "lambda.cs", ["find"] = "LIVE!", ["replace"] = "LIVE!, with something" })
        }));

        // somebody else saves a version meanwhile
        Structured(await CallToolAsync(fixture, "change_code", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["files"] = new JsonArray(new JsonObject { ["name"] = "Other.cs", ["code"] = "static class Other { }" })
        }));

        var refused = await CallToolAsync(fixture, "merge_feature", new JsonObject { ["privateKey"] = privateKey, ["feature"] = behind });

        Assert.IsTrue(refused["result"]!["isError"]!.GetValue<bool>());

        var problem = Problem(refused);

        Assert.Contains("version 4", problem);
        Assert.Contains("update_feature", problem, "the refusal says how to get there");

        read = Structured(await CallToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = privateKey, ["feature"] = behind }));

        Assert.IsFalse(read["feature"]!["mergeable"]!.GetValue<bool>());
        Assert.AreEqual(4, ((JsonArray)read["feature"]!["newerVersions"]!).Single()!["version"]!.GetValue<int>(), "and which versions it has to take in");
        Assert.Contains("LIVE!, with something", ((JsonArray)read["files"]!)[0]!["code"]!.GetValue<string>(), "the files are the feature's");

        // brought in by hand, and said so
        Structured(await CallToolAsync(fixture, "change_code", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["feature"] = behind,
            ["files"] = new JsonArray(new JsonObject { ["name"] = "Other.cs", ["code"] = "static class Other { }" })
        }));

        var moved = Structured(await CallToolAsync(fixture, "update_feature", new JsonObject { ["privateKey"] = privateKey, ["feature"] = behind, ["base"] = 4 }));

        Assert.IsTrue(moved["feature"]!["mergeable"]!.GetValue<bool>());

        merged = Structured(await CallToolAsync(fixture, "merge_feature", new JsonObject { ["privateKey"] = privateKey, ["feature"] = behind }));

        Assert.IsTrue(merged["ok"]!.GetValue<bool>(), merged.ToJsonString());
        Assert.AreEqual(5, merged["version"]!.GetValue<int>());
        Assert.IsNull(merged["online"], "merged without deploy, nothing went online");
        Assert.IsNull(merged["onlineUntil"]);

        // a feature that does not compile is not merged, and stays to be fixed
        var broken = await CreateFeatureAsync(fixture, privateKey, "Broken");

        var checkedOnly = Structured(await CallToolAsync(fixture, "write_code", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["feature"] = broken,
            ["check"] = true,
            ["files"] = new JsonArray(new JsonObject { ["name"] = "lambda.cs", ["code"] = "return this is not csharp;" })
        }));

        Assert.IsFalse(checkedOnly["compiles"]!.GetValue<bool>());

        var notMerged = await CallToolAsync(fixture, "merge_feature", new JsonObject { ["privateKey"] = privateKey, ["feature"] = broken });

        Assert.IsTrue(notMerged["result"]!["isError"]!.GetValue<bool>());
        Assert.IsNotEmpty((JsonArray)Structured(notMerged)["diagnostics"]!);

        read = Structured(await CallToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = privateKey }));

        Assert.HasCount(1, (JsonArray)read["features"]!, "the feature stays, to be fixed");
        Assert.AreEqual(5, read["latestVersion"]!.GetValue<int>(), "and no version was made of it");

        // in production, a lambda is said to go online though it has no deadline
        var lambda = await fixture.CreateLambdaAsync();

        await fixture.ChangeTierAsync(lambda.PrivateKey, LambdaTier.Production);

        var kept = Structured(await CallToolAsync(fixture, "write_code", new JsonObject
        {
            ["privateKey"] = lambda.PrivateKey,
            ["deploy"] = true,
            ["files"] = new JsonArray(new JsonObject { ["name"] = "lambda.cs", ["code"] = "return Content.From(Resource.FromString(\"one\"));" })
        }));

        Assert.IsTrue(kept["ok"]!.GetValue<bool>(), kept.ToJsonString());
        Assert.IsTrue(kept["online"]!.GetValue<bool>(), "its tier keeps it online, and it did go online");
        Assert.IsNull(kept["onlineUntil"], "with no deadline to name");

        var two = await CreateFeatureAsync(fixture, lambda.PrivateKey, "Two");

        Structured(await CallToolAsync(fixture, "change_code", new JsonObject
        {
            ["privateKey"] = lambda.PrivateKey,
            ["feature"] = two,
            ["files"] = new JsonArray(new JsonObject { ["name"] = "lambda.cs", ["code"] = "return Content.From(Resource.FromString(\"two\"));" })
        }));

        var online = Structured(await CallToolAsync(fixture, "merge_feature", new JsonObject { ["privateKey"] = lambda.PrivateKey, ["feature"] = two, ["deploy"] = true }));

        Assert.IsTrue(online["ok"]!.GetValue<bool>(), online.ToJsonString());
        Assert.IsTrue(online["online"]!.GetValue<bool>(), "a merge put online says so as well");
        Assert.AreEqual(online["version"]!.GetValue<int>(), (await fixture.Catalog.GetAsync(lambda.PrivateKey))?.ActiveVersion);

        await AFeatureIsNamedByItsKeyItsBranchOrANameNoOtherHasAsync(fixture, privateKey);
    }

    /// <summary>
    /// An agent goes on with a feature by what it was told it is called - a
    /// push names the branch, a person the name - not only by its key.
    /// </summary>
    private static async Task AFeatureIsNamedByItsKeyItsBranchOrANameNoOtherHasAsync(LambdaFixture fixture, string privateKey)
    {
        var first = await CreateFeatureAsync(fixture, privateKey, "Dark mode");
        var second = await CreateFeatureAsync(fixture, privateKey, "Dark mode");

        var byBranch = Structured(await CallToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = privateKey, ["feature"] = "dark-mode-2" }));

        Assert.AreEqual(second, byBranch["feature"]!["feature"]!.GetValue<string>(), "a feature is found by its branch");
        Assert.AreEqual("dark-mode-2", byBranch["feature"]!["branch"]!.GetValue<string>(), "and reading it says which that is");

        var logs = await CallToolAsync(fixture, "read_logs", new JsonObject { ["privateKey"] = privateKey, ["feature"] = " DARK-MODE " });

        Assert.IsFalse(logs["result"]!["isError"]?.GetValue<bool>() ?? false, $"the branch is taken however it is written: {Problem(logs)}");

        var shared = await CallToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = privateKey, ["feature"] = "dark mode" });

        Assert.IsTrue(shared["result"]!["isError"]!.GetValue<bool>(), "a name two features have names neither");
        Assert.Contains("'dark-mode', 'dark-mode-2'", Problem(shared), "the refusal names the branches that tell them apart");

        var renamed = Structured(await CallToolAsync(fixture, "update_feature", new JsonObject { ["privateKey"] = privateKey, ["feature"] = "dark-mode-2", ["name"] = "Light mode" }));

        Assert.AreEqual(second, renamed["feature"]!["feature"]!.GetValue<string>());
        Assert.AreEqual("dark-mode-2", renamed["feature"]!["branch"]!.GetValue<string>(), "a branch stays when its feature is renamed");

        var byName = Structured(await CallToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = privateKey, ["feature"] = "Dark mode" }));

        Assert.AreEqual(first, byName["feature"]!["feature"]!.GetValue<string>(), "a name only one feature has names that one");

        var missing = await CallToolAsync(fixture, "read_logs", new JsonObject { ["privateKey"] = privateKey, ["feature"] = "night-mode" });

        Assert.IsTrue(missing["result"]!["isError"]!.GetValue<bool>());
        Assert.Contains("key, branch or name", Problem(missing), "a feature nobody has says what it was looked for by");

        foreach (var (named, key) in new[] { ("dark-mode", first), ("light mode", second) })
        {
            var deleted = Structured(await CallToolAsync(fixture, "delete_feature", new JsonObject { ["privateKey"] = privateKey, ["feature"] = named }));

            Assert.AreEqual(key, deleted["deleted"]!.GetValue<string>(), $"deleted as '{named}', it is said by its key");
        }
    }

    [TestMethod]
    public async Task AFeatureTriesItselfOutOnACopyOfTheDataAtAPreviewThatLinksRelatively()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var privateKey = Structured(await CallToolAsync(fixture, "create_lambda", new JsonObject { ["acceptTerms"] = true, ["publicKey"] = "copied-data" }))["privateKey"]!.GetValue<string>();

        Structured(await CallToolAsync(fixture, "write_code", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["deploy"] = true,
            ["files"] = new JsonArray(new JsonObject
            {
                ["name"] = "lambda.cs",
                ["code"] = "return Inline.Create().Get(() => Workspace.ReadText(\"note.txt\")).Post(\"wipe\", () => { Workspace.WriteText(\"note.txt\", \"wiped\"); return \"ok\"; });"
            })
        }));

        Structured(await CallToolAsync(fixture, "upload_file", new JsonObject { ["privateKey"] = privateKey, ["path"] = "note.txt", ["content"] = "real" }));

        var feature = await CreateFeatureAsync(fixture, privateKey, "Wiping");

        Structured(await CallToolAsync(fixture, "deploy", new JsonObject { ["privateKey"] = privateKey, ["feature"] = feature }));

        using (var copy = await fixture.GetAsync($"/features/{feature}/"))
        {
            Assert.AreEqual("real", await copy.GetContentAsync(), "the feature starts with a copy of what the lambda keeps");
        }

        using (await fixture.SendAsync(HttpMethod.Post, $"/features/{feature}/wipe")) { }

        Assert.AreEqual("real", await ServedAsync(fixture, "copied-data"), "and whatever it does to the copy, the lambda's own is as it was");

        var listed = Structured(await CallToolAsync(fixture, "list_files", new JsonObject { ["privateKey"] = privateKey, ["feature"] = feature }));

        Assert.AreEqual("note.txt", ((JsonArray)listed["files"]!).Single()!["path"]!.GetValue<string>());

        var uploaded = Structured(await CallToolAsync(fixture, "upload_file", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["feature"] = feature,
            ["path"] = "extra.txt",
            ["content"] = "only in the feature"
        }));

        Assert.Contains("copy", uploaded["note"]!.GetValue<string>());

        Assert.HasCount(1, (JsonArray)Structured(await CallToolAsync(fixture, "list_files", new JsonObject { ["privateKey"] = privateKey }))["files"]!,
                        "nothing put into the copy reaches the lambda's data");

        Structured(await CallToolAsync(fixture, "delete_feature", new JsonObject { ["privateKey"] = privateKey, ["feature"] = feature }));

        Assert.IsEmpty((JsonArray)Structured(await CallToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = privateKey }))["features"]!);

        // a preview that links to the lambda by its full path is warned about: from the preview, that is the real data
        var page = await CreateFeatureAsync(fixture, privateKey, "Page");

        var linked = Structured(await CallToolAsync(fixture, "write_code", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["feature"] = page,
            ["deploy"] = true,
            ["files"] = new JsonArray(
                new JsonObject { ["name"] = "lambda.cs", ["code"] = "return Layout.Create().Add(Resources.App(\"web\"));" },
                new JsonObject { ["name"] = "resources/web/index.html", ["code"] = "<script>fetch('http://copied-data.localhost:8080/api/items', { method: 'POST' })</script>" })
        }));

        Assert.IsTrue(linked["ok"]!.GetValue<bool>(), linked.ToJsonString());
        Assert.Contains("live lambda", linked["warning"]!.GetValue<string>(), "from the preview, that is the real data");

        var relative = Structured(await CallToolAsync(fixture, "change_code", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["feature"] = page,
            ["deploy"] = true,
            ["edits"] = new JsonArray(new JsonObject { ["file"] = "resources/web/index.html", ["find"] = "http://copied-data.localhost:8080/api/items", ["replace"] = "api/items" })
        }));

        Assert.IsNull(relative["warning"], "a relative path stays in the preview");

        // social networks do not resolve a relative og:image, and the page
        // never follows it - so the agent told to write it is not told off
        var named = Structured(await CallToolAsync(fixture, "change_code", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["feature"] = page,
            ["deploy"] = true,
            ["files"] = new JsonArray(new JsonObject
            {
                ["name"] = "resources/web/index.html",
                ["code"] = "<head><meta property=\"og:image\" content=\"http://copied-data.localhost:8080/preview.png\">"
                         + "<link rel=\"canonical\" href=\"http://copied-data.localhost:8080/\"><link rel=\"icon\" href=\"icon.svg\"></head>"
            })
        }));

        Assert.IsTrue(named["ok"]!.GetValue<bool>(), named.ToJsonString());
        Assert.IsNull(named["warning"], "naming the address is not linking there");

        var icon = Structured(await CallToolAsync(fixture, "change_code", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["feature"] = page,
            ["deploy"] = true,
            ["edits"] = new JsonArray(new JsonObject { ["file"] = "resources/web/index.html", ["find"] = "href=\"icon.svg\"", ["replace"] = "href=\"/lambda/copied-data/icon.svg\"" })
        }));

        Assert.Contains("live lambda", icon["warning"]!.GetValue<string>(), "an icon the page loads is a link like any other");

        var deleted = Structured(await CallToolAsync(fixture, "delete_feature", new JsonObject { ["privateKey"] = privateKey, ["feature"] = $" {page.ToUpperInvariant()} " }));

        Assert.AreEqual(page, deleted["deleted"]!.GetValue<string>(), "said by the key it has, however it was written");
    }

    #endregion

    #region The workspace, the demos, the browser

    [TestMethod]
    public async Task AnAgentPutsFilesIntoTheWorkspaceWhereTheyAreServedAtOnce()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var privateKey = Structured(await CallToolAsync(fixture, "create_lambda", new JsonObject { ["acceptTerms"] = true, ["publicKey"] = "uploaded-by-agent" }))["privateKey"]!.GetValue<string>();

        // one deploy, and never another for a change to the front end
        Structured(await CallToolAsync(fixture, "write_code", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["files"] = new JsonArray(new JsonObject { ["name"] = "lambda.cs", ["code"] = "return Layout.Create().Add(Workspace.App());" })
        }));

        var deployed = Structured(await CallToolAsync(fixture, "deploy", new JsonObject { ["privateKey"] = privateKey }));

        Assert.IsTrue(deployed["ok"]!.GetValue<bool>(), deployed.ToJsonString());

        // what is not base64 is said to be, as an answer to read and act on, and nothing is written from it
        var notBase64 = await CallToolAsync(fixture, "upload_file", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["path"] = "picture.png",
            ["content"] = "not base64 at all",
            ["encoding"] = "base64"
        });

        Assert.IsTrue(notBase64["result"]!["isError"]!.GetValue<bool>(), "an answer to read and act on, not a fault");
        Assert.Contains("base64", Problem(notBase64));
        Assert.IsEmpty((JsonArray)Structured(await CallToolAsync(fixture, "list_files", new JsonObject { ["privateKey"] = privateKey }))["files"]!, "and nothing was written from it");

        var written = Structured(await CallToolAsync(fixture, "upload_file", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["path"] = "index.html",
            ["content"] = "<!doctype html><title>by an agent</title><h1>uploaded, not deployed</h1>"
        }));

        Assert.IsTrue(written["ok"]!.GetValue<bool>(), written.ToJsonString());

        // no second deploy
        using (var served = await fixture.GetAsync("http://uploaded-by-agent.localhost/"))
        {
            Assert.AreEqual(HttpStatusCode.OK, served.StatusCode);
            Assert.Contains("uploaded, not deployed", await served.GetContentAsync());
        }

        // and an image, which is the only way one gets in at all
        var gif = Convert.FromBase64String("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7");

        Structured(await CallToolAsync(fixture, "upload_file", new JsonObject
        {
            ["privateKey"] = privateKey,
            ["path"] = "dot.gif",
            ["content"] = Convert.ToBase64String(gif),
            ["encoding"] = "base64"
        }));

        using (var image = await fixture.GetAsync("http://uploaded-by-agent.localhost/dot.gif"))
        {
            Assert.AreEqual(HttpStatusCode.OK, image.StatusCode);
            CollectionAssert.AreEqual(gif, await image.Content.ReadAsByteArrayAsync(), "a base64 upload has to arrive as the bytes it stood for");
        }

        var names = ((JsonArray)Structured(await CallToolAsync(fixture, "list_files", new JsonObject { ["privateKey"] = privateKey }))["files"]!)
                    .Select(f => f!["path"]!.GetValue<string>()).ToList();

        Assert.Contains("index.html", names);
        Assert.Contains("dot.gif", names);

        Structured(await CallToolAsync(fixture, "delete_file", new JsonObject { ["privateKey"] = privateKey, ["path"] = "dot.gif" }));

        /*
         * It answers 200 after being deleted, because the application answers
         * every address that names no file with its shell. What says it has
         * gone is that the answer is the page rather than the image.
         */
        using (var gone = await fixture.GetAsync("http://uploaded-by-agent.localhost/dot.gif"))
        {
            Assert.AreEqual("text/html", gone.Content.Headers.ContentType?.MediaType, "and it can be taken away again");
        }

        // an agent is told when the workspace is off, and asks the user rather than writes
        using (await fixture.SendAsync(HttpMethod.Delete, $"/api/v1/lambdas/{privateKey}/data/workspace")) { }

        var off = Structured(await CallToolAsync(fixture, "list_files", new JsonObject { ["privateKey"] = privateKey }));

        Assert.IsFalse(off["enabled"]!.GetValue<bool>());
        Assert.Contains("ask the user", off["note"]!.GetValue<string>());

        var refused = await CallToolAsync(fixture, "upload_file", new JsonObject { ["privateKey"] = privateKey, ["path"] = "a.txt", ["content"] = "a" });

        Assert.IsTrue(refused["result"]!["isError"]!.GetValue<bool>());
        Assert.Contains("switched off", Problem(refused));
    }

    [TestMethod]
    public async Task ADemoIsReadWithTheToolsAnAgentUsesOnItsOwnLambdaAndChangedByNone()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        await fixture.SeedDemosAsync();

        var listed = Structured(await CallToolAsync(fixture, "list_demos", new JsonObject()));

        var demo = ((JsonArray)listed["demos"]!).Select(d => (JsonObject)d!).First(d => d["id"]!.GetValue<string>() == "demo-crud");

        var key = demo["privateKey"]!.GetValue<string>();

        var read = Structured(await CallToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = key }));

        var names = ((JsonArray)read["files"]!).Select(f => f!["name"]!.GetValue<string>()).ToList();

        Assert.Contains("Store.cs", names, "an agent should see every file, not just the snippet");
        Assert.Contains("resources/web/index.html", names, "and the front end in its folder");
        Assert.AreEqual("Demo", read["tier"]!.GetValue<string>());

        Assert.IsNotNull(Structured(await CallToolAsync(fixture, "list_files", new JsonObject { ["privateKey"] = key }))["files"], "what it stores at runtime is readable too");

        var write = await CallToolAsync(fixture, "change_code", new JsonObject
        {
            ["privateKey"] = "demo-crud",
            ["edits"] = new JsonArray(new JsonObject { ["file"] = "lambda.cs", ["find"] = "limit: 200", ["replace"] = "limit: 1" }),
            ["deploy"] = true
        });

        Assert.IsTrue(write["result"]!["isError"]!.GetValue<bool>());
        Assert.Contains("create_lambda", Problem(write), "the refusal says what to do instead");

        var upload = await CallToolAsync(fixture, "upload_file", new JsonObject { ["privateKey"] = "demo-crud", ["path"] = "tasks.json", ["content"] = "[]" });

        Assert.IsTrue(upload["result"]!["isError"]!.GetValue<bool>(), "nor can what it stores be replaced");

        var feature = await CallToolAsync(fixture, "create_feature", new JsonObject { ["privateKey"] = "demo-crud", ["name"] = "Mine now" });

        Assert.IsTrue(feature["result"]!["isError"]!.GetValue<bool>(), "nor can a feature be started on it");

        var copy = Structured(await CallToolAsync(fixture, "create_lambda", new JsonObject { ["template"] = "demo-crud", ["acceptTerms"] = true }));

        var own = Structured(await CallToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = copy["privateKey"]!.GetValue<string>() }));

        Assert.AreEqual("Sandbox", own["tier"]!.GetValue<string>(), "a copy of a demo is an ordinary lambda of one's own");
    }

    [TestMethod]
    public async Task OnlyABrowserOnAHostTheOperatorNamedMayUseIt()
    {
        // an entry that names no origin is left out, rather than keep the server from starting
        await using var fixture = await LambdaFixture.CreateAsync(o => o with { McpOrigins = ["console.example", "http://localhost:5173", "not a host"] });

        async Task<HttpStatusCode> FromAsync(string origin)
        {
            using var request = fixture.Host.GetRequest("/mcp", HttpMethod.Post);

            request.Headers.Add("Origin", origin);
            request.Content = new StringContent("{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"ping\"}", System.Text.Encoding.UTF8, "application/json");

            using var response = await fixture.Host.GetResponseAsync(request);

            return response.StatusCode;
        }

        Assert.AreEqual(HttpStatusCode.OK, await FromAsync("https://console.example"), "a host the operator named stands for its page over HTTPS");
        Assert.AreEqual(HttpStatusCode.OK, await FromAsync("http://localhost:5173"), "an origin the operator named is taken as it is");

        Assert.AreEqual(HttpStatusCode.Forbidden, await FromAsync("https://not-this-server.example"),
                        "an agent sends no origin; only a browser does, and only a browser can be aimed by somebody else");
        Assert.AreEqual(HttpStatusCode.Forbidden, await FromAsync("http://console.example"), "nor is the host's page over plain HTTP, which the platform never serves");
    }

    #endregion

    #region Plumbing

    private static async Task<string> ServedAsync(LambdaFixture fixture, string publicKey = "agent-built")
    {
        using var served = await fixture.GetAsync($"http://{publicKey}.localhost/");

        return await served.Content.ReadAsStringAsync();
    }

    private static async Task<string> CreateFeatureAsync(LambdaFixture fixture, string privateKey, string name)
        => Structured(await CallToolAsync(fixture, "create_feature", new JsonObject { ["privateKey"] = privateKey, ["name"] = name }))["feature"]!["feature"]!.GetValue<string>();


    private static JsonObject Structured(JsonObject answer) => (JsonObject)answer["result"]!["structuredContent"]!;

    /// <summary>
    /// What a refusal says, as the model reads it.
    /// </summary>
    private static string Problem(JsonObject answer) => answer["result"]!["content"]![0]!["text"]!.GetValue<string>();

    private static Task<JsonObject> CallToolAsync(LambdaFixture fixture, string tool, JsonObject arguments)
        => CallAsync(fixture, "tools/call", new JsonObject { ["name"] = tool, ["arguments"] = arguments });

    private static async Task<JsonObject> CallAsync(LambdaFixture fixture, string method, JsonObject parameters)
    {
        using var response = await PostAsync(fixture, new JsonObject
        {
            ["jsonrpc"] = "2.0",
            ["id"] = 1,
            ["method"] = method,
            ["params"] = parameters
        });

        return (JsonObject)JsonNode.Parse(await response.Content.ReadAsStringAsync())!;
    }

    private static async Task<HttpResponseMessage> PostAsync(LambdaFixture fixture, JsonObject message)
    {
        using var request = fixture.Host.GetRequest("/mcp", HttpMethod.Post);

        request.Headers.Add("Accept", "application/json, text/event-stream");
        request.Content = new StringContent(message.ToJsonString(), System.Text.Encoding.UTF8, "application/json");

        return await fixture.Host.GetResponseAsync(request);
    }

    #endregion

}
