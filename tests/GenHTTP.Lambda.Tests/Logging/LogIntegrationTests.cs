using System.Net;
using System.Text.Json.Nodes;

using GenHTTP.Lambda.Api.Model;
using GenHTTP.Lambda.Integrations.Logging;

using CallerResponse = GenHTTP.Lambda.Api.Model.LogCaller;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Tests.Logging;

/// <summary>
/// An installation whose log goes elsewhere - to a log server the platform
/// cannot read back from: every event reaches it, whole and with whose it was,
/// and everybody who reads a log here is told where it went instead of being
/// shown nothing.
/// </summary>
[TestClass]
public sealed class LogIntegrationTests
{

    #region What reaches the log

    [TestMethod]
    public async Task EveryEventReachesTheLogWithWhoseItWas()
    {
        var log = WriteOnlyLog.Create();

        await using var fixture = await LambdaFixture.CreateWithLogAsync(log);

        var lambda = await fixture.CreateLambdaAsync("talkative");

        await fixture.DeployAsync(lambda.PrivateKey, """
            Console.WriteLine("printed as it starts");

            return Inline.Create()
                         .Get(() => { Console.WriteLine("printed as it is asked"); return "done"; });
            """);

        using var called = await fixture.GetAsync($"http://{lambda.PublicKey}.localhost/");

        Assert.AreEqual(HttpStatusCode.OK, called.StatusCode);

        var events = log.Events;

        var request = events.OfType<LogRequest>().Last(r => r.Lambda?.PublicKey == "talkative");

        Assert.AreEqual(200, request.Status);
        Assert.AreEqual("/", request.Path);
        Assert.AreEqual(LogLevel.Information, request.Level);
        Assert.IsGreaterThan(0, request.Lambda!.Id, "by the lambda's id as well as its key");
        Assert.IsNotNull(request.Caller?.Address, "and who asked");
        Assert.AreEqual($"{lambda.PublicKey}.localhost", request.Caller.Domain, "at which of its hosts");

        var asked = events.OfType<LogOutput>().Single(o => o.Text == "printed as it is asked");

        Assert.AreEqual(request.Lambda, asked.Lambda);
        Assert.AreEqual(request.Caller, asked.Caller, "a print names the request that caused it");

        var started = events.OfType<LogOutput>().Single(o => o.Text == "printed as it starts");

        Assert.AreEqual("talkative", started.Lambda?.PublicKey, "a deployment is not a request to the lambda, and carries the mark itself");
        Assert.IsNull(started.Caller?.Domain, "and was asked for at the platform, not at the lambda's host");

        var deployed = events.OfType<LogRecord>().Last(r => r.Message.StartsWith("Deployed lambda talkative", StringComparison.Ordinal));

        Assert.IsNotNull(deployed.Template, "a record keeps its template, for a log server to search by");
        Assert.Contains("{Lambda}", deployed.Template);
        Assert.IsTrue(deployed.Properties.Any(p => p.Key == "Lambda" && p.Value is "talkative"));
    }

    [TestMethod]
    public async Task ALambdaThatThrowsSaysWhyUnderItsOwnName()
    {
        var log = WriteOnlyLog.Create();

        await using var fixture = await LambdaFixture.CreateWithLogAsync(log);

        var lambda = await fixture.CreateLambdaAsync("broken");

        await fixture.DeployAsync(lambda.PrivateKey, """
            string Boom() => throw new InvalidOperationException("the lambda is broken");

            return Inline.Create().Get(() => Boom());
            """);

        using var called = await fixture.GetAsync($"http://{lambda.PublicKey}.localhost/", "text/html");

        Assert.AreEqual(HttpStatusCode.InternalServerError, called.StatusCode);

        var failure = log.Events.OfType<LogRecord>().FirstOrDefault(r => r.Error?.Message == "the lambda is broken");

        Assert.IsNotNull(failure, "what the server said about the lambda reaches the log");
        Assert.AreEqual("broken", failure.Lambda?.PublicKey, "under the lambda it is about");
        Assert.AreEqual(nameof(InvalidOperationException), failure.Error!.Type);
        Assert.Contains("Boom", failure.Error.Detail, "with the trace the visitor was not shown");

        Assert.AreEqual(LogLevel.Error, log.Events.OfType<LogRequest>().Last(r => r.Lambda?.PublicKey == "broken").Level,
                        "and a request answered with a server error is an error");
    }

    [TestMethod]
    public async Task WhatIsHandedOnIsValuesNeverObjectsAndNoEditorKey()
    {
        var log = WriteOnlyLog.Create();

        await using var fixture = await LambdaFixture.CreateWithLogAsync(log);

        var lambda = await fixture.CreateLambdaAsync("private");

        await fixture.DeployAsync(lambda.PrivateKey, """return Inline.Create().Get(() => "done");""");

        foreach (var kind in new[] { "workspace", "database", "secrets" })
        {
            using var enabled = await fixture.SendAsync(HttpMethod.Put, $"/api/v1/lambdas/{lambda.PrivateKey}/data/{kind}");

            Assert.IsTrue(enabled.IsSuccessStatusCode, await enabled.Content.ReadAsStringAsync());
        }

        var records = log.Events.OfType<LogRecord>().ToList();

        Assert.IsNotEmpty(records);

        foreach (var record in records)
        {
            foreach (var (name, value) in record.Properties)
            {
                Assert.IsTrue(value is null or string or bool or int or long or double or decimal or DateTime or DateTimeOffset or TimeSpan or Guid
                                  or byte or short or float or uint or ulong or ushort or sbyte or char,
                              $"{name} of '{record.Template}' is a {value!.GetType().Name}: a value travels, never an object");

                Assert.IsFalse(value is string text && text.Contains(lambda.PrivateKey, StringComparison.Ordinal), $"{name} of '{record.Template}' holds the editor key");
            }

            Assert.DoesNotContain(lambda.PrivateKey, record.Message, "no record says the editor key - only the path of a request does, as it was asked for");
        }
    }

    [TestMethod]
    public async Task ALogThatThrowsDoesNotFailWhatIsLogged()
    {
        await using var fixture = await LambdaFixture.CreateWithLogAsync(WriteOnlyLog.Create().Throwing());

        using var system = await fixture.GetAsync("/api/v1/system");

        Assert.AreEqual(HttpStatusCode.OK, system.StatusCode, "a request is answered whatever its line does");

        var lambda = await fixture.CreateLambdaAsync("unlogged");

        await fixture.DeployAsync(lambda.PrivateKey, """
            return Inline.Create().Get(() => { Console.WriteLine("into the void"); return "done"; });
            """);

        using var called = await fixture.GetAsync($"http://{lambda.PublicKey}.localhost/");

        Assert.AreEqual("done", await called.Content.ReadAsStringAsync(), "and so is a lambda, whatever it prints");
    }

    #endregion

    #region Who is told it went elsewhere

    [TestMethod]
    public async Task WhereTheLogIsKeptElsewhereEveryDoorSaysWhereRatherThanShowingNothing()
    {
        await using var fixture = await LambdaFixture.CreateWithLogAsync(WriteOnlyLog.Create(), LambdaFixture.WithPanel);

        await TheOperatorIsToldThatTheLogIsKeptElsewhereAsync(fixture);
        await AnOwnerIsToldThatTheLogIsKeptElsewhereAsync(fixture);
        await AnAgentIsToldToCallTheAddressInsteadAsync(fixture);
        await TheOperatorsAgentIsToldWhereTheLogIsAsync(fixture);
    }

    private static async Task TheOperatorIsToldThatTheLogIsKeptElsewhereAsync(LambdaFixture fixture)
    {
        using var response = await fixture.GetAsOperatorAsync("/api/v1/logs");

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);

        var page = await response.GetContentAsync<LogResponse>();

        Assert.IsFalse(page.Readable, "it cannot be read here");
        Assert.IsEmpty(page.Lines);
        Assert.IsFalse(page.Callers, "nor its callers listed");
        Assert.IsNull(page.Capacity, "and nothing is held in memory");
        Assert.AreEqual("Elsewhere", page.Integration, "it says what keeps it");

        using var callers = await fixture.GetAsOperatorAsync("/api/v1/logs/callers");

        Assert.IsEmpty(await callers.GetContentAsync<List<CallerResponse>>());

        using var integrations = await fixture.GetAsOperatorAsync("/api/v1/admin/integrations");

        var log = (await integrations.GetContentAsync<List<IntegrationResponse>>()).Single(i => i.Kind == "log");

        Assert.AreEqual("Elsewhere", log.Name);
        Assert.AreEqual("https://logs.example.com", log.Details.Single().Value, "and where, under Integrations");
    }

    private static async Task AnOwnerIsToldThatTheLogIsKeptElsewhereAsync(LambdaFixture fixture)
    {
        var lambda = await fixture.CreateLambdaAsync("owned");

        await fixture.DeployAsync(lambda.PrivateKey, """return Inline.Create().Get(() => "done");""");

        using var called = await fixture.GetAsync($"http://{lambda.PublicKey}.localhost/");

        using var response = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}/logs");

        var page = await response.GetContentAsync<OwnerLogResponse>();

        Assert.IsFalse(page.Readable);
        Assert.IsFalse(page.Memory);
        Assert.IsEmpty(page.Lines);

        using var summary = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}/summary");

        Assert.AreEqual(HttpStatusCode.OK, summary.StatusCode, "the overview is drawn without the problems a log would have known of");
    }

    [TestMethod]
    public async Task AnOwnerOfTheInstallationsOwnLogReadsItHere()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        var lambda = await fixture.CreateLambdaAsync("read");

        await fixture.DeployAsync(lambda.PrivateKey, """return Inline.Create().Get(() => "done");""");

        using var called = await fixture.GetAsync($"http://{lambda.PublicKey}.localhost/");

        using var response = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}/logs");

        var page = await response.GetContentAsync<OwnerLogResponse>();

        Assert.IsTrue(page.Readable);
        Assert.IsTrue(page.Memory, "held in memory, which the editor says");
        Assert.IsTrue(page.Lines.Any(l => l.Source == "Requests" && l.Text.StartsWith("GET read.localhost/ — 200", StringComparison.Ordinal)),
                      string.Join(" | ", page.Lines.Select(l => l.Text)));
    }

    private static async Task AnAgentIsToldToCallTheAddressInsteadAsync(LambdaFixture fixture)
    {
        var lambda = await fixture.CreateLambdaAsync("agentic");

        var saved = await fixture.ToolAsync("write_code", new JsonObject
        {
            ["privateKey"] = lambda.PrivateKey,
            ["files"] = new JsonArray(new JsonObject { ["name"] = "lambda.cs", ["code"] = """return Inline.Create().Get(() => "done");""" }),
            ["deploy"] = true,
            ["specification"] = "Says done.",
            ["change"] = "Says done."
        }, "/mcp");

        var next = saved["structuredContent"]!["next"]!.GetValue<string>();

        Assert.DoesNotContain("then read_logs", next, "an agent is not sent to a log it cannot read");
        Assert.Contains("cannot be read here", next);

        var read = (await fixture.ToolAsync("read_logs", new JsonObject { ["privateKey"] = lambda.PrivateKey }, "/mcp"))["structuredContent"]!;

        Assert.IsFalse(read["readable"]!.GetValue<bool>());
        Assert.IsEmpty(read["lines"]!.AsArray());
        Assert.Contains("elsewhere", read["note"]!.GetValue<string>(), "it is told why there is nothing, and what to do instead");
        Assert.IsNotNull(read["traffic"], "and still told how it is used");
    }

    private static async Task TheOperatorsAgentIsToldWhereTheLogIsAsync(LambdaFixture fixture)
    {
        var read = await fixture.AnswerAsync("read_logs");

        Assert.IsFalse(read["readable"]!.GetValue<bool>());
        Assert.AreEqual("Elsewhere", read["keptBy"]!.GetValue<string>());
        Assert.IsEmpty(read["lines"]!.AsArray());

        var callers = await fixture.AnswerAsync("list_callers");

        Assert.IsFalse(callers["listed"]!.GetValue<bool>());
    }

    #endregion

}
