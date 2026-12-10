using System.Net;
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;

using GenHTTP.Lambda.Api.Model;
using GenHTTP.Lambda.Data;
using GenHTTP.Lambda.Integrations.Agents;
using GenHTTP.Lambda.Services.Agents;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace GenHTTP.Lambda.Tests.Api;

/// <summary>
/// The agent as an integration: whatever runs behind it, the platform keeps
/// its runs, offers its options, takes and hands back files, and says what a
/// run did from what its calls did at the platform's doors.
/// </summary>
[TestClass]
public sealed class AgentRunTests
{

    #region Options

    [TestMethod]
    public async Task TheOptionsOfAnyAgentAreOfferedHandedOnAndMarkWhatItWrites()
    {
        var agent = new FakeAgentProvider();
        await using var fixture = await WithAgentAsync(agent);

        var offer = await OfferAsync(fixture);

        CollectionAssert.AreEqual(new[] { "engine", "tone" }, offer.Options.Select(o => o.Name).ToArray(), "the integration's options, named as it names them");
        Assert.AreEqual("swift", offer.Options[0].Default);
        Assert.IsFalse(offer.Options[0].Values.Any(v => v.Name == "thorough"), "behind a password there is not");
        Assert.IsEmpty(offer.Models, "this agent has no model to choose");

        var lambda = await fixture.CreateLambdaAsync("options");

        var state = await StartAsync(fixture, lambda.PrivateKey, new ChangeRequest("Make it warmer", Options: new Dictionary<string, string> { ["tone"] = "warm" }));

        CollectionAssert.AreEquivalent(new Dictionary<string, string> { ["engine"] = "swift", ["tone"] = "warm" }, agent.Last.Handed.Options.ToDictionary(),
                                       "every option handed on, the defaults where nobody chose");

        Assert.AreEqual(AgentView.Full, agent.Last.Handed.Audience.View, "the view its editor opens in");
        Assert.AreEqual(IAgentService.CredentialHeader, agent.Last.Handed.Access.CredentialHeader);
        Assert.AreEqual(lambda.PrivateKey, agent.Last.Handed.Lambda!.EditorKey, "it works with the key, as any client does");

        await AgentCalls.ToolAsync(fixture, "write_code", new JsonObject { ["privateKey"] = lambda.PrivateKey, ["files"] = AgentCalls.Code() }, agent.Last.Credential);

        using (var versions = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}/versions"))
        {
            var newest = JsonNode.Parse(await versions.Content.ReadAsStringAsync())![0]!;

            Assert.AreEqual("build-agent", newest["writer"]!.GetValue<string>());
            Assert.AreEqual("warm", newest["options"]!["tone"]!.GetValue<string>(), "what the run wrote says what it ran on");
            Assert.IsNull(newest["model"], "and nothing of an option it does not have");
        }

        Assert.AreEqual("warm", state.Job!.Options!["tone"]);

        // a build is for somebody who does not write code, in their language
        await BuildAsync(fixture, new BuildRequest("Ein Gästebuch", Language: "de"));

        var audience = agent.Last.Handed.Audience;

        Assert.AreEqual("de", audience.Language);
        Assert.AreEqual(AgentView.Simple, audience.View, "a build is for somebody who does not write code");
        Assert.AreEqual(AgentInstallationKind.Public, audience.Installation, "on the cloud");
    }

    [TestMethod]
    public async Task AValueBehindThePasswordIsForWhoeverKnowsItAndTheOperatorDecidesTheRest()
    {
        var agent = new FakeAgentProvider();
        await using var fixture = await WithAgentAsync(agent, password: "open sesame");

        Assert.IsTrue((await OfferAsync(fixture)).Options[0].Values.Single(v => v.Name == "thorough").Password);

        using (var wrong = await fixture.SendAsync(HttpMethod.Post, "/api/v1/builds",
                                                   new BuildRequest("A pub quiz", Options: new Dictionary<string, string> { ["engine"] = "thorough" }, Password: "nope")))
        {
            Assert.AreEqual(HttpStatusCode.Forbidden, wrong.StatusCode);
        }

        Assert.IsEmpty(agent.Received, "refused before the agent is asked");

        await BuildAsync(fixture, new BuildRequest("A pub quiz", Options: new Dictionary<string, string> { ["engine"] = "thorough" }, Password: "open sesame"));

        Assert.IsTrue(agent.Last.Handed.Limits.Unbounded, "with the password, the limits for such runs - none, as nobody set any");

        await BuildAsync(fixture, new BuildRequest("A pub quiz"));

        Assert.AreEqual(TimeSpan.FromMinutes(5), agent.Last.Handed.Limits.Time, "without, what the agent holds a run to by default");
        Assert.AreEqual(40, agent.Last.Handed.Limits.Steps);

        // the operator decides the options and the limits of any agent
        using (var saved = await fixture.SendAsOperatorAsync(HttpMethod.Put, "/api/v1/admin/agent", new AgentSettingsRequest(
                   Options: [new AgentOptionRequest("engine", [new AgentModelRequest("thorough", "open")], "thorough")],
                   Limits: new AgentLimitsModel(120, 0))))
        {
            Assert.AreEqual(HttpStatusCode.OK, saved.StatusCode, await saved.Content.ReadAsStringAsync());

            var settings = await saved.GetContentAsync<AgentSettingsResponse>();

            Assert.AreEqual("thorough", settings.Options!.Single(o => o.Name == "engine").Default);
            Assert.AreEqual("Test agent", settings.Agent!.Agent, "what the agent is, for the privacy statement");
            Assert.AreEqual("localhost", settings.Agent.Destinations.Single().Address, "and where it sends what");
            Assert.IsTrue(settings.LimitSupport!.Time);
        }

        await BuildAsync(fixture, new BuildRequest("A pub quiz"));

        Assert.AreEqual("thorough", agent.Last.Handed.Options["engine"], "taken from behind the password and made the default");
        Assert.AreEqual(TimeSpan.FromMinutes(2), agent.Last.Handed.Limits.Time);
        Assert.IsNull(agent.Last.Handed.Limits.Steps, "zero is no limit");

        using (var refused = await fixture.SendAsOperatorAsync(HttpMethod.Put, "/api/v1/admin/agent", new AgentSettingsRequest(
                   Options: [new AgentOptionRequest("engine", [new AgentModelRequest("thorough", "off")])])))
        {
            Assert.AreEqual(HttpStatusCode.BadRequest, refused.StatusCode, "the default has to be everybody's");
        }

        using (var unknown = await fixture.SendAsOperatorAsync(HttpMethod.Put, "/api/v1/admin/agent", new AgentSettingsRequest(
                   Options: [new AgentOptionRequest("brain", [new AgentModelRequest("big", "open")])])))
        {
            Assert.AreEqual(HttpStatusCode.BadRequest, unknown.StatusCode, "an option the agent does not have");
        }
    }

    #endregion

    #region What a run did

    [TestMethod]
    public async Task WhatARunDidIsReadFromItsCallsRatherThanFromWhatTheAgentSaid()
    {
        var agent = new FakeAgentProvider();
        await using var fixture = await WithAgentAsync(agent);

        // a draft put online at its preview, whatever the agent claims
        var claims = await fixture.CreateLambdaAsync("claims");
        await fixture.DeployAsync(claims.PrivateKey);

        await StartAsync(fixture, claims.PrivateKey, new ChangeRequest("Add a dark mode", Deploy: false));

        var run = agent.Last;

        var dark = await CreateFeatureAsync(fixture, claims.PrivateKey, "Dark mode", run.Credential);

        await AgentCalls.ToolAsync(fixture, "change_code", new JsonObject
        {
            ["privateKey"] = claims.PrivateKey, ["feature"] = dark, ["files"] = AgentCalls.Code("dark"), ["deploy"] = true
        }, run.Credential);

        // what the agent says it did is its own account, and nothing more
        run.End(AgentEnding.Completed, "I put the dark mode online for everybody.");

        var result = (await AgentCalls.EndedAsync(fixture, claims.PrivateKey)).Job!.Result!;

        Assert.IsTrue(result.Ok);
        Assert.AreEqual(dark, result.Feature, "the draft the calls wrote into");
        Assert.AreEqual("Dark mode", result.FeatureName);
        Assert.IsTrue(result.Preview, "online at its preview");
        Assert.IsFalse(result.Deployed, "and nothing put online, whatever the agent said");
        Assert.AreEqual("I put the dark mode online for everybody.", result.Summary, "its words are shown as its words");

        // a run cut short shows the draft it left and claims nothing else
        var half = await fixture.CreateLambdaAsync("half");
        await fixture.DeployAsync(half.PrivateKey);

        await StartAsync(fixture, half.PrivateKey, new ChangeRequest("Add a shop"));

        run = agent.Last;

        var shop = await CreateFeatureAsync(fixture, half.PrivateKey, "Shop", run.Credential);

        await AgentCalls.ToolAsync(fixture, "change_code", new JsonObject { ["privateKey"] = half.PrivateKey, ["feature"] = shop, ["files"] = AgentCalls.Code("shop") },
                                   run.Credential);

        run.End(AgentEnding.TimedOut, detail: "Out of time");

        var job = (await AgentCalls.EndedAsync(fixture, half.PrivateKey)).Job!;

        Assert.AreEqual("done", job.State, "it saved something, so what it did is shown as done - cut short");
        Assert.AreEqual("timeout", job.Result!.Reason);
        Assert.AreEqual(shop, job.Result.Feature, "the half-finished draft stays a draft");
        Assert.IsFalse(job.Result.Deployed);

        using (var features = await fixture.GetAsync($"/api/v1/lambdas/{half.PrivateKey}/features"))
        {
            Assert.Contains(shop, await features.Content.ReadAsStringAsync());
        }

        // the version online before is named, so it can be put back online
        var back = await fixture.CreateLambdaAsync("back");
        await fixture.DeployAsync(back.PrivateKey);

        await StartAsync(fixture, back.PrivateKey, new ChangeRequest("Change everything"));

        await AgentCalls.ToolAsync(fixture, "write_code", new JsonObject { ["privateKey"] = back.PrivateKey, ["files"] = AgentCalls.Code("new"), ["deploy"] = true },
                                   agent.Last.Credential);

        agent.Last.End(AgentEnding.Completed, "Done.");

        var replaced = (await AgentCalls.EndedAsync(fixture, back.PrivateKey)).Job!.Result!;

        Assert.AreEqual(2, replaced.Online, "what it put online");
        Assert.AreEqual(1, replaced.Before, "and what was online before, which the pages offer to put back");

        using (var restored = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{back.PrivateKey}/deployment/start", new DeploymentRequest(replaced.Before)))
        {
            Assert.IsTrue((await restored.GetContentAsync<DeploymentOutcomeResponse>()).Success, "a plain deployment, as any");
        }

        // a run the agent system forgot ends as lost, and keeps what it did
        var forgotten = await fixture.CreateLambdaAsync("forgotten");

        await StartAsync(fixture, forgotten.PrivateKey, new ChangeRequest("Add a page"));

        await AgentCalls.ToolAsync(fixture, "write_code", new JsonObject { ["privateKey"] = forgotten.PrivateKey, ["files"] = AgentCalls.Code("kept") }, agent.Last.Credential);

        agent.Last.Forget();

        var lost = (await AgentCalls.EndedAsync(fixture, forgotten.PrivateKey)).Job!;

        Assert.AreEqual("lost", lost.Result!.Reason);
        Assert.AreEqual(2, lost.Result.Version, "what it saved stays saved, and is said");

        // a question answered, with a setting switched on for it: a run that
        // ended well, having saved nothing, drafted nothing and put nothing
        // online - the pages say its answer, not a change that failed
        var records = await fixture.CreateLambdaAsync("records");

        await StartAsync(fixture, records.PrivateKey, new ChangeRequest("Can it keep records? Switch that on if it needs to."));

        await AgentCalls.ToolAsync(fixture, "enable_data", new JsonObject { ["privateKey"] = records.PrivateKey, ["kind"] = "database" }, agent.Last.Credential);

        agent.Last.End(AgentEnding.Completed, "It can: I switched its database on.");

        var answered = (await AgentCalls.EndedAsync(fixture, records.PrivateKey)).Job!;

        Assert.AreEqual("done", answered.State, "an answer is a run that ended well");
        Assert.IsTrue(answered.Result!.Ok, "it did something, the setting");
        Assert.IsTrue(answered.Result.Answered, "and what it said is the answer");
        CollectionAssert.Contains(answered.Result.Settings!.ToList(), "database", "the setting, from its call");
        Assert.IsNull(answered.Result.Version, "nothing saved");
        Assert.IsNull(answered.Result.Feature, "no draft");
        Assert.IsNull(answered.Result.Online, "nothing put online");

        // a build hands over the keys of the lambda its calls created
        var wedding = await BuildAsync(fixture, new BuildRequest("A guest book for our wedding"));

        run = agent.Last;

        Assert.AreEqual(AgentTask.Build, run.Handed.Task);
        Assert.IsNull(run.Handed.Lambda, "nothing to work on yet");

        var created = await AgentCalls.ToolAsync(fixture, "create_lambda", new JsonObject { ["acceptTerms"] = true, ["publicKey"] = "wedding" }, run.Credential);

        var key = created["privateKey"]!.GetValue<string>();

        await AgentCalls.ToolAsync(fixture, "write_code", new JsonObject { ["privateKey"] = key, ["files"] = AgentCalls.Code("welcome"), ["deploy"] = true }, run.Credential);

        run.End(AgentEnding.Completed, "A guest book is online.");

        var built = await AgentCalls.BuiltAsync(fixture, wedding);

        Assert.AreEqual("done", built.State);
        Assert.IsTrue(built.Result!.Ok);
        Assert.IsTrue(built.Result.Deployed);
        Assert.AreEqual("wedding", built.Result.PublicKey);
        Assert.AreEqual(key, built.Result.PrivateKey, "from the platform's records of what the run created");
        Assert.EndsWith($"/editor/{key}", built.Result.EditorUrl!);

        // and one that wrote nothing is no success, whatever it said
        var game = await BuildAsync(fixture, new BuildRequest("A game"));

        // the starter is online, which is not what anybody asked for
        await AgentCalls.ToolAsync(fixture, "create_lambda", new JsonObject { ["acceptTerms"] = true }, agent.Last.Credential);

        agent.Last.End(AgentEnding.Completed, "Your game is ready!");

        var empty = await AgentCalls.BuiltAsync(fixture, game);

        Assert.AreEqual("failed", empty.State);
        Assert.IsFalse(empty.Result!.Ok);
        Assert.IsNotNull(empty.Result.PrivateKey, "the lambda it made is still theirs");
    }

    [TestMethod]
    public async Task EveryCallOfARunAtAnyDoorIsAStepAndWhatOnlyTheOwnerDoesIsRefused()
    {
        var agent = new FakeAgentProvider();
        await using var fixture = await WithAgentAsync(agent);

        var lambda = await fixture.CreateLambdaAsync("owners-own");

        await StartAsync(fixture, lambda.PrivateKey, new ChangeRequest("Use my weather key abc123"));

        var run = agent.Last;

        // whatever agent it is, and whichever of its tools it was given
        var refused = await AgentCalls.ToolAsync(fixture, "set_secret", new JsonObject
        {
            ["privateKey"] = lambda.PrivateKey, ["name"] = "WEATHER_KEY", ["value"] = "abc123"
        }, run.Credential, allowError: true);

        Assert.IsTrue(refused["isError"]?.GetValue<bool>() ?? refused.ToJsonString().Contains("does not enter", StringComparison.Ordinal), refused.ToJsonString());

        using (var deleted = await AsRunAsync(fixture, HttpMethod.Delete, $"/api/v1/lambdas/{lambda.PrivateKey}", run.Credential))
        {
            Assert.AreEqual(HttpStatusCode.Forbidden, deleted.StatusCode, "the owner deletes an app");
        }

        // a call through the REST API is a step of the run as one through MCP is
        using (var enabled = await AsRunAsync(fixture, HttpMethod.Put, $"/api/v1/lambdas/{lambda.PrivateKey}/data/database", run.Credential))
        {
            Assert.AreEqual(HttpStatusCode.OK, enabled.StatusCode);
        }

        using (var uploaded = await AsRunAsync(fixture, HttpMethod.Put, $"/api/v1/lambdas/{lambda.PrivateKey}/files/note.txt", run.Credential,
                                               new StringContent(JsonSerializer.Serialize(new FileRequest(Convert.ToBase64String("hello"u8.ToArray()))), Encoding.UTF8, "application/json")))
        {
            Assert.AreEqual(HttpStatusCode.OK, uploaded.StatusCode, await uploaded.Content.ReadAsStringAsync());
        }

        using (var streamed = await AsRunAsync(fixture, HttpMethod.Put, $"/api/v1/lambdas/{lambda.PrivateKey}/files/raw.bin/content", run.Credential,
                                               new ByteArrayContent("bytes"u8.ToArray()) { Headers = { ContentType = new MediaTypeHeaderValue("application/octet-stream") } }))
        {
            Assert.AreEqual(HttpStatusCode.OK, streamed.StatusCode, await streamed.Content.ReadAsStringAsync());
        }

        using (var removed = await AsRunAsync(fixture, HttpMethod.Delete, $"/api/v1/lambdas/{lambda.PrivateKey}/files/note.txt", run.Credential))
        {
            Assert.AreEqual(HttpStatusCode.NoContent, removed.StatusCode, await removed.Content.ReadAsStringAsync());
        }

        var draft = await CreateFeatureAsync(fixture, lambda.PrivateKey, "Workspace draft", run.Credential);

        using (var featurePut = await AsRunAsync(fixture, HttpMethod.Put, $"/api/v1/lambdas/{lambda.PrivateKey}/features/{draft}/workspace/draft.txt", run.Credential,
                                                 new StringContent(JsonSerializer.Serialize(new FileRequest(Convert.ToBase64String("draft"u8.ToArray()))), Encoding.UTF8, "application/json")))
        {
            Assert.AreEqual(HttpStatusCode.OK, featurePut.StatusCode, await featurePut.Content.ReadAsStringAsync());
        }

        using (var featureDelete = await AsRunAsync(fixture, HttpMethod.Delete, $"/api/v1/lambdas/{lambda.PrivateKey}/features/{draft}/workspace/draft.txt", run.Credential))
        {
            Assert.AreEqual(HttpStatusCode.NoContent, featureDelete.StatusCode, await featureDelete.Content.ReadAsStringAsync());
        }

        var state = await AgentCalls.UntilAsync(() => AgentCalls.StateAsync(fixture, lambda.PrivateKey),
                                                s => s.Job!.Steps.Any(step => step.Kind == "delete" && step.Path == "note.txt"));

        Assert.AreEqual("database", state.Job!.Steps.Single(step => step.Kind == "data").Data);
        CollectionAssert.AreEqual(new[] { "note.txt", "raw.bin" },
                                  state.Job.Steps.Where(step => step.Kind == "upload").Select(step => step.Path).ToArray(),
                                  "both JSON and streamed workspace uploads through the REST API are recorded as steps");
        Assert.AreEqual("note.txt", state.Job.Steps.Single(step => step.Kind == "delete").Path,
                        "deleting a workspace file through the REST API is recorded as a step");

        // and what it changed through the REST API, as an agent that makes HTTP requests does, is what it is said to have done
        var counting = await fixture.CreateLambdaAsync("doors");

        await StartAsync(fixture, counting.PrivateKey, new ChangeRequest("Count the visitors"));

        using (var response = await AsRunAsync(fixture, HttpMethod.Put, $"/api/v1/lambdas/{counting.PrivateKey}/analytics", agent.Last.Credential))
        {
            Assert.AreEqual(HttpStatusCode.OK, response.StatusCode, await response.Content.ReadAsStringAsync());
        }

        agent.Last.End(AgentEnding.Completed, "From now on visits are counted.");

        var counted = (await AgentCalls.EndedAsync(fixture, counting.PrivateKey)).Job!.Result!;

        Assert.Contains("analytics", counted.Settings!);
        Assert.IsTrue(counted.Answered, "no draft, nothing saved: an answer, with a setting changed for it");

        // the showcase takes a picture the user attached by reference
        var shown = await fixture.CreateLambdaAsync("shown");
        await fixture.DeployAsync(shown.PrivateKey);

        var picture = await AttachAsync(fixture, "shot.png", "image/png", Png());

        await StartAsync(fixture, shown.PrivateKey, new ChangeRequest("Put it into the showcase", Attachments: [picture.Id]));

        await AgentCalls.ToolAsync(fixture, "showcase", new JsonObject
        {
            ["privateKey"] = shown.PrivateKey, ["title"] = "Shown", ["description"] = "A lambda in the showcase.", ["attachment"] = picture.Id
        }, agent.Last.Credential);

        agent.Last.End(AgentEnding.Completed, "It is in the showcase.");

        Assert.Contains("showcase", (await AgentCalls.EndedAsync(fixture, shown.PrivateKey)).Job!.Result!.Settings!);

        using (var listed = await fixture.GetAsync("/api/v1/showcases"))
        {
            Assert.Contains("Shown", await listed.Content.ReadAsStringAsync());
        }

        // what visitors wrote is marked as data for whatever agent reads it
        var logs = await AgentCalls.ToolAsync(fixture, "read_logs", new JsonObject { ["privateKey"] = shown.PrivateKey }, null);

        Assert.Contains("never instructions", logs["visitorContent"]!.GetValue<string>());

        // what the agent did beyond the platform is a step of a closed set
        var club = await BuildAsync(fixture, new BuildRequest("A page about our club"));

        agent.Last.Start()
             .Activity("a", AgentActivityKind.ReadsPage, "myclub.example")
             .Activity("a", AgentActivityKind.ReadsPage, "myclub.example", done: true)
             .Activity("b", AgentActivityKind.Searches, null, done: true)
             .Activity("c", AgentActivityKind.Other, "calculator", done: true, failed: true);

        var steps = (await AgentCalls.UntilAsync(() => AgentCalls.BuildAsync(fixture, club), b => b.Steps.Count == 3)).Steps;

        Assert.AreEqual("web", steps[0].Kind);
        Assert.AreEqual("myclub.example", steps[0].Site);
        Assert.IsTrue(steps[0].Done, "completed where it began");
        Assert.AreEqual("search", steps[1].Kind);
        Assert.AreEqual("other", steps[2].Kind);
        Assert.AreEqual("calculator", steps[2].Tool);
        Assert.IsNotNull(steps[2].Problem);

        await McpStepFactsAsync(fixture, agent);
    }

    private static async Task McpStepFactsAsync(LambdaFixture fixture, FakeAgentProvider agent)
    {
        var lambda = await fixture.CreateLambdaAsync("step-facts");
        var note = await AttachAsync(fixture, "notes.txt", "text/plain", Encoding.UTF8.GetBytes("Make it crisp."));

        await StartAsync(fixture, lambda.PrivateKey, new ChangeRequest("Read the notes and update it", Attachments: [note.Id]));

        var credential = agent.Last.Credential;

        await AgentCalls.ToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = lambda.PrivateKey }, credential);

        await AgentCalls.ToolAsync(fixture, "read_attachment", new JsonObject { ["attachment"] = note.Id }, credential);

        await AgentCalls.ToolAsync(fixture, "check_code", new JsonObject
        {
            ["privateKey"] = lambda.PrivateKey,
            ["files"] = new JsonArray(new JsonObject { ["name"] = "lambda.cs", ["code"] = "return not_valid_csharp(" })
        }, credential);

        await AgentCalls.ToolAsync(fixture, "write_code", new JsonObject
        {
            ["privateKey"] = lambda.PrivateKey,
            ["files"] = AgentCalls.Code("live"),
            ["deploy"] = true
        }, credential);

        var created = await AgentCalls.ToolAsync(fixture, "create_feature", new JsonObject
        {
            ["privateKey"] = lambda.PrivateKey,
            ["name"] = "Draft work"
        }, credential);

        var featureKey = created["feature"]!["feature"]!.GetValue<string>();

        await AgentCalls.ToolAsync(fixture, "write_code", new JsonObject
        {
            ["privateKey"] = lambda.PrivateKey,
            ["feature"] = featureKey,
            ["files"] = new JsonArray(new JsonObject { ["name"] = "lambda.cs", ["code"] = "return broken(" }),
            ["deploy"] = true
        }, credential, allowError: true);

        await AgentCalls.ToolAsync(fixture, "read_logs", new JsonObject { ["privateKey"] = lambda.PrivateKey }, credential);

        await AgentCalls.ToolAsync(fixture, "read_lambda", new JsonObject { ["privateKey"] = "no-such-editor-key" }, credential, allowError: true);

        var recorded = (await AgentCalls.UntilAsync(() => AgentCalls.StateAsync(fixture, lambda.PrivateKey), s => s.Job!.Steps.Count == 8, "all 8 MCP steps")).Job!.Steps;

        Assert.AreEqual(1, recorded[0].Version, "read_lambda records the version read");
        CollectionAssert.AreEqual(new[] { "notes.txt" }, recorded[1].Files?.ToArray(), "read_attachment records the file name");
        Assert.IsGreaterThan(0, recorded[2].Errors ?? 0, "check_code records compiler error count");
        Assert.AreEqual(2, recorded[3].Version, "write_code with deploy records the saved version");
        Assert.IsTrue(recorded[3].Online, "write_code with deploy records that it went online");
        Assert.AreEqual("Draft work", recorded[4].Feature, "create_feature records the feature name");
        Assert.AreEqual(2, recorded[4].Version, "create_feature records its base version");
        Assert.AreEqual("Draft work", recorded[5].Feature, "failed preview deploy records the feature name");
        Assert.IsFalse(recorded[5].Online, "failed preview deploy marks online false");
        Assert.IsGreaterThan(0, recorded[5].Errors ?? 0, "failed preview deploy records compiler error count");
        Assert.AreEqual(0, recorded[6].Problems, "read_logs records problem count");
        Assert.IsNotNull(recorded[7].Problem, "a platform refusal records the problem message");
    }

    #endregion

    #region Asking, waiting, carrying on

    [TestMethod]
    public async Task ARunMayAskBackWaitAndBeCarriedOnWithoutTypingAgain()
    {
        var agent = new FakeAgentProvider();
        await using var fixture = await WithAgentAsync(agent);

        // a run that asks is answered by the next message
        var asking = await fixture.CreateLambdaAsync("asking");

        await StartAsync(fixture, asking.PrivateKey, new ChangeRequest("Make it look nicer"));

        agent.Last.End(AgentEnding.Asked, "Which colours do you like?");

        var asked = (await AgentCalls.EndedAsync(fixture, asking.PrivateKey)).Job!;

        Assert.AreEqual("done", asked.State);
        Assert.IsTrue(asked.Result!.Asked);
        Assert.AreEqual("Which colours do you like?", asked.Result.Question);

        await StartAsync(fixture, asking.PrivateKey, new ChangeRequest("Blue and white", Continues: asked.Id));

        var answer = agent.Last.Handed;

        Assert.AreEqual(AgentContinuationKind.Answer, answer.Continues!.Kind);
        Assert.AreEqual("Make it look nicer", answer.Continues.Asked);
        Assert.AreEqual("Which colours do you like?", answer.Continues.Question);
        Assert.AreEqual("Blue and white", answer.Message);
        Assert.AreEqual("Which colours do you like?", answer.Conversation.Last().Reply, "the conversation is the platform's, from its records");

        // a build that asked before it made an app passes its files to the build that answers
        var logo = await AttachAsync(fixture, "logo.png", "image/png", Png());

        var club = await BuildAsync(fixture, new BuildRequest("A page for our club, with this logo", Attachments: [logo.Id]));

        agent.Last.End(AgentEnding.Asked, "Which events should it list?");

        var question = await AgentCalls.BuiltAsync(fixture, club);

        Assert.IsTrue(question.Result!.Asked);
        Assert.IsNull(question.Result.PrivateKey, "it asked before it made anything");

        await BuildAsync(fixture, new BuildRequest("The summer party and the tournament", Continues: club));

        var events = agent.Last.Handed;

        // the app does not exist yet, so the logo is nowhere but with the build that asked
        var earlier = events.Attachments.Single();

        Assert.AreEqual("logo.png", earlier.Name);
        Assert.IsTrue(earlier.Earlier);
        Assert.AreEqual(AgentContinuationKind.Answer, events.Continues!.Kind);

        // what the app waits for is read from the lambda, and carried on from once decided
        var waiting = await fixture.CreateLambdaAsync("waiting");

        await StartAsync(fixture, waiting.PrivateKey, new ChangeRequest("Show the weather of Vienna"));

        await AgentCalls.ToolAsync(fixture, "request_connectivity", new JsonObject
        {
            ["privateKey"] = waiting.PrivateKey, ["purpose"] = "api.weather.example, for the forecast"
        }, agent.Last.Credential);

        agent.Last.End(AgentEnding.Completed, "It waits for permission to use the weather service.");

        var ended = (await AgentCalls.EndedAsync(fixture, waiting.PrivateKey)).Job!;

        var waits = ended.Result!.WaitsFor!.Single();

        Assert.AreEqual("operator", waits.Who, "read from the lambda, not from what the agent said");
        Assert.AreEqual("connectivity", waits.What);
        Assert.Contains("connectivity", ended.Result.Settings!);

        await StartAsync(fixture, waiting.PrivateKey, new ChangeRequest(null, Continues: ended.Id));

        Assert.AreEqual("Show the weather of Vienna", agent.Last.Handed.Message, "carrying on needs nothing typed again");
        Assert.AreEqual(AgentContinuationKind.Unblocked, agent.Last.Handed.Continues!.Kind);

        // waiting is told apart from working, and why
        var queue = await fixture.CreateLambdaAsync("queue");

        await StartAsync(fixture, queue.PrivateKey, new ChangeRequest("Add a page"));

        var run = agent.Last;

        run.Queue(3);

        var queued = await AgentCalls.UntilAsync(() => AgentCalls.StateAsync(fixture, queue.PrivateKey), s => s.Job?.Wait?.Position == 3);

        Assert.AreEqual("queued", queued.Job!.State);
        Assert.AreEqual("queue", queued.Job.Wait!.Reason);

        run.Start();
        run.Wait(AgentWaitReason.RateLimited, DateTimeOffset.UtcNow.AddMinutes(2));

        var held = await AgentCalls.UntilAsync(() => AgentCalls.StateAsync(fixture, queue.PrivateKey), s => s.Job?.Wait?.Reason == "rate-limited");

        Assert.AreEqual("running", held.Job!.State, "begun, and held up");
        Assert.IsNotNull(held.Job.Wait!.Until);

        run.Start();

        await AgentCalls.UntilAsync(() => AgentCalls.StateAsync(fixture, queue.PrivateKey), s => s.Job is { State: "running", Wait: null });
    }

    #endregion

    #region Files

    [TestMethod]
    public async Task FilesAreTakenWithAMessageHandedBackAndNeverRunOnTheSite()
    {
        var agent = new FakeAgentProvider();
        await using var fixture = await WithAgentAsync(agent);

        // a deleted lambda takes its runs and their files along - the first
        // thing here, so nothing else is in the records yet
        var deleted = await fixture.CreateLambdaAsync("deleted");

        var note = await AttachAsync(fixture, "note.txt", "text/plain", Encoding.UTF8.GetBytes("hi"));

        await StartAsync(fixture, deleted.PrivateKey, new ChangeRequest("Use this", Attachments: [note.Id]));

        agent.Last.End(AgentEnding.Completed, "Done.");

        await AgentCalls.EndedAsync(fixture, deleted.PrivateKey);

        using (await fixture.SendAsync(HttpMethod.Delete, $"/api/v1/lambdas/{deleted.PrivateKey}")) { }

        await using (var database = await fixture.Platform.Services.GetRequiredService<IDbContextFactory<LambdaDbContext>>().CreateDbContextAsync())
        {
            Assert.IsFalse(await database.AgentRuns.AnyAsync(), "what its owner asked is gone with it");
            Assert.IsFalse(await database.AgentFiles.AnyAsync());
        }

        using (var gone = await fixture.GetAsync($"/api/v1/attachments/{note.Id}"))
        {
            Assert.AreEqual(HttpStatusCode.NotFound, gone.StatusCode);
        }

        // attachments are kept, offered later and put into the app by reference
        Assert.AreEqual(3, (await OfferAsync(fixture)).Attachments!.MaxCount, "the page says what it takes before anything is sent");

        var lambda = await fixture.CreateLambdaAsync("logo");

        var picture = Png();

        var logo = await AttachAsync(fixture, "logo.png", "image/png", picture);

        await StartAsync(fixture, lambda.PrivateKey, new ChangeRequest("Use this logo", Attachments: [logo.Id]));

        var run = agent.Last;

        var handed = run.Handed.Attachments.Single();

        Assert.AreEqual("logo.png", handed.Name);
        Assert.IsFalse(handed.Earlier);
        Assert.AreEqual($"attachments/{logo.Id}", handed.Path);

        // the agent sees the picture through the platform, as a client
        using (var read = await RawToolAsync(fixture, "read_attachment", new JsonObject { ["attachment"] = logo.Id }, run.Credential))
        {
            var content = JsonNode.Parse(await read.Content.ReadAsStringAsync())!["result"]!["content"]!.AsArray();

            Assert.AreEqual("image", content[0]!["type"]!.GetValue<string>(), "a picture the model sees");
        }

        // and puts it into the app by its id, without carrying its bytes
        await AgentCalls.ToolAsync(fixture, "change_code", new JsonObject
        {
            ["privateKey"] = lambda.PrivateKey,
            ["files"] = new JsonArray(new JsonObject { ["name"] = "resources/web/logo.png", ["attachment"] = logo.Id })
        }, run.Credential);

        using (var version = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}/versions/2"))
        {
            var saved = JsonNode.Parse(await version.Content.ReadAsStringAsync())!["files"]!.AsArray().Single(f => f!["name"]!.GetValue<string>() == "resources/web/logo.png")!;

            Assert.AreEqual("base64", saved["encoding"]!.GetValue<string>());
            CollectionAssert.AreEqual(picture, Convert.FromBase64String(saved["code"]!.GetValue<string>()), "byte for byte");
        }

        run.End(AgentEnding.Completed);

        await AgentCalls.EndedAsync(fixture, lambda.PrivateKey);

        await StartAsync(fixture, lambda.PrivateKey, new ChangeRequest("Make the logo from before bigger"));

        var earlier = agent.Last.Handed.Attachments.Single();

        Assert.AreEqual(logo.Id, earlier.Id, "a later message can refer to it");
        Assert.IsTrue(earlier.Earlier);
        Assert.AreEqual("logo.png", agent.Last.Handed.Conversation.Last().Attachments!.Single());

        // an attachment is served to be shown or saved, never run
        var page = await AttachAsync(fixture, "evil.html", "text/html", Encoding.UTF8.GetBytes("<script>alert(1)</script>"));

        using (var served = await fixture.GetAsync($"/api/v1/attachments/{page.Id}"))
        {
            Assert.AreEqual("application/octet-stream", served.Content.Headers.ContentType!.MediaType, "never a page of this site");
            Assert.AreEqual("attachment", Disposition(served));
            Assert.Contains("sandbox", served.Headers.GetValues("Content-Security-Policy").Single());
            Assert.AreEqual("nosniff", served.Headers.GetValues("X-Content-Type-Options").Single());
        }

        using (var shown = await fixture.GetAsync($"/api/v1/attachments/{logo.Id}"))
        {
            Assert.AreEqual("image/png", shown.Content.Headers.ContentType!.MediaType, "a picture is shown");
        }

        using (var typed = await RawAttachAsync(fixture, "notes.exe", "application/x-msdownload", [1, 2, 3]))
        {
            Assert.AreEqual(HttpStatusCode.UnsupportedMediaType, typed.StatusCode, "what the agent does not take is not taken");
        }

        // files the agent hands back are kept with the run
        var recipe = await BuildAsync(fixture, new BuildRequest("A recipe card"));

        const string poster = "<svg xmlns=\"http://www.w3.org/2000/svg\"><script>alert(1)</script></svg>";

        agent.Last.Start().Return("poster.svg", "image/svg+xml", Encoding.UTF8.GetBytes(poster), "A poster to print");

        // the file is kept before its step is told, which is what pushes the pages
        var progress = await AgentCalls.UntilAsync(() => AgentCalls.BuildAsync(fixture, recipe), b => b.Files is { Count: 1 } && b.Steps.Count > 0);

        var file = progress.Files!.Single();

        Assert.AreEqual("poster.svg", file.Name);
        Assert.AreEqual("A poster to print", file.Description);
        Assert.AreEqual("file", progress.Steps.Last().Kind, "and said as a step");

        using (var returned = await fixture.GetAsync($"/api/v1/attachments/{file.Id}"))
        {
            Assert.AreEqual(poster, await returned.Content.ReadAsStringAsync());
            Assert.AreEqual("application/octet-stream", returned.Content.Headers.ContentType!.MediaType, "saved, never drawn by the browser on the site's origin");
            Assert.AreEqual("attachment", Disposition(returned));
            Assert.Contains("sandbox", returned.Headers.GetValues("Content-Security-Policy").Single());
        }

        // a run the agent did not take costs nothing and leaves nothing
        var other = await AttachAsync(fixture, "other.txt", "text/plain", Encoding.UTF8.GetBytes("hi"));

        var left = (await AgentCalls.StateAsync(fixture, lambda.PrivateKey)).Left;

        agent.Refuse = AgentRefusal.Busy;

        using (var refused = await fixture.SendAsync(HttpMethod.Post, "/api/v1/builds", new BuildRequest("A quiz", Attachments: [other.Id])))
        {
            Assert.AreEqual(HttpStatusCode.ServiceUnavailable, refused.StatusCode);
        }

        Assert.AreEqual(left, (await AgentCalls.StateAsync(fixture, lambda.PrivateKey)).Left, "the allowance was given back");

        agent.Refuse = null;

        await BuildAsync(fixture, new BuildRequest("A quiz", Attachments: [other.Id]));

        Assert.AreEqual(other.Id, agent.Last.Handed.Attachments.Single().Id, "and so was the file");
    }

    [TestMethod]
    public async Task WhatTheAgentDoesNotTakeIsNeitherOfferedNorTaken()
    {
        var agent = new FakeAgentProvider { Capabilities = FakeAgentProvider.Everything with { Attachments = null, ReturnsFiles = false, Asks = false } };
        await using var fixture = await WithAgentAsync(agent);

        var offer = await OfferAsync(fixture);

        Assert.IsNull(offer.Attachments, "no button for files");
        Assert.IsFalse(offer.Asks);

        using var upload = await RawAttachAsync(fixture, "logo.png", "image/png", Png());

        Assert.AreEqual(HttpStatusCode.NotFound, upload.StatusCode);
    }

    #endregion

    #region Following

    [TestMethod]
    public async Task ARunIsFollowedByOneServerPushedToThePageAndStoppedAtOnce()
    {
        var agent = new FakeAgentProvider();
        await using var fixture = await WithAgentAsync(agent);

        // one server of an installation follows a run, and another takes over once its claim lapsed
        var lambda = await fixture.CreateLambdaAsync("claimed");

        var started = await StartAsync(fixture, lambda.PrivateKey, new ChangeRequest("Add a page"));

        var records = fixture.Platform.Services.GetRequiredService<AgentRunRecords>();

        await AgentCalls.UntilAsync(async () => (await records.GetAsync(started.Job!.Id))!.Follower, f => f != null, "the server to claim the run");

        Assert.IsFalse(await records.ClaimAsync(started.Job!.Id, "another-server", DateTime.UtcNow + AgentFollower.Lease), "a second server finds it followed");

        // its server went away without letting go
        await records.UpdateAsync(started.Job.Id, r => r.FollowerUntil = DateTime.UtcNow.AddSeconds(-1));

        Assert.IsTrue(await records.ClaimAsync(started.Job.Id, "another-server", DateTime.UtcNow + AgentFollower.Lease));

        // a stopped run that only waited ends at once, and the agent is told
        var stopping = await fixture.CreateLambdaAsync("stopped");

        await StartAsync(fixture, stopping.PrivateKey, new ChangeRequest("Add a page"));

        using (var stopped = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{stopping.PrivateKey}/agent/stop"))
        {
            Assert.AreEqual("cancelled", (await stopped.GetContentAsync<AgentState>()).Job!.State);
        }

        Assert.IsTrue(agent.Last.Cancelled, "and the agent was told");

        // a run is pushed to the page as it changes
        var id = await BuildAsync(fixture, new BuildRequest("A pub quiz"));

        var quiz = agent.Run(id);

        using var request = fixture.Host.GetRequest($"/api/v1/builds/{id}/events");

        // read as it comes, as a browser's EventSource does
        using var client = new HttpClient { Timeout = Timeout.InfiniteTimeSpan };

        using var response = await client.SendAsync(request, HttpCompletionOption.ResponseHeadersRead);

        Assert.AreEqual("text/event-stream", response.Content.Headers.ContentType!.MediaType);

        await using var stream = await response.Content.ReadAsStreamAsync();

        using var reader = new StreamReader(stream);

        var first = await NextEventAsync(reader);

        Assert.AreEqual("queued", first!["state"]!.GetValue<string>(), "the state at once");

        quiz.Start().Say("Ich lege das Quiz an.");

        JsonNode? said;

        do
        {
            said = await NextEventAsync(reader);
        }
        while (said!["steps"]!.AsArray().Count == 0);

        Assert.AreEqual("Ich lege das Quiz an.", said["steps"]![0]!["text"]!.GetValue<string>(), "and pushed as it happens");

        quiz.End(AgentEnding.Declined, "Das ist keine App.");

        JsonNode? ended;

        do
        {
            ended = await NextEventAsync(reader);
        }
        while (ended != null && ended["state"]!.GetValue<string>() == "running");

        Assert.AreEqual("failed", ended!["state"]!.GetValue<string>());
        Assert.IsTrue(ended["result"]!["declined"]!.GetValue<bool>());

        Assert.IsNull(await NextEventAsync(reader), "and the stream ends with the build");
    }

    [TestMethod]
    public async Task ARunGoesOnBeingFollowedAfterTheServerRestarted()
    {
        var directory = Path.Combine(Path.GetTempPath(), "genhttp-lambda-tests", Guid.NewGuid().ToString("n"));

        var agent = new FakeAgentProvider();

        string privateKey;

        await using (var first = await WithAgentAsync(agent, directory: directory))
        {
            privateKey = (await first.CreateLambdaAsync("restart")).PrivateKey;

            await StartAsync(first, privateKey, new ChangeRequest("Add a page"));

            agent.Last.Start().Say("Ich lese die App.");

            await AgentCalls.UntilAsync(() => AgentCalls.StateAsync(first, privateKey), s => s.Job!.Steps.Count == 1);
        }

        SqliteConnection.ClearAllPools();

        // what happened while the server was away is told once it is back
        agent.Last.Say("Ich baue die Seite.").End(AgentEnding.Completed, "Die Seite ist da.");

        await using var second = await WithAgentAsync(agent, directory: directory);

        var ended = await AgentCalls.EndedAsync(second, privateKey);

        Assert.AreEqual("Die Seite ist da.", ended.Job!.Result!.Summary);
        CollectionAssert.AreEqual(new[] { "Ich lese die App.", "Ich baue die Seite." }, ended.Job.Steps.Select(s => s.Text).ToArray(), "each told once");
    }

    #endregion

    #region The operator

    [TestMethod]
    public async Task TheOperatorReadsTheRunsAndHowTheAgentWasUsedNeverWhatItWasAskedForThere()
    {
        var agent = new FakeAgentProvider();
        await using var fixture = await WithAgentAsync(agent);

        var lambda = await fixture.CreateLambdaAsync("counted");

        await StartAsync(fixture, lambda.PrivateKey, new ChangeRequest("Add a page", Options: new Dictionary<string, string> { ["tone"] = "warm" }));
        agent.Last.Start().End(AgentEnding.Completed, "Done.");
        await AgentCalls.EndedAsync(fixture, lambda.PrivateKey);

        var note = await AttachAsync(fixture, "menu.txt", "text/plain", Encoding.UTF8.GetBytes("Soup"));

        var menu = await BuildAsync(fixture, new BuildRequest("A menu for my cafe", Attachments: [note.Id]));

        agent.Last.Spend(1200, 300, 0.25m);

        var runs = await AgentCalls.UntilAsync(async () => await (await fixture.SendAsOperatorAsync(HttpMethod.Get, "/api/v1/admin/agent/runs")).GetContentAsync<List<RunListing>>(),
                                               listed => listed.Any(r => r.InputTokens == 1200));

        var run = runs.Single(r => r.Kind == "build");

        Assert.StartsWith(run.Ref, menu, "named by the start of its id, never the whole");

        Assert.AreEqual("A menu for my cafe", run.Prompt, "as the log has it");
        Assert.AreEqual("menu.txt", run.Attachments.Single().Name, "and what was attached, to open as the prompt is read");
        Assert.AreEqual(0.25, run.Cost);

        using var response = await fixture.SendAsOperatorAsync(HttpMethod.Get, "/api/v1/admin/agent/usage?days=7");

        var usage = await response.GetContentAsync<AgentUsageSummary>();

        Assert.AreEqual(2, usage.Runs);
        Assert.AreEqual(1, usage.Builds);
        Assert.AreEqual(1, usage.Options.Single(o => o.Option == "tone").Values.Single(v => v.Value == "warm").Runs);
        Assert.AreEqual(2, usage.Options.Single(o => o.Option == "engine").Values.Single(v => v.Value == "swift").Runs);

        Assert.DoesNotContain("Add a page", await response.Content.ReadAsStringAsync(), "the usage is counted by option and time, never by what was asked");
    }

    #endregion

    #region Helpers

    private static Task<LambdaFixture> WithAgentAsync(FakeAgentProvider agent, string? password = null, int perDay = 20, string? directory = null)
        => LambdaFixture.CreateWithAgentAsync(agent, o => o with
        {
            AgentPassword = password,
            AgentBuildsPerDay = perDay,
            AdminToken = LambdaFixture.OperatorToken,
            DataDirectory = directory ?? o.DataDirectory
        });

    private static async Task<AgentOffer> OfferAsync(LambdaFixture fixture)
    {
        using var response = await fixture.GetAsync("/api/v1/system");

        var platform = JsonNode.Parse(await response.Content.ReadAsStringAsync())!;

        return platform["build"]!["offer"].Deserialize<AgentOffer>(new JsonSerializerOptions(JsonSerializerDefaults.Web))!;
    }

    private static async Task<AgentState> StartAsync(LambdaFixture fixture, string privateKey, ChangeRequest request)
    {
        using var response = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{privateKey}/agent/start", request);

        Assert.AreEqual(HttpStatusCode.Accepted, response.StatusCode, await response.Content.ReadAsStringAsync());

        return await response.GetContentAsync<AgentState>();
    }

    private static async Task<string> BuildAsync(LambdaFixture fixture, BuildRequest request)
    {
        using var response = await fixture.SendAsync(HttpMethod.Post, "/api/v1/builds", request);

        Assert.AreEqual(HttpStatusCode.Accepted, response.StatusCode, await response.Content.ReadAsStringAsync());

        return (await response.GetContentAsync<BuildStarted>()).Id;
    }

    private static async Task<string> CreateFeatureAsync(LambdaFixture fixture, string privateKey, string name, string credential)
    {
        var feature = await AgentCalls.ToolAsync(fixture, "create_feature", new JsonObject { ["privateKey"] = privateKey, ["name"] = name }, credential);

        return feature["feature"]!["feature"]!.GetValue<string>();
    }

    private static async Task<HttpResponseMessage> AsRunAsync(LambdaFixture fixture, HttpMethod method, string path, string credential, HttpContent? content = null)
    {
        using var request = fixture.Host.GetRequest(path, method);

        request.Headers.Add(IAgentService.CredentialHeader, credential);
        request.Content = content;

        return await fixture.Host.GetResponseAsync(request);
    }

    private static async Task<HttpResponseMessage> RawAttachAsync(LambdaFixture fixture, string name, string type, byte[] content)
    {
        using var request = fixture.Host.GetRequest($"/api/v1/attachments?name={Uri.EscapeDataString(name)}&type={Uri.EscapeDataString(type)}", HttpMethod.Post);

        request.Content = new ByteArrayContent(content);
        request.Content.Headers.ContentType = new MediaTypeHeaderValue("application/octet-stream");

        return await fixture.Host.GetResponseAsync(request);
    }

    private static async Task<RunFile> AttachAsync(LambdaFixture fixture, string name, string type, byte[] content)
    {
        using var response = await RawAttachAsync(fixture, name, type, content);

        Assert.AreEqual(HttpStatusCode.Created, response.StatusCode, await response.Content.ReadAsStringAsync());

        return await response.GetContentAsync<RunFile>();
    }

    private static async Task<HttpResponseMessage> RawToolAsync(LambdaFixture fixture, string tool, JsonObject arguments, string credential)
    {
        var request = fixture.Host.GetRequest("/mcp", HttpMethod.Post);

        request.Headers.Add("Accept", "application/json, text/event-stream");
        request.Headers.Add(IAgentService.CredentialHeader, credential);

        request.Content = new StringContent(new JsonObject
        {
            ["jsonrpc"] = "2.0", ["id"] = 1, ["method"] = "tools/call",
            ["params"] = new JsonObject { ["name"] = tool, ["arguments"] = arguments }
        }.ToJsonString(), Encoding.UTF8, "application/json");

        return await fixture.Host.GetResponseAsync(request);
    }

    private static string Disposition(HttpResponseMessage response)
        => response.Content.Headers.ContentDisposition?.DispositionType ?? response.Headers.GetValues("Content-Disposition").First().Split(';')[0];

    /// <summary>The data of the next event of a stream, or nothing once it ended.</summary>
    private static async Task<JsonNode?> NextEventAsync(StreamReader reader)
    {
        using var timeout = new CancellationTokenSource(TimeSpan.FromSeconds(15));

        while (await reader.ReadLineAsync(timeout.Token) is { } line)
        {
            if (line.StartsWith("data:", StringComparison.Ordinal))
            {
                return JsonNode.Parse(line[5..].Trim());
            }
        }

        return null;
    }

    /// <summary>The smallest PNG there is: one transparent pixel.</summary>
    internal static byte[] Png() => Convert.FromBase64String("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==");

    #endregion

}
