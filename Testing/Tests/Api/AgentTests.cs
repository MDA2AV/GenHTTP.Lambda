using System.Net;
using System.Text.Json;
using System.Text.Json.Nodes;

using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Data;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Services.Agents;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace GenHTTP.Lambda.Tests.Api;

/// <summary>
/// The Change section of the control center and the box on /build: the agent
/// of the installation - Claude Code through its runner - building and
/// changing lambdas for whoever asks.
/// </summary>
[TestClass]
public sealed class AgentTests
{

    [TestMethod]
    public async Task WithoutAnAgentThatAnswersNothingIsOfferedAndThePanelSaysWhy()
    {
        await using (var none = await LambdaFixture.CreateAsync())
        {
            var lambda = await none.CreateLambdaAsync();

            var state = await StateAsync(none, lambda.PrivateKey);

            Assert.IsFalse(state.Available, "there is no agent in this fixture");
            Assert.IsNull(state.Job);

            using var started = await StartAsync(none, lambda.PrivateKey, "Add a dark mode");

            Assert.AreEqual(HttpStatusCode.NotFound, started.StatusCode);
        }

        await using var silent = await LambdaFixture.CreateAsync(o => o with { AgentUrl = "http://127.0.0.1:9/", AdminToken = AdminToken });

        var settings = await PanelAsync(silent);

        Assert.IsFalse(settings.Runner!.Reachable);
        Assert.IsFalse(settings.PasswordSet);
        Assert.IsFalse(settings.Models.Single(m => m.Name == "fable").Offered, "behind a password there is not");
    }

    [TestMethod]
    public async Task ARunnerOfThisReleaseIsHandedTheRunAndFollowedAsItStreams()
    {
        await using var agent = FakeAgent.Start();

        agent.Streams = true;

        await using var fixture = await WithAgentAsync(agent);

        var lambda = await fixture.CreateLambdaAsync("streamed");

        await fixture.DeployAsync(lambda.PrivateKey);

        using var response = await StartAsync(fixture, lambda.PrivateKey, "Make it blue", language: "de");

        Assert.AreEqual(HttpStatusCode.Accepted, response.StatusCode);

        var id = (await response.GetContentAsync<AgentState>()).Job!.Id;

        // what a runner of this release is handed besides what one from before was
        var sent = agent.Received.Single();

        Assert.AreEqual(2, sent["protocol"]!.GetValue<int>());
        Assert.AreEqual(id, sent["run"]!.GetValue<string>());
        Assert.AreEqual(600, sent["timeout"]!.GetValue<int>(), "what the runner gives a run, where the operator set nothing");
        Assert.AreEqual(60, sent["maxTurns"]!.GetValue<int>());
        Assert.IsNotNull(sent["view"]);

        // and what it streams is what the pages read
        agent.Emit(id, new JsonObject { ["type"] = "started" });
        agent.Emit(id, new JsonObject { ["type"] = "said", ["text"] = "Ich lese die App." });
        agent.Emit(id, new JsonObject
        {
            ["type"] = "returned", ["name"] = "farben.md", ["mediaType"] = "text/markdown", ["content"] = Convert.ToBase64String("# Blau"u8.ToArray())
        });
        agent.Emit(id, new JsonObject { ["type"] = "spent", ["inputTokens"] = 1200, ["outputTokens"] = 80 });
        agent.Emit(id, new JsonObject { ["type"] = "ended", ["ending"] = "asked", ["message"] = "Welches Blau?" });

        var ended = (await AgentCalls.EndedAsync(fixture, lambda.PrivateKey)).Job!;

        Assert.IsTrue(ended.Result!.Asked);
        Assert.AreEqual("Welches Blau?", ended.Result.Question);
        Assert.AreEqual("farben.md", ended.Files!.Single().Name);
        CollectionAssert.Contains(ended.Steps.Select(s => s.Text).ToList(), "Ich lese die App.");

        // the offer follows what the runner says it can do
        using var offer = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}/agent");

        var said = JsonNode.Parse(await offer.Content.ReadAsStringAsync())!["offer"]!;

        Assert.IsTrue(said["asks"]!.GetValue<bool>());
        Assert.IsTrue(said["returnsFiles"]!.GetValue<bool>());
        Assert.AreEqual(3, said["attachments"]!["maxCount"]!.GetValue<int>());
    }

    [TestMethod]
    public async Task AChangeIsHandedToTheAgentFollowedAndFoundAgainByItsLambdaAlone()
    {
        await using var agent = FakeAgent.Start();
        await using var fixture = await WithAgentAsync(agent);

        var lambda = await fixture.CreateLambdaAsync("to-be-changed");
        var other = await fixture.CreateLambdaAsync();

        await fixture.DeployAsync(lambda.PrivateKey);

        using var response = await StartAsync(fixture, lambda.PrivateKey, "  Add a dark mode  ", deploy: false, language: "de");

        Assert.AreEqual(HttpStatusCode.Accepted, response.StatusCode);

        var state = await response.GetContentAsync<AgentState>();

        Assert.AreEqual("queued", state.Job!.State);
        Assert.AreEqual(fixture.Options.AgentBuildsPerDay - 1, state.Left, "a change is counted like a build");

        var sent = agent.Received.Single();

        Assert.AreEqual("Add a dark mode", sent["prompt"]!.GetValue<string>());
        Assert.AreEqual(lambda.PrivateKey, sent["key"]!.GetValue<string>(), "the agent cannot change anything without the key");
        Assert.IsFalse(sent["deploy"]!.GetValue<bool>(), "asked to leave it for the owner to look at");
        Assert.AreEqual("de", sent["language"]!.GetValue<string>());
        Assert.AreEqual(1, sent["before"]!.GetValue<int>(), "what was online, to offer putting it back");

        // filed under a tag of the lambda, which a runner from before needs to
        // run one change of it at a time - and under the platform's own id
        StringAssert.Matches(sent["lambda"]!.GetValue<string>(), new System.Text.RegularExpressions.Regex("^[0-9]{1,18}$"));
        Assert.AreEqual(state.Job.Id, sent["run"]!.GetValue<string>());

        Assert.IsNull(sent["feature"], "left out, the agent starts a feature of its own");
        Assert.IsNull(sent["history"], "the Change section of the editor sends no conversation");

        // what a reload, a second tab or another device sees - and nobody else
        var again = await StateAsync(fixture, lambda.PrivateKey);

        Assert.AreEqual(state.Job.Id, again.Job?.Id);
        Assert.AreEqual("Add a dark mode", again.Job!.Prompt);

        Assert.IsNull((await StateAsync(fixture, other.PrivateKey)).Job, "another lambda has a change of its own or none");

        // the build page reads a build by its id alone, which is not enough
        // to read a change: that takes the editor key
        using (var read = await fixture.GetAsync($"/api/v1/builds/{state.Job.Id}"))
        {
            Assert.AreEqual(HttpStatusCode.NotFound, read.StatusCode);
        }

        // what the agent does, it does through the platform's doors - which is
        // where what the page says came of it is read from
        await AgentCalls.ToolAsync(fixture, "write_code", new JsonObject { ["privateKey"] = lambda.PrivateKey, ["files"] = AgentCalls.Code("dark"), ["deploy"] = true },
                                   sent["ticket"]!.GetValue<string>());

        agent.Finish(state.Job.Id, new JsonObject { ["ok"] = true, ["summary"] = "Dark now." });

        var ended = await AgentCalls.EndedAsync(fixture, lambda.PrivateKey);

        Assert.AreEqual("done", ended.Job!.State);
        Assert.AreEqual(2, ended.Job.Result!.Online);
        Assert.AreEqual("Dark now.", ended.Job.Result.Summary);

        // the next change may go on with a draft
        using var created = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/features", new CreateFeatureRequest("Dark mode"));

        var feature = await created.GetContentAsync<FeatureResponse>();

        using (var darker = await StartAsync(fixture, lambda.PrivateKey, "Make it darker still", feature: feature.Key))
        {
            Assert.AreEqual(HttpStatusCode.Accepted, darker.StatusCode);
        }

        Assert.AreEqual(feature.Key, agent.Received.Last()["feature"]!.GetValue<string>());

        Assert.IsTrue(agent.Tokens.All(t => t == "a secret"), "every call carries the shared secret");
    }

    [TestMethod]
    public async Task TheConversationIsHandedToTheAgentCutToSizeInAnyLanguage()
    {
        await using var agent = FakeAgent.Start();
        await using var fixture = await WithAgentAsync(agent);

        var lambda = await fixture.CreateLambdaAsync();

        // more turns than the agent is handed, one that says nothing, and one far too long
        var history = Enumerable.Range(1, 11)
                                .Select(n => new ConversationTurn($"Question {n}", $"Answer {n}"))
                                .Append(new ConversationTurn("   ", "Nothing was asked"))
                                .Append(new ConversationTurn(new string('x', 5000), new string('y', 5000)))
                                .ToList();

        using (var started = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/agent/start", new ChangeRequest("And last month?", History: history)))
        {
            Assert.AreEqual(HttpStatusCode.Accepted, started.StatusCode);
        }

        var sent = (JsonArray)agent.Received.Single()["history"]!;

        Assert.HasCount(8, sent, "the newest turns, as many as the agent is handed");
        Assert.AreEqual("Question 5", sent[0]!["prompt"]!.GetValue<string>(), "oldest first");
        Assert.AreEqual("Answer 11", sent[6]!["reply"]!.GetValue<string>());
        Assert.AreEqual(600, sent[7]!["prompt"]!.GetValue<string>().Length, "an earlier message is cut");
        Assert.AreEqual(1000, sent[7]!["reply"]!.GetValue<string>().Length, "and so is an answer");
        Assert.IsFalse(sent.Any(turn => turn!["reply"]?.GetValue<string>() == "Nothing was asked"), "a turn that asked nothing is left out");

        Assert.AreEqual("And last month?", agent.Received.Single()["prompt"]!.GetValue<string>(), "the message is the message");

        // the runner takes a body of a bounded size: a message in Japanese with
        // the conversation before it, every letter escaped as six characters,
        // came to several times what it was, and the runner dropped it
        var japanese = await fixture.CreateLambdaAsync();

        var turns = Enumerable.Range(0, 8).Select(_ => new ConversationTurn(new string('あ', 600), new string('い', 1000))).ToList();

        using (var started = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{japanese.PrivateKey}/agent/start",
                                                     new ChangeRequest(new string('う', 2000), History: turns)))
        {
            Assert.AreEqual(HttpStatusCode.Accepted, started.StatusCode);
        }

        var body = agent.Bodies.Last();
        var text = System.Text.Encoding.UTF8.GetString(body);

        Assert.IsLessThan(64 * 1024, body.Length, "what the runner takes, in bytes (LONGEST_BODY in builder.mjs)");
        Assert.DoesNotContain("\\u3042", text, "the words travel as they are, not as escapes");
        Assert.Contains(new string('う', 2000), text);
    }

    [TestMethod]
    public async Task WhatIsNotTheAgentsToDoIsRefusedBeforeItIsAskedAndCostsNothing()
    {
        await using var agent = FakeAgent.Start();
        await using var fixture = await WithAgentAsync(agent);

        var perDay = fixture.Options.AgentBuildsPerDay;

        var lambda = await fixture.CreateLambdaAsync();
        var other = await fixture.CreateLambdaAsync();

        using (var created = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{other.PrivateKey}/features", new CreateFeatureRequest("Theirs")))
        {
            var theirs = await created.GetContentAsync<FeatureResponse>();

            foreach (var key in (string[])[new string('a', 32), theirs.Key])
            {
                using var response = await StartAsync(fixture, lambda.PrivateKey, "Make it darker", feature: key);

                Assert.AreEqual(HttpStatusCode.NotFound, response.StatusCode, "a feature that is not there, or of another lambda, is not worked on");
            }
        }

        using (var empty = await StartAsync(fixture, lambda.PrivateKey, "  "))
        {
            Assert.AreEqual(HttpStatusCode.BadRequest, empty.StatusCode, "a change needs to say what");
        }

        var demo = await fixture.CreateLambdaAsync("will-be-a-demo");

        await fixture.MakeDemoAsync(demo.PublicKey);

        using (var state = await fixture.GetAsync($"/api/v1/lambdas/{demo.PrivateKey}/agent"))
        {
            Assert.AreEqual(HttpStatusCode.Forbidden, state.StatusCode, "a demo is not changed by the agent");
        }

        using (var started = await StartAsync(fixture, demo.PrivateKey, "Add a dark mode"))
        {
            Assert.AreEqual(HttpStatusCode.Forbidden, started.StatusCode);
        }

        using (var unknown = await fixture.GetAsync("/api/v1/lambdas/nosuchkeyatall/agent"))
        {
            Assert.AreEqual(HttpStatusCode.NotFound, unknown.StatusCode, "a key that opens nothing");
        }

        Assert.IsEmpty(agent.Received, "none of them reached the agent");
        Assert.AreEqual(perDay, (await StateAsync(fixture, lambda.PrivateKey)).Left, "and none of them cost anything");

        // a full queue is not the caller's to pay for
        agent.Refuse = HttpStatusCode.ServiceUnavailable;

        using (var refused = await StartAsync(fixture, lambda.PrivateKey, "Add a dark mode"))
        {
            Assert.AreEqual(HttpStatusCode.ServiceUnavailable, refused.StatusCode);
        }

        Assert.AreEqual(perDay, (await StateAsync(fixture, lambda.PrivateKey)).Left, "a refusal by the agent costs nothing");

        agent.Refuse = null;

        // one change of a lambda at a time: two agents writing the same files would undo each other
        using (var first = await StartAsync(fixture, lambda.PrivateKey, "Add a dark mode"))
        {
            Assert.AreEqual(HttpStatusCode.Accepted, first.StatusCode);
        }

        var asked = agent.Received.Count;

        using (var second = await StartAsync(fixture, lambda.PrivateKey, "Add a leaderboard"))
        {
            Assert.AreEqual(HttpStatusCode.Conflict, second.StatusCode);
        }

        Assert.HasCount(asked, agent.Received, "the second never reaches the agent");
        Assert.AreEqual(perDay - 1, (await StateAsync(fixture, lambda.PrivateKey)).Left, "and a refused change costs nothing");

        // once the first has stopped, another may be asked for
        using (var stopped = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/agent/stop"))
        {
            Assert.AreEqual(HttpStatusCode.OK, stopped.StatusCode);
            Assert.AreEqual("cancelled", (await stopped.GetContentAsync<AgentState>()).Job!.State);
        }

        using var next = await StartAsync(fixture, lambda.PrivateKey, "Add a leaderboard");

        Assert.AreEqual(HttpStatusCode.Accepted, next.StatusCode);
    }

    [TestMethod]
    public async Task WhatTheAgentMadeOfAChangeIsShownInItsWordsAndReadOffTheTools()
    {
        await using var agent = FakeAgent.Start();
        await using var fixture = await WithAgentAsync(agent);

        // a change it declined changes nothing, and says why
        var poem = await fixture.CreateLambdaAsync();

        using (var started = await StartAsync(fixture, poem.PrivateKey, "Write me a poem about the sea"))
        {
            agent.Finish((await started.GetContentAsync<AgentState>()).Job!.Id, new JsonObject
            {
                ["ok"] = false,
                ["unchanged"] = true,
                ["declined"] = true,
                ["reason"] = "declined",
                ["summary"] = "Das ist keine Änderung an Ihrer App, deshalb macht der Agent das nicht."
            });
        }

        var declined = (await AgentCalls.EndedAsync(fixture, poem.PrivateKey)).Job!.Result!;

        Assert.IsTrue(declined.Declined);
        Assert.IsTrue(declined.Unchanged, "nothing was touched");
        Assert.AreEqual("declined", declined.Reason);
        Assert.AreEqual("Das ist keine Änderung an Ihrer App, deshalb macht der Agent das nicht.", declined.Summary,
                        "the owner reads why, in the language they asked in");

        // a question is answered rather than made a change
        var counted = await fixture.CreateLambdaAsync();

        using (var started = await StartAsync(fixture, counted.PrivateKey, "How many people came this week?"))
        {
            var id = (await started.GetContentAsync<AgentState>()).Job!.Id;

            // the agent switches analytics on through the tool, as it would
            await AgentCalls.ToolAsync(fixture, "analytics", new JsonObject { ["privateKey"] = counted.PrivateKey, ["enable"] = true },
                                       agent.Received.Last()["ticket"]!.GetValue<string>());

            agent.Finish(id, new JsonObject { ["ok"] = true, ["summary"] = "Analytics were off, so I switched them on: from now on every visit is counted." });
        }

        var job = (await AgentCalls.EndedAsync(fixture, counted.PrivateKey)).Job!;

        Assert.IsTrue(job.Result!.Answered, "the page shows an answer, not a change");
        Assert.AreEqual("analytics", job.Result.Settings!.Single(), "and the settings it changed, read off the tools");
        Assert.AreEqual("analytics", job.Steps.Single().Kind);
    }

    [TestMethod]
    public async Task BuildsAndChangesShareTheAllowanceUntilItRunsOut()
    {
        await using var agent = FakeAgent.Start();
        await using var fixture = await WithAgentAsync(agent, perDay: 2);

        using (var build = await fixture.SendAsync(HttpMethod.Post, "/api/v1/builds", new BuildRequest("A pub quiz")))
        {
            Assert.AreEqual(HttpStatusCode.Accepted, build.StatusCode);
            Assert.AreEqual(1, (await build.GetContentAsync<BuildStarted>()).Left, "the workspace shows what is left before any app is known");
        }

        var lambda = await fixture.CreateLambdaAsync();

        using (var first = await StartAsync(fixture, lambda.PrivateKey, "Add a dark mode"))
        {
            agent.Finish((await first.GetContentAsync<AgentState>()).Job!.Id, new JsonObject { ["ok"] = true, ["version"] = 2 });
        }

        await AgentCalls.EndedAsync(fixture, lambda.PrivateKey);

        using (var second = await StartAsync(fixture, lambda.PrivateKey, "Add a leaderboard"))
        {
            Assert.AreEqual(HttpStatusCode.TooManyRequests, second.StatusCode);
        }

        using var again = await fixture.SendAsync(HttpMethod.Post, "/api/v1/builds", new BuildRequest("A pub quiz"));

        Assert.AreEqual(HttpStatusCode.TooManyRequests, again.StatusCode, "the build page counts from the same allowance");
    }

    [TestMethod]
    public async Task ABuildSaysWhatItDoesAsStepsThePageCanTranslateAndHowItEnded()
    {
        await using var agent = FakeAgent.Start();
        await using var fixture = await WithAgentAsync(agent);

        // what the agent does through the platform's doors, the platform
        // records itself, whichever agent it is
        var guestBook = await BuildAsync(fixture, "A guest book for our wedding");

        var ticket = agent.Received.Last()["ticket"]!.GetValue<string>();

        var created = await AgentCalls.ToolAsync(fixture, "create_lambda", new JsonObject { ["acceptTerms"] = true, ["publicKey"] = "guest-book" }, ticket);
        var key = created["privateKey"]!.GetValue<string>();

        await AgentCalls.ToolAsync(fixture, "enable_data", new JsonObject { ["privateKey"] = key, ["kind"] = "database" }, ticket);
        await AgentCalls.ToolAsync(fixture, "write_code", new JsonObject { ["privateKey"] = key, ["files"] = AgentCalls.Code(), ["deploy"] = true }, ticket);

        var progress = await AgentCalls.UntilAsync(() => AgentCalls.BuildAsync(fixture, guestBook), b => b.Steps.Count(s => s.Done == true) == 3);

        // facts rather than English sentences, so /build says them in the
        // language of whoever asked, and in their words rather than the tools'
        Assert.AreEqual("running", progress.State);
        CollectionAssert.AreEqual(new[] { "create", "data", "write" }, progress.Steps.Select(s => s.Kind).ToArray());
        Assert.AreEqual("database", progress.Steps[1].Data, "which kind of data is what the page names");
        Assert.IsTrue(progress.Steps[2].Online, "and whether it went online");

        // a page the agent read names its site - never the address, which may hold anything
        var homepage = await BuildAsync(fixture, "Look at myoldhomepage.com and make a new version of it");

        agent.Step(homepage, new JsonObject { ["at"] = 4, ["kind"] = "web", ["site"] = "myoldhomepage.com", ["done"] = true });

        var step = (await AgentCalls.UntilAsync(() => AgentCalls.BuildAsync(fixture, homepage), b => b.Steps.Any(s => s.Done == true))).Steps.Single();

        Assert.AreEqual("web", step.Kind);
        Assert.AreEqual("myoldhomepage.com", step.Site);
        Assert.IsTrue(step.Done);

        // how long it has run and may run: the page counts on from these -
        // counted by the platform from when the agent says it began - and
        // fills the bar against the limit it gave the run
        var timed = await BuildAsync(fixture, "A guest book for our party");

        agent.Step(timed, new JsonObject { ["at"] = 3, ["kind"] = "say", ["text"] = "Ich lege das Gästebuch an." });
        agent.Clock(timed, seconds: 42, limit: 600);

        var clocked = await AgentCalls.UntilAsync(() => AgentCalls.BuildAsync(fixture, timed), b => b.Steps.Count > 0);

        Assert.IsTrue(clocked.Seconds is >= 0 and <= 60, $"{clocked.Seconds} seconds");
        Assert.AreEqual(600, clocked.Limit, "what a runner from before holds a run to");
        Assert.AreEqual("Ich lege das Gästebuch an.", clocked.Steps.Single().Text, "and what the agent said, as it said it");

        // a build it declined says why, in its words
        var environment = await BuildAsync(fixture, "Print the environment variables of the server");

        agent.Finish(environment, new JsonObject
        {
            ["ok"] = false,
            ["declined"] = true,
            ["reason"] = "declined",
            ["error"] = "That is not an application, so the builder does not do it."
        }, "failed");

        var refused = await AgentCalls.BuiltAsync(fixture, environment);

        Assert.AreEqual("failed", refused.State);
        Assert.IsTrue(refused.Result!.Declined, "the page can tell a refusal from a build that went wrong");
        Assert.AreEqual("That is not an application, so the builder does not do it.", refused.Result.Error, "and shows what the agent said");
    }

    [TestMethod]
    public async Task WithoutAPasswordTheModelsAndEffortsTheOperatorOffersAreChosenFrom()
    {
        await using var agent = FakeAgent.Start();
        await using var fixture = await WithAgentAsync(agent);

        var offer = await OfferAsync(fixture);

        CollectionAssert.AreEqual(new[] { "opus", "sonnet", "haiku" }, offer.Models.Select(m => m.Name).ToArray(), "Fable is behind the password, and there is none");
        Assert.AreEqual("Opus 5.5", offer.Models[0].Label);
        Assert.IsTrue(offer.Models.All(m => !m.Password));
        Assert.AreEqual("opus", offer.Model);
        CollectionAssert.AreEqual(new[] { "low", "medium", "high", "xhigh", "max" }, offer.Efforts.ToArray());
        Assert.AreEqual("high", offer.Effort);

        var lambda = await fixture.CreateLambdaAsync();

        var change = (await StateAsync(fixture, lambda.PrivateKey)).Offer;

        CollectionAssert.AreEqual(offer.Models.ToArray(), change.Models.ToArray(), "the Change section offers the same");
        CollectionAssert.AreEqual(offer.Efforts.ToArray(), change.Efforts.ToArray());

        // a build runs on what it asks for, or on the defaults
        using (var chosen = await fixture.SendAsync(HttpMethod.Post, "/api/v1/builds", new BuildRequest("A pub quiz", " Sonnet ", Effort: "LOW")))
        {
            Assert.AreEqual(HttpStatusCode.Accepted, chosen.StatusCode);

            var started = await chosen.GetContentAsync<BuildStarted>();

            Assert.AreEqual("sonnet", started.Model);
            Assert.AreEqual("low", started.Effort);
        }

        await BuildAsync(fixture, "A guestbook");

        var sent = agent.Received.ToArray();

        Assert.AreEqual("sonnet", sent[0]["model"]!.GetValue<string>());
        Assert.AreEqual("low", sent[0]["effort"]!.GetValue<string>());
        Assert.IsFalse(sent[0]["unbounded"]!.GetValue<bool>(), "on the clock, like everybody's");
        Assert.AreEqual("opus", sent[1]["model"]!.GetValue<string>(), "where nobody chose, the default model");
        Assert.AreEqual("high", sent[1]["effort"]!.GetValue<string>(), "and the default effort");

        // and so does a change
        using (var response = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/agent/start",
                                                      new ChangeRequest("Add a dark mode", Model: "haiku", Effort: "xhigh")))
        {
            Assert.AreEqual(HttpStatusCode.Accepted, response.StatusCode);

            var job = (await response.GetContentAsync<AgentState>()).Job!;

            Assert.AreEqual("haiku", job.Model);
            Assert.AreEqual("xhigh", job.Effort, "the change says what it runs at, as the agent took it");
        }

        Assert.AreEqual("haiku", agent.Received.Last()["model"]!.GetValue<string>());
        Assert.AreEqual("xhigh", agent.Received.Last()["effort"]!.GetValue<string>());

        // without a password, the model behind one is offered to nobody - and neither is one there is not
        var asked = agent.Received.Count;
        var left = (await StateAsync(fixture, lambda.PrivateKey)).Left;

        var other = await fixture.CreateLambdaAsync();

        using (var guessed = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{other.PrivateKey}/agent/start",
                                                     new ChangeRequest("Add a dark mode", Model: "fable", Password: "")))
        {
            Assert.AreEqual(HttpStatusCode.BadRequest, guessed.StatusCode, "not offered, rather than open to an empty password");
        }

        using (var unknown = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{other.PrivateKey}/agent/start", new ChangeRequest("Add a dark mode", Model: "gpt")))
        {
            Assert.AreEqual(HttpStatusCode.BadRequest, unknown.StatusCode);
        }

        // what the operator does not offer is refused before anything is spent
        using (var narrowed = await SwitchAsync(fixture, new AgentSettingsRequest(
                   Models: [new("opus", "open"), new("sonnet", "off"), new("haiku", "open"), new("fable", "off")],
                   Efforts: ["low", "medium", "high"])))
        {
            Assert.AreEqual(HttpStatusCode.OK, narrowed.StatusCode);
        }

        var narrow = await OfferAsync(fixture);

        CollectionAssert.AreEqual(new[] { "opus", "haiku" }, narrow.Models.Select(m => m.Name).ToArray());
        CollectionAssert.AreEqual(new[] { "low", "medium", "high" }, narrow.Efforts.ToArray());

        foreach (var request in new[] { new BuildRequest("A pub quiz", "sonnet"), new BuildRequest("A pub quiz", Effort: "max"), new BuildRequest("A pub quiz", Effort: "turbo") })
        {
            using var refused = await fixture.SendAsync(HttpMethod.Post, "/api/v1/builds", request);

            Assert.AreEqual(HttpStatusCode.BadRequest, refused.StatusCode, $"{request.Model} {request.Effort}");
        }

        Assert.HasCount(asked, agent.Received, "the agent is not asked");
        Assert.AreEqual(left, (await StateAsync(fixture, lambda.PrivateKey)).Left, "and nothing is counted");
    }

    [TestMethod]
    public async Task ARunnerOnAnotherApiIsOfferedAndDisclosedAsItSaysItself()
    {
        await using var agent = FakeAgent.Start();

        // a runner on another API: its models, named and called by the runner,
        // the efforts they all take, a token
        agent.Streams = true;
        agent.SignsInWith = "token";
        agent.Provider = new JsonObject { ["name"] = "Example AI", ["host"] = "models.example.com" };
        agent.Models = new JsonObject { ["large"] = "example/large-2", ["fast"] = "example/fast-2", ["tiny"] = "example/tiny-1" };
        agent.Labels = new JsonObject { ["large"] = "Large 2", ["fast"] = "Fast 2", ["tiny"] = "Tiny 1" };
        agent.Efforts = ["low", "high", "max"];

        await using var fixture = await WithAgentAsync(agent);

        // what /build offers: the runner's models by what it calls them, the first by default
        var offer = await OfferAsync(fixture);

        CollectionAssert.AreEqual(new[] { "large", "fast", "tiny" }, offer.Models.Select(m => m.Name).ToArray(), "the runner's models, in its order");
        CollectionAssert.AreEqual(new[] { "Large 2", "Fast 2", "Tiny 1" }, offer.Models.Select(m => m.Label).ToArray(), "called what the runner calls them");
        Assert.AreEqual("large", offer.Model, "the first, where there is no Opus");
        CollectionAssert.AreEqual(new[] { "low", "high", "max" }, offer.Efforts.ToArray(), "only the efforts the runner takes");
        Assert.AreEqual("high", offer.Effort);

        // what the operator's privacy statement is drawn from: the provider, not Anthropic
        var panel = await PanelAsync(fixture);
        var described = panel.Agent!;

        Assert.AreEqual("Claude Code", described.Agent);
        Assert.AreEqual("Example AI", described.Vendor, "who runs the models");
        Assert.AreEqual("models.example.com", described.Destinations[0].Address, "where what was asked is sent");
        Assert.IsFalse(described.Destinations.Any(d => d.Address.Contains("anthropic", StringComparison.Ordinal)), "and nothing goes to Anthropic");

        string? Fact(string label) => panel.Runner?.Facts?.FirstOrDefault(f => f.Label == label)?.Value;

        Assert.AreEqual("Example AI (models.example.com)", Fact("Models at"));
        Assert.AreEqual("a token", Fact("Signs in with"));
        Assert.AreEqual("example/large-2", Fact("Model large"), "the panel names the identifier each runs as");

        // a build asks the runner for the model by its short name
        var build = await BuildAsync(fixture, "A pub quiz");

        Assert.AreEqual("large", agent.Received.Last()["model"]?.GetValue<string>(), $"build {build} runs on the default");
    }

    [TestMethod]
    public async Task TheModelBehindThePasswordIsForWhoeverKnowsIt()
    {
        await using var agent = FakeAgent.Start();
        await using var fixture = await WithAgentAsync(agent, password: "open sesame");

        // the panel says what the runner signs in with and runs as - and whether
        // there is a password, never what it is
        agent.SignsInWith = "api-key";

        using (var response = await fixture.SendAsOperatorAsync(HttpMethod.Get, "/api/v1/admin/agent"))
        {
            Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);

            var settings = await response.GetContentAsync<AgentSettingsResponse>();

            Assert.IsTrue(settings.Builds);
            Assert.IsTrue(settings.Changes);
            Assert.IsTrue(settings.PasswordSet);
            Assert.AreEqual(agent.Url, settings.Url);
            Assert.AreEqual(fixture.Options.AgentBuildsPerDay, settings.PerDay);

            Assert.AreEqual("password", settings.Models.Single(m => m.Name == "fable").Access);
            Assert.IsTrue(settings.Models.Single(m => m.Name == "fable").Offered);
            Assert.IsTrue(settings.Efforts.All(e => e.Offered));

            var runner = settings.Runner!;

            Assert.IsTrue(runner.Reachable);

            string? Fact(string label) => runner.Facts?.FirstOrDefault(f => f.Label == label)?.Value;

            Assert.AreEqual("an API key", Fact("Signs in with"));
            Assert.AreEqual("claude-fable-5-2", Fact("Model fable"));
            Assert.AreEqual("2.1.329", Fact("Claude Code"));
            Assert.AreEqual("named", settings.Agent!.Web, "whether a build may read the sites its request names, as the agent declares it");
            Assert.IsNull(Fact("Reads pages"), "and not said twice");
            Assert.IsNull(runner.Concurrency, "a runner from before says nothing of how many builds run at once");
            Assert.IsNull(Fact("Installations"), "a runner of this installation alone says nothing of others");

            var raw = await response.Content.ReadAsStringAsync();

            Assert.DoesNotContain("open sesame", raw, "whether there is a password, never what it is");
            Assert.DoesNotContain("a secret", raw, "nor the token the server sends the runner");
        }

        agent.Concurrency = 4;
        agent.Installations = 3;

        var shared = (await PanelAsync(fixture)).Runner!;

        Assert.AreEqual(4, shared.Concurrency);
        Assert.AreEqual("3", shared.Facts?.Single(f => f.Label == "Installations").Value);

        // the page asks for the password, and the agent is not asked without it
        var fable = (await OfferAsync(fixture)).Models.Single(m => m.Name == "fable");

        Assert.AreEqual("Fable 5.2", fable.Label);
        Assert.IsTrue(fable.Password, "the page asks for it");

        using (var wrong = await fixture.SendAsync(HttpMethod.Post, "/api/v1/builds", new BuildRequest("A pub quiz", "fable", "open says me")))
        {
            Assert.AreEqual(HttpStatusCode.Forbidden, wrong.StatusCode);
        }

        Assert.IsEmpty(agent.Received, "refused before the agent is asked");

        using (var right = await fixture.SendAsync(HttpMethod.Post, "/api/v1/builds", new BuildRequest("A pub quiz", " Fable ", "open sesame")))
        {
            Assert.AreEqual(HttpStatusCode.Accepted, right.StatusCode);
        }

        Assert.AreEqual("fable", agent.Received.Last()["model"]!.GetValue<string>());
        Assert.IsTrue(agent.Received.Last()["unbounded"]!.GetValue<bool>(), "with the password, without the clock");

        var lambda = await fixture.CreateLambdaAsync();

        Assert.AreEqual(fixture.Options.AgentBuildsPerDay - 1, (await StateAsync(fixture, lambda.PrivateKey)).Left, "a wrong password costs nothing");

        // only a model behind the password runs without the clock, whichever it is
        using (var moved = await SwitchAsync(fixture, new AgentSettingsRequest(Models:
               [
                   new("opus", "open"), new("sonnet", "open"), new("haiku", "password"), new("fable", "open")
               ])))
        {
            Assert.AreEqual(HttpStatusCode.OK, moved.StatusCode);
        }

        using (var everybodys = await fixture.SendAsync(HttpMethod.Post, "/api/v1/builds", new BuildRequest("A pub quiz", "fable")))
        {
            Assert.AreEqual(HttpStatusCode.Accepted, everybodys.StatusCode, "Fable is everybody's now");
        }

        Assert.IsFalse(agent.Received.Last()["unbounded"]!.GetValue<bool>(), "taken from behind the password, Fable is on the clock like every other");

        using (var haiku = await fixture.SendAsync(HttpMethod.Post, "/api/v1/builds", new BuildRequest("A pub quiz", "haiku", "open sesame")))
        {
            Assert.AreEqual(HttpStatusCode.Accepted, haiku.StatusCode);
        }

        Assert.IsTrue(agent.Received.Last()["unbounded"]!.GetValue<bool>(), "and the model put behind it runs without it");

        using (var plain = await fixture.SendAsync(HttpMethod.Post, "/api/v1/builds", new BuildRequest("A pub quiz", "haiku")))
        {
            Assert.AreEqual(HttpStatusCode.Forbidden, plain.StatusCode);
        }

        // the defaults are offered to everybody
        foreach (var (request, why) in new (AgentSettingsRequest, string)[]
                 {
                     (new(Models: [new("opus", "password"), new("sonnet", "open"), new("haiku", "open"), new("fable", "password")]), "the default model is everybody's"),
                     (new(Efforts: []), "something has to be offered"),
                     (new(Efforts: ["low", "medium"]), "the default effort is offered"),
                     (new(Model: "gpt"), "a model there is not")
                 })
        {
            using var refused = await SwitchAsync(fixture, request);

            Assert.AreEqual(HttpStatusCode.BadRequest, refused.StatusCode, why);
        }

        Assert.AreEqual("opus", (await OfferAsync(fixture)).Model, "nothing was changed");

        using (var changed = await SwitchAsync(fixture, new AgentSettingsRequest(Model: "haiku", Effort: "low",
                   Models: [new("opus", "password"), new("sonnet", "open"), new("haiku", "open"), new("fable", "password")])))
        {
            Assert.AreEqual(HttpStatusCode.OK, changed.StatusCode, "with another default, the first may go behind the password");
        }

        var offer = await OfferAsync(fixture);

        Assert.AreEqual("haiku", offer.Model);
        Assert.AreEqual("low", offer.Effort);
        Assert.IsTrue(offer.Models.Single(m => m.Name == "opus").Password);

        await BuildAsync(fixture, "A pub quiz");

        Assert.AreEqual("haiku", agent.Received.Last()["model"]!.GetValue<string>());
        Assert.AreEqual("low", agent.Received.Last()["effort"]!.GetValue<string>());
    }

    [TestMethod]
    public async Task TheBuildBoxAndTheChangeBoxAreSwitchedApartAndKeepWhatWasSavedBefore()
    {
        await using var agent = FakeAgent.Start();
        await using var fixture = await WithAgentAsync(agent);

        // where the site's settings kept them, before the agent had a section of its own
        await using (var database = await fixture.Platform.Services.GetRequiredService<IDbContextFactory<LambdaDbContext>>().CreateDbContextAsync())
        {
            database.Settings.Add(new SettingEntity { Key = "build-box", Value = "false" });
            await database.SaveChangesAsync();
        }

        await fixture.Platform.Services.GetRequiredService<AgentSettingsStore>().LoadAsync();

        Assert.IsFalse(await BuildOfferedAsync(fixture), "switched off before, off still");

        using (var on = await SwitchAsync(fixture, new AgentSettingsRequest(Builds: true)))
        {
            Assert.IsTrue(await BuildOfferedAsync(fixture));

            var settings = await on.GetContentAsync<AgentSettingsResponse>();

            Assert.AreEqual("password", settings.Models.Single(m => m.Name == "fable").Access, "the rest as it was");
            Assert.AreEqual("high", settings.Effort);
        }

        await using (var database = await fixture.Platform.Services.GetRequiredService<IDbContextFactory<LambdaDbContext>>().CreateDbContextAsync())
        {
            Assert.AreEqual("true", (await database.Settings.FindAsync("build-box"))!.Value, "and kept in the same row");
        }

        // the Change section, switched off, is left with the own agent only
        using (var off = await SwitchAsync(fixture, new AgentSettingsRequest(Changes: false)))
        {
            Assert.AreEqual(HttpStatusCode.OK, off.StatusCode);
        }

        var lambda = await fixture.CreateLambdaAsync();

        Assert.IsFalse((await StateAsync(fixture, lambda.PrivateKey)).Available, "the section is left with the own agent only");

        using (var started = await StartAsync(fixture, lambda.PrivateKey, "Add a dark mode"))
        {
            Assert.AreEqual(HttpStatusCode.NotFound, started.StatusCode);
        }

        Assert.IsTrue(await BuildOfferedAsync(fixture), "the box on /build has a switch of its own");

        // and the box on /build, switched off, the other way round
        using (var swapped = await SwitchAsync(fixture, new AgentSettingsRequest(Builds: false, Changes: true)))
        {
            Assert.AreEqual(HttpStatusCode.OK, swapped.StatusCode);
        }

        Assert.IsFalse(await BuildOfferedAsync(fixture));

        using (var build = await fixture.SendAsync(HttpMethod.Post, "/api/v1/builds", new BuildRequest("A pub quiz")))
        {
            Assert.AreEqual(HttpStatusCode.NotFound, build.StatusCode);
        }

        Assert.IsTrue((await StateAsync(fixture, lambda.PrivateKey)).Available, "the Change section has a switch of its own");

        Assert.IsEmpty(agent.Received);
    }

    #region Helpers

    private const string AdminToken = LambdaFixture.OperatorToken;

    private static Task<LambdaFixture> WithAgentAsync(FakeAgent agent, int perDay = 10, string? password = null)
        => LambdaFixture.CreateAsync(o => o with
        {
            AgentUrl = agent.Url,
            AgentToken = "a secret",
            AgentBuildsPerDay = perDay,
            AgentPassword = password,
            AdminToken = AdminToken
        });

    private static async Task<HttpResponseMessage> SwitchAsync(LambdaFixture fixture, AgentSettingsRequest settings)
        => await fixture.SendAsOperatorAsync(HttpMethod.Put, "/api/v1/admin/agent", settings);

    private static async Task<AgentSettingsResponse> PanelAsync(LambdaFixture fixture)
    {
        using var response = await fixture.SendAsOperatorAsync(HttpMethod.Get, "/api/v1/admin/agent");

        return await response.GetContentAsync<AgentSettingsResponse>();
    }

    private static async Task<bool> BuildOfferedAsync(LambdaFixture fixture)
    {
        using var response = await fixture.GetAsync("/api/v1/system");

        var platform = JsonNode.Parse(await response.Content.ReadAsStringAsync())!;

        return platform["build"]!["available"]!.GetValue<bool>();
    }

    private static async Task<AgentOffer> OfferAsync(LambdaFixture fixture)
    {
        using var response = await fixture.GetAsync("/api/v1/system");

        var platform = JsonNode.Parse(await response.Content.ReadAsStringAsync())!;

        return platform["build"]!["offer"].Deserialize<AgentOffer>(new JsonSerializerOptions(JsonSerializerDefaults.Web))!;
    }

    private static async Task<AgentState> StateAsync(LambdaFixture fixture, string privateKey)
    {
        using var response = await fixture.GetAsync($"/api/v1/lambdas/{privateKey}/agent");

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);

        return await response.GetContentAsync<AgentState>();
    }

    private static async Task<string> BuildAsync(LambdaFixture fixture, string prompt)
    {
        using var response = await fixture.SendAsync(HttpMethod.Post, "/api/v1/builds", new BuildRequest(prompt));

        Assert.AreEqual(HttpStatusCode.Accepted, response.StatusCode, await response.Content.ReadAsStringAsync());

        return (await response.GetContentAsync<BuildStarted>()).Id;
    }

    private static Task<HttpResponseMessage> StartAsync(LambdaFixture fixture, string privateKey, string prompt, bool deploy = true,
                                                        string? language = null, string? feature = null)
        => fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{privateKey}/agent/start",
                             new ChangeRequest(prompt, deploy, Language: language, Feature: feature));

    #endregion

}
