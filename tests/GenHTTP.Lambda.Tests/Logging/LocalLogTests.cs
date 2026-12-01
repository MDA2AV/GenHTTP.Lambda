using GenHTTP.Lambda.Integrations;
using GenHTTP.Lambda.Integrations.Local;
using GenHTTP.Lambda.Integrations.Logging;

using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace GenHTTP.Lambda.Tests.Logging;

/// <summary>
/// The platform's own log, through the contract every log integration keeps:
/// the newest events in memory, read back from a position, the platform's
/// records on the console.
/// </summary>
[TestClass]
public sealed class LocalLogTests
{

    #region The ring

    [TestMethod]
    public async Task TheOldestEventIsDroppedRatherThanGrowing()
    {
        var log = Log(b => b.Lines(100));

        for (var i = 0; i < 250; i++)
        {
            log.Write(Said($"line {i}"));
        }

        var page = await log.ReadAsync(new LogQuery(0, LogLevel.Information, 5000));

        Assert.HasCount(100, page.Entries, "it holds what it was told to hold and no more");
        Assert.AreEqual(250, page.Cursor);
        Assert.AreEqual("line 150", TextOf(page.Entries[0]));
        Assert.AreEqual("line 249", TextOf(page.Entries[^1]));
        Assert.AreEqual(100, log.Capabilities.Holds, "and says how many it holds");
    }

    [TestMethod]
    public async Task AReaderIsGivenOnlyWhatItHasNotSeen()
    {
        var log = Log();

        log.Write(Said("first"));

        var first = await log.ReadAsync(new LogQuery(0, LogLevel.Information, 5000));

        Assert.HasCount(1, first.Entries);

        log.Write(Said("second"));

        var second = await log.ReadAsync(new LogQuery(first.Cursor, LogLevel.Information, 5000));

        Assert.HasCount(1, second.Entries);
        Assert.AreEqual("second", TextOf(second.Entries[0]));
        Assert.AreEqual(0, second.Missed);
    }

    [TestMethod]
    public async Task AReaderThatFellBehindIsToldSoRatherThanQuietlyMissingEvents()
    {
        var log = Log(b => b.Lines(100));

        log.Write(Said("the one it saw"));

        // away long enough for the ring to turn over completely
        for (var i = 0; i < 250; i++)
        {
            log.Write(Said($"while it was away {i}"));
        }

        var page = await log.ReadAsync(new LogQuery(1, LogLevel.Information, 5000));

        Assert.HasCount(100, page.Entries);
        Assert.AreEqual(150, page.Missed, "and the count of what it will never see is part of the answer");
    }

    [TestMethod]
    public async Task ArrivingIsNotFallingBehind()
    {
        var log = Log(b => b.Lines(1000));

        for (var i = 0; i < 400; i++)
        {
            log.Write(Said($"line {i}"));
        }

        var arrived = await log.ReadAsync(new LogQuery(0, LogLevel.Information, 50));

        Assert.HasCount(50, arrived.Entries, "a reader with no position is asking for the tail");
        Assert.AreEqual(0, arrived.Missed, "and has not missed the rest, it never asked for it");

        var behind = await log.ReadAsync(new LogQuery(1, LogLevel.Information, 50));

        Assert.IsGreaterThan(0, behind.Missed, "one that did have a position is told what it will not be shown");
    }

    [TestMethod]
    public async Task LongEventsCostTheRingMoreThanTheirPlaceInIt()
    {
        var log = Log(b => b.Lines(4000));

        // every event as long as one may be, which is the shape a lambda in a
        // throw loop leaves behind
        for (var i = 0; i < 4000; i++)
        {
            log.Write(Said(new string('x', 4000), LogLevel.Error, new LogError("InvalidOperationException", "broken", new string('y', 4000))));
        }

        var page = await log.ReadAsync(new LogQuery(0, LogLevel.Information, 5000));

        Assert.IsLessThan(400, page.Entries.Count, "the ring is bounded in memory and not only in events");
        Assert.IsNotEmpty(page.Entries, "and it still holds the newest of them");
    }

    [TestMethod]
    public async Task ADeepRingIsAllowedAndStillBoundedInMemory()
    {
        // a million is what the ceiling allows; the memory is what decides
        // whether a million of these particular events actually fit
        var log = Log(b => b.Lines(1_000_000).Memory(8));

        Assert.AreEqual(1_000_000, log.Capabilities.Holds);

        for (var i = 0; i < 50_000; i++)
        {
            log.Write(Printed(new string('x', 500)));
        }

        var page = await log.ReadAsync(new LogQuery(0, LogLevel.Information, 50_000));

        Assert.IsLessThan(10_000, page.Entries.Count, "eight megabytes of five hundred character lines is about eight thousand");
    }

    [TestMethod]
    public async Task ALineIsCutRatherThanKeptWhole()
    {
        var log = Log();

        log.Write(Printed(new string('x', 16_000)));

        var page = await log.ReadAsync(new LogQuery(0, LogLevel.Information, 5000));

        Assert.IsLessThan(4016, TextOf(page.Entries[0]).Length, "a lambda printing a whole response body cannot push the rest of the ring out with it");
    }

    #endregion

    #region What a reader asks for

    [TestMethod]
    public async Task OneCallerCanBeReadWithoutTheRest()
    {
        var log = Log();

        log.Write(Request("/first", client: "203.0.113.7"));
        log.Write(Request("/second", client: "198.51.100.4"));
        log.Write(Request("/proxied", client: "203.0.113.7 via 104.23.221.210"));

        var mine = await log.ReadAsync(new LogQuery(0, LogLevel.Information, 5000) { Client = "203.0.113.7" });

        Assert.HasCount(2, mine.Entries, "the claim and the hop are both searchable");

        var hop = await log.ReadAsync(new LogQuery(0, LogLevel.Information, 5000) { Client = "104.23.221.210" });

        Assert.HasCount(1, hop.Entries);
    }

    [TestMethod]
    public async Task OneLambdaCanBeReadWithoutTheRest()
    {
        var log = Log();

        log.Write(Printed("from alpha", new LogLambda(1, "alpha")));
        log.Write(Printed("from beta", new LogLambda(2, "beta")));
        log.Write(Said("from the server"));

        var byKey = await log.ReadAsync(new LogQuery(0, LogLevel.Information, 5000) { PublicKey = "alpha" });

        Assert.AreEqual("from alpha", TextOf(byKey.Entries.Single()));

        var byId = await log.ReadAsync(new LogQuery(0, LogLevel.Information, 5000) { LambdaId = 2 });

        Assert.AreEqual("from beta", TextOf(byId.Entries.Single()));
    }

    [TestMethod]
    public async Task APreviewIsReadApartFromItsLambda()
    {
        var log = Log();

        log.Write(Printed("from the lambda", new LogLambda(1, "shop")));
        log.Write(Printed("from a preview", new LogLambda(1, "shop", 7)));
        log.Write(Printed("from another preview", new LogLambda(1, "shop", 8)));

        var own = await log.ReadAsync(new LogQuery(0, LogLevel.Information, 5000) { LambdaId = 1, Features = LogFeatures.None });

        Assert.AreEqual("from the lambda", TextOf(own.Entries.Single()), "what its owner reads leaves its previews out");

        var preview = await log.ReadAsync(new LogQuery(0, LogLevel.Information, 5000) { LambdaId = 1, Features = LogFeatures.Of(7) });

        Assert.AreEqual("from a preview", TextOf(preview.Entries.Single()));

        var all = await log.ReadAsync(new LogQuery(0, LogLevel.Information, 5000) { PublicKey = "shop" });

        Assert.HasCount(3, all.Entries, "and the operator reads all of them together");
    }

    [TestMethod]
    public async Task NothingBelowTheLevelAskedFor()
    {
        var log = Log();

        log.Write(Said("debugging", LogLevel.Debug));
        log.Write(Said("as usual"));
        log.Write(Request("/missing", 404, level: LogLevel.Warning));

        var warnings = await log.ReadAsync(new LogQuery(0, LogLevel.Warning, 5000));

        Assert.IsInstanceOfType<LogRequest>(warnings.Entries.Single().Event);
    }

    #endregion

    #region Callers

    [TestMethod]
    public async Task RepeatedCallersAreSharedRatherThanCopied()
    {
        var log = Log();

        log.Write(Request("/a", client: "203.0.113.7"));
        log.Write(Request("/b", client: string.Concat("203.0.", "113.7")));

        var page = await log.ReadAsync(new LogQuery(0, LogLevel.Information, 5000));

        Assert.AreSame(page.Entries[0].Event.Caller, page.Entries[1].Event.Caller, "a million events from one caller hold one caller, not a million");
    }

    [TestMethod]
    public async Task SharingStopsRatherThanGrowingWithoutBound()
    {
        var log = Log(b => b.Lines(10_000));

        // more distinct callers than are ever shared
        for (var i = 0; i < 5000; i++)
        {
            log.Write(Request("/", client: $"198.51.{i / 256}.{i % 256}"));
        }

        log.Write(Request("/a", client: "203.0.113.7"));
        log.Write(Request("/b", client: "203.0.113.7"));

        var page = await log.ReadAsync(new LogQuery(0, LogLevel.Information, 2));

        Assert.AreNotSame(page.Entries[0].Event.Caller, page.Entries[1].Event.Caller, "past the bound a caller is kept as it came");
    }

    [TestMethod]
    public async Task EveryCallerIsSummarised()
    {
        var log = Log();

        for (var i = 0; i < 30; i++)
        {
            log.Write(Request($"/a/{i}", client: "203.0.113.7", country: "PT", place: "Aveiro, PT · MEO"));
        }

        log.Write(Request("/b", 500, "198.51.100.4", "US", "Atlanta, US", LogLevel.Error));
        log.Write(Request("/c", 200, "198.51.100.4", "US", "Atlanta, US"));
        log.Write(Said("no caller here"));

        var callers = await log.CallersAsync(500);

        Assert.HasCount(2, callers, "events with no address are not a caller");

        Assert.AreEqual("203.0.113.7", callers[0].Address, "busiest first");
        Assert.AreEqual(30, callers[0].Events);
        Assert.AreEqual("Aveiro, PT · MEO", callers[0].Place);
        Assert.AreEqual(0, callers[0].Failed);

        Assert.AreEqual(2, callers[1].Events);
        Assert.AreEqual(1, callers[1].Failed, "and what went wrong for them");
    }

    [TestMethod]
    public async Task ASummaryCountsWhatAFoldedEventStandsFor()
    {
        var log = Log(b => b.Repeats(TimeSpan.FromTicks(1)));

        for (var i = 0; i < 40; i++)
        {
            log.Write(Request("/probe", 404, "203.0.113.7"));
        }

        var callers = await log.CallersAsync(500);

        Assert.AreEqual(40, callers.Single().Events, "requests, not entries");
    }

    #endregion

    #region Folding what repeats

    [TestMethod]
    public async Task IdenticalEventsAreGatheredRatherThanKeptAgain()
    {
        var log = Log(b => b.Repeats(TimeSpan.FromMinutes(5)));

        for (var i = 0; i < 500; i++)
        {
            log.Write(Request("/probe", 404, "203.0.113.7"));
        }

        var page = await log.ReadAsync(new LogQuery(0, LogLevel.Information, 5000));

        Assert.HasCount(1, page.Entries, "five hundred of the same thing is one fact and a rate");
        Assert.AreEqual(1, page.Entries[0].Repeats, "the window has not closed, so nothing has been counted out yet");
    }

    [TestMethod]
    public async Task TheCountIsKeptWhenTheWindowCloses()
    {
        // a window already past, so the next repeat closes it
        var log = Log(b => b.Repeats(TimeSpan.FromTicks(1)));

        for (var i = 0; i < 10; i++)
        {
            log.Write(Request("/probe", 404, "203.0.113.7"));
        }

        var page = await log.ReadAsync(new LogQuery(0, LogLevel.Information, 5000));

        Assert.AreEqual(10, page.Entries.Sum(e => e.Repeats), "every request is accounted for, kept or folded");
    }

    [TestMethod]
    public async Task WhatMeasuresARequestDoesNotStopItFolding()
    {
        var log = Log(b => b.Repeats(TimeSpan.FromMinutes(5)));

        // identical requests, a different duration every time
        for (var i = 0; i < 60; i++)
        {
            log.Write(Request("/api/v1/examples", client: "203.0.113.7", took: TimeSpan.FromMilliseconds(9 + i * 0.27)));
        }

        var page = await log.ReadAsync(new LogQuery(0, LogLevel.Information, 5000));

        Assert.HasCount(1, page.Entries, "sixty requests, one entry");
    }

    [TestMethod]
    public async Task AFoldedEventIsTheMostRecentOfWhatItStandsFor()
    {
        var log = Log(b => b.Repeats(TimeSpan.FromMilliseconds(40)));

        foreach (var took in new[] { 1, 2, 3 })
        {
            log.Write(Request("/x", client: "203.0.113.7", took: TimeSpan.FromMilliseconds(took)));
        }

        await Task.Delay(80);

        var page = await log.ReadAsync(new LogQuery(0, LogLevel.Information, 5000));

        var folded = page.Entries[^1];

        Assert.AreEqual(2, folded.Repeats);
        Assert.AreEqual(TimeSpan.FromMilliseconds(3), ((LogRequest)folded.Event).Elapsed, "the newest of them, not the one that opened the run");
    }

    [TestMethod]
    public async Task ARunThatStopsStillOwesItsCount()
    {
        var log = Log(b => b.Repeats(TimeSpan.FromMilliseconds(40)));

        for (var i = 0; i < 3; i++)
        {
            log.Write(Request("/probe", 404, "203.0.113.7"));
        }

        await Task.Delay(80);

        // nothing more arrives; reading is what closes it out
        var page = await log.ReadAsync(new LogQuery(0, LogLevel.Information, 5000));

        Assert.AreEqual(3, page.Entries.Sum(e => e.Repeats), "a scanner that has moved on would otherwise leave its last few counted and unseen");
    }

    [TestMethod]
    public async Task DifferentCallersDoingTheSameThingStayApart()
    {
        var log = Log(b => b.Repeats(TimeSpan.FromMinutes(5)));

        for (var i = 0; i < 20; i++)
        {
            log.Write(Request("/probe", 404, "203.0.113.7"));
            log.Write(Request("/probe", 404, "198.51.100.4"));
        }

        var page = await log.ReadAsync(new LogQuery(0, LogLevel.Information, 5000));

        Assert.HasCount(2, page.Entries, "which of them is doing it is the question");
    }

    [TestMethod]
    public async Task NothingIsFoldedWhenTheWindowIsZero()
    {
        var log = Log();

        for (var i = 0; i < 50; i++)
        {
            log.Write(Request("/probe", 404, "203.0.113.7"));
        }

        var page = await log.ReadAsync(new LogQuery(0, LogLevel.Information, 5000));

        Assert.HasCount(50, page.Entries);
    }

    [TestMethod]
    public async Task AKindTheLogDoesNotKnowIsKeptAsItCame()
    {
        var log = Log(b => b.Repeats(TimeSpan.FromMinutes(5)));

        for (var i = 0; i < 3; i++)
        {
            log.Write(new Later(DateTimeOffset.UtcNow, LogLevel.Information, null, null));
        }

        var page = await log.ReadAsync(new LogQuery(0, LogLevel.Information, 5000));

        Assert.HasCount(3, page.Entries, "a kind of a later platform is kept, and not taken for the same thing as another");
    }

    #endregion

    #region The console

    [TestMethod]
    public async Task ThePlatformsRecordsAreWrittenToTheConsoleAndNothingElse()
    {
        using var console = new StringWriter();

        var log = LocalLog.Create().Build(new IntegrationContext(Path.GetTempPath(), NullLoggerFactory.Instance, console));

        log.Write(Said("Deployed lambda shop version 4", category: "GenHTTP.Lambda.Services.Meta.MetaService"));
        log.Write(Request("/api/v1/system"));
        log.Write(Printed("printed by a lambda", new LogLambda(1, "shop")));
        log.Write(Said("Failed to deliver", LogLevel.Warning, LogError.Of(new InvalidOperationException("gone"))));

        var lines = console.ToString().Split(Environment.NewLine, StringSplitOptions.RemoveEmptyEntries);

        Assert.EndsWith("info: MetaService[0] Deployed lambda shop version 4", lines[0], "in the shape the console logger of .NET wrote");
        Assert.EndsWith("warn: Test[0] Failed to deliver — InvalidOperationException: gone", lines[1]);
        Assert.StartsWith("System.InvalidOperationException: gone", lines[2], "the trace beneath it");
        Assert.HasCount(3, lines, "a request is not written there, and what was printed was printed already");

        // and kept in memory as well
        Assert.HasCount(4, (await log.ReadAsync(new LogQuery(0, LogLevel.Information, 5000))).Entries);
    }

    [TestMethod]
    public void WithoutAConsoleNothingIsWritten()
    {
        var log = LocalLog.Create().Build(new IntegrationContext(Path.GetTempPath(), NullLoggerFactory.Instance));

        log.Write(Said("said to nobody"));

        Assert.AreEqual("Local", log.Describe().Name);
        Assert.AreEqual("nothing", log.Describe().Details.Single(d => d.Label == "Console").Value);
    }

    #endregion

    #region Helpers

    private static ILogProvider Log(Func<LocalLogBuilder, LocalLogBuilder>? configure = null)
    {
        // nothing folded unless a test asks for it, and nothing on the console
        var builder = LocalLog.Create().Console(false).Repeats(TimeSpan.Zero);

        return (configure?.Invoke(builder) ?? builder).Build(new IntegrationContext(Path.GetTempPath(), NullLoggerFactory.Instance));
    }

    private static LogRecord Said(string message, LogLevel level = LogLevel.Information, LogError? error = null, string category = "Test")
        => new(DateTimeOffset.UtcNow, level, null, null, category, 0, message, null, [], error);

    private static LogOutput Printed(string text, LogLambda? lambda = null)
        => new(DateTimeOffset.UtcNow, LogLevel.Information, lambda, null, text, false);

    private static LogRequest Request(string path, int status = 200, string? client = null, string? country = null, string? place = null,
                                      LogLevel level = LogLevel.Information, TimeSpan? took = null)
        => new(DateTimeOffset.UtcNow, level, null, client != null ? new LogCaller(client, "curl/8", country, place) : null,
               "GET", path, status, 0, took ?? TimeSpan.FromMilliseconds(1));

    private static string TextOf(LogEntry entry) => entry.Event switch
    {
        LogRecord record => record.Message,
        LogOutput output => output.Text,
        LogRequest request => request.Path,
        _ => string.Empty
    };

    /// <summary>
    /// A kind of event a later platform might hand over.
    /// </summary>
    private sealed record Later(DateTimeOffset At, LogLevel Level, LogLambda? Lambda, LogCaller? Caller) : LogEvent(At, Level, Lambda, Caller);

    #endregion

}
