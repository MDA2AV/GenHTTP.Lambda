using System.Net;

using GenHTTP.Lambda.Api.Model;
using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Integrations;
using GenHTTP.Lambda.Integrations.Local;
using GenHTTP.Lambda.Integrations.Logging;
using GenHTTP.Lambda.Services.Diagnostics;
using GenHTTP.Lambda.Services.Logging;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace GenHTTP.Lambda.Tests.Diagnostics;

/// <summary>
/// What the server and the lambdas on it said, how it reaches the log, and who
/// is allowed to read it.
/// </summary>
[TestClass]
public sealed class LogTests
{
    private const string Token = "a-token-nobody-would-guess";

    private static Func<LambdaOptions, LambdaOptions> WithPanel => o => o with { AdminToken = Token };

    #region What a lambda prints

    [TestMethod]
    public async Task WhatALambdaPrintsIsFiledUnderIt()
    {
        await using var fixture = await LambdaFixture.CreateAsync(WithPanel);

        var lambda = await fixture.CreateLambdaAsync("talkative");

        await fixture.DeployAsync(lambda.PrivateKey, """
            return Inline.Create()
                         .Get(() =>
                         {
                             Console.WriteLine("a line from inside the lambda");
                             return "done";
                         });
            """);

        using var called = await fixture.GetAsync($"http://{lambda.PublicKey}.localhost/");

        Assert.AreEqual(HttpStatusCode.OK, called.StatusCode);

        var lines = await fixture.LogAsync(LogLevel.Information, "talkative");

        Assert.IsTrue(lines.Any(l => l.Text == "a line from inside the lambda" && l.Source == "stdout"),
                      $"instead: {string.Join(" | ", lines.Select(l => $"{l.Source}:{l.Text}"))}");
    }

    [TestMethod]
    public async Task WhatALambdaPrintsIsNotFiledUnderAnother()
    {
        await using var fixture = await LambdaFixture.CreateAsync(WithPanel);

        var loud = await fixture.CreateLambdaAsync("loud");
        var quiet = await fixture.CreateLambdaAsync("quiet");

        await fixture.DeployAsync(loud.PrivateKey, """
            return Inline.Create()
                         .Get(() => { Console.WriteLine("mine"); return "done"; });
            """);

        await fixture.DeployAsync(quiet.PrivateKey, """
            return Inline.Create().Get(() => "done");
            """);

        using var first = await fixture.GetAsync($"http://{loud.PublicKey}.localhost/");
        using var second = await fixture.GetAsync($"http://{quiet.PublicKey}.localhost/");

        var mine = await fixture.LogAsync(LogLevel.Information, "quiet");

        Assert.IsFalse(mine.Any(l => l.Text == "mine"), "the console is shared; the attribution is not");
    }

    [TestMethod]
    public async Task WhatALambdaPrintsWhileStartingUpIsFiledUnderItToo()
    {
        await using var fixture = await LambdaFixture.CreateAsync(WithPanel);

        var lambda = await fixture.CreateLambdaAsync("starting");

        await fixture.DeployAsync(lambda.PrivateKey, """
            Console.WriteLine("this runs once, when the lambda is built");

            return Inline.Create().Get(() => "done");
            """);

        var lines = await fixture.LogAsync(LogLevel.Information, "starting");

        Assert.IsTrue(lines.Any(l => l.Text == "this runs once, when the lambda is built"),
                      "a deployment is not a request, so it carries the mark itself");
    }

    [TestMethod]
    public async Task ALambdaThatThrowsSaysWhyUnderItsOwnName()
    {
        await using var fixture = await LambdaFixture.CreateAsync(WithPanel);

        var lambda = await fixture.CreateLambdaAsync("broken");

        await fixture.DeployAsync(lambda.PrivateKey, """
            string Boom() => throw new InvalidOperationException("the lambda is broken");

            return Inline.Create().Get(() => Boom());
            """);

        using var called = await fixture.GetAsync($"http://{lambda.PublicKey}.localhost/", "text/html");

        Assert.AreEqual(HttpStatusCode.InternalServerError, called.StatusCode);

        var lines = await fixture.LogAsync(LogLevel.Warning, "broken");

        var failure = lines.FirstOrDefault(l => l.Text.Contains("the lambda is broken"));

        Assert.IsNotNull(failure, "the warning the server logs about a lambda belongs to that lambda too");
        Assert.IsNotNull(failure.Detail, "and the trace it kept back from the visitor is here");
    }

    [TestMethod]
    public async Task NothingIsGatheredWhenCapturingIsOff()
    {
        await using var fixture = await LambdaFixture.CreateAsync(o => WithPanel(o) with { CaptureLambdaOutput = false });

        var lambda = await fixture.CreateLambdaAsync("unwatched");

        await fixture.DeployAsync(lambda.PrivateKey, """
            return Inline.Create()
                         .Get(() => { Console.WriteLine("nobody is writing this down"); return "done"; });
            """);

        using var called = await fixture.GetAsync($"http://{lambda.PublicKey}.localhost/");

        var lines = await fixture.LogAsync(LogLevel.Information, "unwatched");

        Assert.IsFalse(lines.Any(l => l.Text == "nobody is writing this down"));

        Assert.IsFalse(lines.Any(l => l.Source is "stdout" or "stderr"),
                       "which is what the setting turns off");

        // and not silence: that the lambda was reached is the server's own
        // record of a request, which this setting has nothing to do with
        Assert.IsTrue(lines.Any(l => l.Source == "Requests"));
    }

    #endregion

    [TestMethod]
    public async Task WhatTheEngineItselfPrintsIsKept()
    {
        var log = Log();

        // the test's own, so a test beside it capturing as well cannot take
        // these lines away from it
        using var capture = new ConsoleCapture(log);

        // the shape the ioxide engine writes: straight to the console, no
        // logger, no lambda being served
        Console.WriteLine("[r0] listening on 0.0.0.0:80,443 (incremental=False)");
        Console.WriteLine("[r1] connection handler faulted: FlushAsync already in progress.");

        var lines = await ReadAsync(log);

        Assert.IsTrue(lines.Any(l => l.Text.Contains("[r0] listening")), "a reactor coming up");
        Assert.IsTrue(lines.Any(l => l.Text.Contains("[r1] connection handler faulted")),
                      "and one faulting, which is the whole reason to want these");

        Assert.IsTrue(lines.All(l => l.Lambda == null), "none of it belongs to a lambda");
        Assert.IsTrue(lines.All(l => l.Source is "stdout" or "stderr"));
    }

    [TestMethod]
    public async Task ARecordIsKeptOnceRatherThanAlsoAsConsoleOutput()
    {
        // the platform's own log, writing its records to the console the
        // platform hands it, which is the one under the tee
        var log = Log(new ProcessConsole());

        using var capture = new ConsoleCapture(log);

        using var loggers = PlatformLogging.CreateLoggers(new LambdaOptions(), log);

        loggers.CreateLogger("Probe").LogInformation("said once");

        var lines = await ReadAsync(log);

        Assert.AreEqual(1, lines.Count(l => l.Text == "said once"), "as the record, and not again as what the process printed");
    }

    /// <summary>
    /// The loggers of a platform that is built while the tee is there already,
    /// as the second one of a process is.
    /// </summary>
    [TestMethod]
    public async Task ARecordWrittenWhileALambdaIsServedIsKeptOnce()
    {
        var log = Log(new ProcessConsole());

        using var capture = new ConsoleCapture(log);

        using var loggers = PlatformLogging.CreateLoggers(new LambdaOptions(), log);

        using (LambdaOutput.Enter(new OutputScope(log, 100, Quiz)))
        {
            loggers.CreateLogger("Probe").LogInformation("said once, for the quiz");

            Console.WriteLine("printed by the quiz");
        }

        var lines = await ReadAsync(log);

        Assert.AreEqual(1, lines.Count(l => l.Text.Contains("said once, for the quiz")), "as the record it is, and not as output of the lambda");
        Assert.AreEqual("quiz", lines.Single(l => l.Text == "printed by the quiz").Lambda);
    }

    /// <summary>
    /// Alone, and with the platforms other tests left running set aside: what
    /// is asked is whether any has the process for itself, as each of them has.
    /// </summary>
    [TestMethod, DoNotParallelize]
    public async Task WhatALambdaPrintsIsNotPrintedWhereTheConsoleIsAHosts()
    {
        var others = LambdaOutput.Process.ToArray();

        foreach (var other in others)
        {
            LambdaOutput.Detach(other);
        }

        try
        {
            var log = Log();

            using var console = new StringWriter();
            using var tee = new ConsoleTee(console, false);

            using (LambdaOutput.Enter(new OutputScope(log, 100, Quiz)))
            {
                tee.WriteLine("for the owner of the quiz");
            }

            tee.WriteLine("from the host");

            Assert.AreEqual($"from the host{Environment.NewLine}", console.ToString());

            var lines = await ReadAsync(log);

            Assert.AreEqual("quiz", lines.Single(l => l.Text == "for the owner of the quiz").Lambda);

            // and it is where the console is that of the platform it runs in
            using var capture = new ConsoleCapture(log);

            using (LambdaOutput.Enter(new OutputScope(log, 100, Quiz)))
            {
                tee.WriteLine("for whoever runs the server");
            }

            Assert.Contains("for whoever runs the server", console.ToString());
        }
        finally
        {
            foreach (var other in others)
            {
                LambdaOutput.Attach(other);
            }
        }
    }

    #region Where a caller is registered

    /// <summary>
    /// A few rows in the format the registries publish, enough to test the
    /// lookup without downloading fifty megabytes.
    /// </summary>
    private static readonly string[] Delegations =
    [
        "2.0|ripencc|1746057600|100|19830101|20260101|+0000",
        "ripencc|*|ipv4|*|100782|summary",
        "ripencc|AT|ipv4|152.53.0.0|65536|20220301|allocated|abc",
        "ripencc|GB|ipv4|74.0.0.0|16777216|19910101|allocated|def",
        "ripencc|PT|ipv6|2001:8a0::|29|20040101|allocated|ghi",
        "ripencc|DE|ipv6|2a0a:4cc0::|29|20160101|allocated|jkl",
        "arin|US|ipv4|8.8.8.0|256|20140101|assigned|mno",
        "ripencc|XX|ipv4|9.9.9.0|256|20140101|reserved|pqr",
    ];

    [TestMethod]
    public void AnAddressIsPlacedByTheRangeItBelongsTo()
    {
        var table = new GeoTable();

        table.Load(Delegations);

        Assert.AreEqual("AT", table.CountryOf("152.53.120.139"), "somewhere inside the range, not its first address");
        Assert.AreEqual("AT", table.CountryOf("152.53.0.0"), "the first address of the range");
        Assert.AreEqual("AT", table.CountryOf("152.53.255.255"), "the last one");
        Assert.AreEqual("GB", table.CountryOf("74.7.227.5"));
        Assert.AreEqual("US", table.CountryOf("8.8.8.8"), "assigned counts as well as allocated");
    }

    [TestMethod]
    public void AnIPv6AddressIsPlacedTheSameWay()
    {
        var table = new GeoTable();

        table.Load(Delegations);

        Assert.AreEqual("PT", table.CountryOf("2001:8a0:d7a7:1e00:6b5b:90c1:bca4:c586"));
        Assert.AreEqual("DE", table.CountryOf("2a0a:4cc0:c0:4fc0:54d0:b1ff:fe46:c896"));
    }

    [TestMethod]
    public void WhatIsNotDelegatedHasNoCountry()
    {
        var table = new GeoTable();

        table.Load(Delegations);

        Assert.IsNull(table.CountryOf("10.0.0.5"), "private space is nobody's");
        Assert.IsNull(table.CountryOf("127.0.0.1"), "nor is loopback");
        Assert.IsNull(table.CountryOf("9.9.9.9"), "reserved is not a delegation");
        Assert.IsNull(table.CountryOf("152.52.255.255"), "one below a range is outside it");
        Assert.IsNull(table.CountryOf("not an address"));
        Assert.IsNull(table.CountryOf(null));
    }

    [TestMethod]
    public void AnEmptyTableAnswersNothingRatherThanFailing()
    {
        var table = new GeoTable();

        Assert.AreEqual(0, table.Ranges);
        Assert.IsNull(table.CountryOf("152.53.120.139"), "before anything has been downloaded");
    }

    [TestMethod]
    public void AForwardedCallerIsPlacedByWhatItClaimed()
    {
        var table = new GeoTable();

        table.Load(Delegations);

        // recorded as "<claimed> via <peer>"; the claim is the one being placed
        Assert.AreEqual("GB", table.CountryOf("74.7.227.5 via 152.53.120.139"));
    }

    [TestMethod]
    public void AnIPv4MappedAddressIsPlacedAsIPv4()
    {
        var table = new GeoTable();

        table.Load(Delegations);

        // what a v4 client looks like arriving on a dual stack socket
        Assert.AreEqual("AT", table.CountryOf("::ffff:152.53.120.139"));
    }

    [TestMethod]
    public void WithNoDatabaseNothingIsClaimed()
    {
        using var places = new GeoPlaces();

        Assert.IsFalse(places.Ready, "before anything has been downloaded");
        Assert.IsNull(places.Find("152.53.120.139"));
        Assert.IsNull(places.Find(null));
        Assert.IsNull(places.Find("not an address"));
    }

    [TestMethod]
    public void AMissingOrBrokenDatabaseIsNotAnError()
    {
        using var places = new GeoPlaces();

        // a path that is not there, and one that is there but is not a database
        var rubbish = Path.Combine(Path.GetTempPath(), $"not-a-database-{Guid.NewGuid():n}.mmdb");

        File.WriteAllText(rubbish, "this is not the MaxMind DB format");

        try
        {
            places.Open("/does/not/exist.mmdb", rubbish);

            Assert.IsNull(places.Find("152.53.120.139"), "a server does not stop answering because a database is bad");
        }
        finally
        {
            File.Delete(rubbish);
        }
    }

    [TestMethod]
    public void OneLineOfIt()
    {
        Assert.AreEqual("Aveiro, PT · MEO", new Place("Aveiro", null, "PT", "MEO").Describe());
        Assert.AreEqual("Aveiro, PT", new Place("Aveiro", null, "PT", null).Describe());
        Assert.AreEqual("MEO", new Place(null, null, null, "MEO").Describe());
        Assert.AreEqual("", new Place(null, null, null, null).Describe());

        // a city that shares its name with its region is said once
        Assert.AreEqual("Lisbon, PT · MEO", new Place("Lisbon", "Lisbon", "PT", "MEO").Describe());
    }

    #endregion

    #region The route

    [TestMethod]
    public async Task ARequestIsRecordedWithWhereItCameFrom()
    {
        await using var fixture = await LambdaFixture.CreateAsync(WithPanel);

        using var response = await fixture.GetAsync("/api/v1/system");

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);

        var lines = await fixture.LogAsync(LogLevel.Information);

        var served = lines.LastOrDefault(l => l.Source == "Requests" && l.Text.Contains("/api/v1/system"));

        Assert.IsNotNull(served, "the request the server just answered is in its own log");
        Assert.IsNotNull(served.Client, "and says who it was answering");
        Assert.Contains("200", served.Text);
    }

    [TestMethod]
    public async Task TheAddressIsLeftOffWhenTheInstallationSaysSo()
    {
        await using var fixture = await LambdaFixture.CreateAsync(o => WithPanel(o) with { LogClientAddress = false });

        using var response = await fixture.GetAsync("/api/v1/system");

        var lines = await fixture.LogAsync(LogLevel.Information);

        var served = lines.LastOrDefault(l => l.Source == "Requests" && l.Text.Contains("/api/v1/system"));

        Assert.IsNotNull(served, "the line is still there");
        Assert.IsNull(served.Client, "with nothing personal on it");
    }

    [TestMethod]
    public async Task WhatALambdaPrintsNamesTheVisitorItWasPrintedFor()
    {
        await using var fixture = await LambdaFixture.CreateAsync(WithPanel);

        var lambda = await fixture.CreateLambdaAsync("traced");

        await fixture.DeployAsync(lambda.PrivateKey, """
            return Inline.Create()
                         .Get(() => { Console.WriteLine("who asked for this"); return "done"; });
            """);

        using var called = await fixture.GetAsync($"http://{lambda.PublicKey}.localhost/");

        var lines = await fixture.LogAsync(LogLevel.Information, "traced");

        var printed = lines.FirstOrDefault(l => l.Text == "who asked for this");

        Assert.IsNotNull(printed);
        Assert.IsNotNull(printed.Client, "a print is attributable to the request that caused it");
    }

    [TestMethod]
    public async Task ReadingTheLogDoesNotFillTheLog()
    {
        await using var fixture = await LambdaFixture.CreateAsync(WithPanel);

        using var first = await Send(fixture, "/api/v1/logs", Token);

        for (var i = 0; i < 5; i++)
        {
            using var poll = await Send(fixture, "/api/v1/logs", Token);
        }

        var lines = await fixture.LogAsync(LogLevel.Information);

        Assert.IsFalse(lines.Any(l => l.Source == "Requests" && l.Text.Contains("/api/v1/logs")),
                       "the panel polls every second and a half; a line each would be most of the ring");

        // and a request that is not the log being read is still recorded
        using var other = await fixture.GetAsync("/api/v1/system");

        var after = await fixture.LogAsync(LogLevel.Information);

        Assert.IsTrue(after.Any(l => l.Source == "Requests" && l.Text.Contains("/api/v1/system")));
    }

    [TestMethod]
    public async Task WithoutATokenThereIsNoLog()
    {
        await using var fixture = await LambdaFixture.CreateAsync();

        using var response = await fixture.GetAsync("/api/v1/logs");

        Assert.AreEqual(HttpStatusCode.NotFound, response.StatusCode);
    }

    [TestMethod]
    public async Task TheWrongTokenIsRefused()
    {
        await using var fixture = await LambdaFixture.CreateAsync(WithPanel);

        using var response = await Send(fixture, "/api/v1/logs", "not-the-token");

        Assert.AreEqual(HttpStatusCode.Forbidden, response.StatusCode);
    }

    [TestMethod]
    public async Task TheLogIsServedToAnOperator()
    {
        await using var fixture = await LambdaFixture.CreateAsync(WithPanel);

        fixture.Log.Write(new LogRecord(DateTimeOffset.UtcNow, LogLevel.Information, null, null, "Test", 0, "something the server said", null, [], null));

        using var response = await Send(fixture, "/api/v1/logs", Token);

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);

        var body = await response.GetContentAsync<LogResponse>();

        Assert.IsTrue(body.Lines.Any(l => l.Text == "something the server said"));
        Assert.IsTrue(body.Cursor > 0);
        Assert.AreEqual(fixture.Options.LogHistory, body.Capacity);
        Assert.IsTrue(body.Readable, "the platform's own log is read here");
        Assert.IsTrue(body.Callers);
        Assert.AreEqual("Local", body.Integration);
    }

    [TestMethod]
    public async Task OnlyOneLambdaCanBeAskedFor()
    {
        await using var fixture = await LambdaFixture.CreateAsync(WithPanel);

        fixture.Log.Write(new LogOutput(DateTimeOffset.UtcNow, LogLevel.Information, new LogLambda(1001, "wanted"), null, "keep this", false));
        fixture.Log.Write(new LogOutput(DateTimeOffset.UtcNow, LogLevel.Information, new LogLambda(1002, "other"), null, "not this", false));

        using var response = await Send(fixture, "/api/v1/logs?lambda=wanted", Token);

        var body = await response.GetContentAsync<LogResponse>();

        Assert.AreEqual(1, body.Lines.Count);
        Assert.AreEqual("keep this", body.Lines[0].Text);
    }

    private static async Task<HttpResponseMessage> Send(LambdaFixture fixture, string path, string? token)
    {
        using var request = fixture.Host.GetRequest(path, HttpMethod.Get);

        if (token != null)
        {
            request.Headers.Add("X-Admin-Token", token);
        }

        return await fixture.Host.GetResponseAsync(request);
    }

    #endregion

    #region Helpers

    private static readonly LogLambda Quiz = new(1, "quiz");

    /// <summary>
    /// A log of the platform's own kind for a test of its own, outside a
    /// platform - writing its records to the given console, or nowhere.
    /// </summary>
    private static LogService Log(TextWriter? console = null)
        => new(LocalLog.Create().Console(console != null).Build(new IntegrationContext(Path.GetTempPath(), NullLoggerFactory.Instance, console)));

    private static async Task<IReadOnlyList<LogLine>> ReadAsync(LogService log)
        => (await log.ReadAsync(new LogQuery(0, LogLevel.Information, 5000))).Lines;

    #endregion

}
