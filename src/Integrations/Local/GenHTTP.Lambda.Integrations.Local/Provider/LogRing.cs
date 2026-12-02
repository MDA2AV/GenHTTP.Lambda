using GenHTTP.Lambda.Integrations.Logging;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Integrations.Local.Provider;

/// <summary>
/// The newest few thousand events of this process, so an operator can read
/// them without a shell on the host, and an owner what their lambda did.
/// </summary>
/// <remarks>
/// A ring rather than a file: this is for watching a server that is running,
/// not for keeping a record. Docker still has every record on stdout, and that
/// is what survives a restart - nothing here does, on purpose. It holds a
/// fixed number of events and a fixed amount of text per event, so a lambda in
/// a print loop costs a bounded amount of memory and evicts history rather
/// than growing.
/// </remarks>
internal sealed class LogRing
{

    #region Get-/Setters

    /// <summary>
    /// How many events are kept before the oldest is dropped.
    /// </summary>
    public int Capacity { get; }

    /// <summary>
    /// How much text it may hold, in characters, before the oldest goes -
    /// whatever the count says.
    /// </summary>
    /// <remarks>
    /// The count alone is not a bound on memory: a line may be four thousand
    /// characters and carry a stack trace of its own, and a lambda throwing on
    /// every request is all it takes to ask for a ring of those. So depth is
    /// what is asked for and this is what is actually spent - long lines
    /// simply mean fewer of them fit.
    ///
    /// The default allows half a kilobyte of characters per line of depth,
    /// which is generous against real events: a request is about seventy. A
    /// million of them at the default is therefore a ceiling of a gigabyte of
    /// characters and a reality of a couple of hundred megabytes. Set it
    /// explicitly where that guess is wrong for the installation.
    /// </remarks>
    public long Budget { get; }

    /// <summary>
    /// How long identical events are gathered together instead of each being
    /// kept. Zero keeps every one.
    /// </summary>
    /// <remarks>
    /// A scanner knocking on the same five paths every two seconds is not
    /// fifteen hundred facts, it is five facts and a rate - and left alone it
    /// fills the ring and pushes everything worth reading out of the far end.
    /// Measured on genhttp.dev before it existed: the panel's own polling was
    /// four lines in every five.
    ///
    /// What the window bounds is how stale a count may be, not how many are
    /// folded into it. While one is open repeats are counted and nothing is
    /// kept; the next repeat after it closes is kept once, carrying how many
    /// it stands for. So an entry already read never changes underneath the
    /// reader - which is what lets this work at all with a cursor that only
    /// ever moves forwards.
    /// </remarks>
    public TimeSpan Fold { get; }

    private LogEntry?[] Lines { get; }

    private Lock Gate { get; } = new();

    /// <summary>
    /// The position the next entry will be given.
    /// </summary>
    private long Next { get; set; } = 1;

    private int Count { get; set; }

    /// <summary>
    /// How much text is held, in characters.
    /// </summary>
    private long Held { get; set; }

    /// <summary>
    /// Where the oldest entry sits in the array.
    /// </summary>
    private int Head { get; set; }

    /// <summary>
    /// Runs of identical events currently being gathered, by what makes them
    /// identical.
    /// </summary>
    private Dictionary<string, Run> Runs { get; } = new(StringComparer.Ordinal);

    /// <summary>
    /// How many runs may be gathered at once. Past it, folding stops and events
    /// are kept as they come - worse than folding, never worse than not having
    /// it.
    /// </summary>
    private const int MostRuns = 4096;

    /// <summary>
    /// What separates the parts of what makes two events the same: a
    /// character no part has.
    /// </summary>
    private const char Separator = (char)0;

    private CallerPool Pool { get; } = new();

    private sealed class Run
    {
        public DateTimeOffset Opened;

        public DateTimeOffset Last;

        public int Held;

        /// <summary>
        /// The most recent event of the run, kept so that closing it keeps a
        /// real event rather than one rebuilt from its key.
        /// </summary>
        public LogEvent? Latest;
    }

    /// <summary>
    /// How long a line of text may be before the rest of it is cut.
    /// </summary>
    /// <remarks>
    /// Someone printing a whole response body should not push a hundred other
    /// lines out of the ring to do it.
    /// </remarks>
    private const int MaxText = 4000;

    private const int MaxDetail = 8000;

    #endregion

    #region Initialization

    /// <param name="capacity">How many events to keep</param>
    /// <param name="megabytes">
    /// How much memory the text in them may take. Zero takes the default,
    /// which is half a kilobyte of characters for every line of depth.
    /// </param>
    /// <param name="repeatWindow">
    /// How long an identical event is folded into the one before it rather
    /// than kept again. Zero keeps every one.
    /// </param>
    public LogRing(int capacity = 4000, int megabytes = 0, TimeSpan repeatWindow = default)
    {
        Fold = repeatWindow > TimeSpan.Zero ? repeatWindow : TimeSpan.Zero;

        Capacity = Math.Clamp(capacity, 100, 1_000_000);

        Budget = megabytes > 0
            // a char is two bytes, and this is counted in chars
            ? (long)Math.Clamp(megabytes, 1, 8192) * 1024 * 1024 / 2
            : Math.Max(1_000_000, (long)Capacity * 512);

        /*
         * Allocated up front rather than grown. At a million events this array
         * alone is eight megabytes of references, which is the price of the
         * depth being asked for - but it is paid once, at startup, rather than
         * in a series of ever larger copies while the server is answering
         * requests.
         */
        Lines = new LogEntry?[Capacity];
    }

    #endregion

    #region Writing

    /// <summary>
    /// Keeps an event, and returns the position it was given - or zero where
    /// it was folded into one already kept.
    /// </summary>
    public long Append(LogEvent entry)
    {
        // cut and keyed outside the lock: every request the server serves is
        // logged, so what is held here is held across all of them
        var kept = Keep(entry);

        var at = kept.At;

        var key = Fold > TimeSpan.Zero ? Identity(kept) : null;

        var repeats = 1;

        lock (Gate)
        {
            Run? open = null;

            if (key != null)
            {
                if (Runs.TryGetValue(key, out var run))
                {
                    if (at - run.Opened < Fold)
                    {
                        // inside the window: counted, not kept, but the
                        // newest is held so closing it says something current
                        run.Held++;
                        run.Last = at;
                        run.Latest = kept;

                        return 0;
                    }

                    // the window closed, so this one is kept and speaks for
                    // the ones held back as well as itself
                    repeats = run.Held + 1;

                    run.Opened = at;
                    run.Last = at;
                    run.Held = 0;

                    open = run;
                }
                else if (Runs.Count < MostRuns)
                {
                    Runs[key] = open = new Run { Opened = at, Last = at, Held = 0 };
                }
            }

            var position = Put(kept, repeats);

            if (open != null)
            {
                open.Latest = kept;
            }

            return position;
        }
    }

    /// <summary>
    /// Puts an entry at the end, dropping from the front what no longer fits.
    /// Under the lock.
    /// </summary>
    private long Put(LogEvent entry, int repeats)
    {
        var position = Next++;

        if (Count == Capacity)
        {
            // full, so the write lands on the oldest and the head moves up
            Drop();
        }

        Lines[(Head + Count) % Capacity] = new LogEntry(position, entry, repeats);

        Count++;
        Held += Weigh(entry);

        // long events cost more than their place in the ring, so they take
        // more of it with them - but the newest always stays
        while (Count > 1 && Held > Budget)
        {
            Drop();
        }

        return position;
    }

    /// <summary>
    /// Forgets the oldest entry held.
    /// </summary>
    private void Drop()
    {
        Held -= Weigh(Lines[Head]?.Event);

        Lines[Head] = null;
        Head = (Head + 1) % Capacity;
        Count--;
    }

    /// <summary>
    /// Keeps the counts of runs that have stopped, and forgets them.
    /// </summary>
    /// <remarks>
    /// A run that is still going gets its count kept by its next repeat. One
    /// that has stopped never would, so the last few of a burst would sit
    /// counted and unseen until the same event happened again - which for a
    /// scanner that has moved on is never. Called on the way into a read,
    /// because that is when somebody is there to care, and because the lock
    /// is already held.
    /// </remarks>
    private void Settle()
    {
        if (Fold <= TimeSpan.Zero || Runs.Count == 0)
        {
            return;
        }

        var now = DateTimeOffset.UtcNow;

        List<string>? done = null;

        foreach (var (key, run) in Runs)
        {
            if (now - run.Opened < Fold)
            {
                continue;
            }

            if (run.Held > 0 && run.Latest != null)
            {
                Put(run.Latest, run.Held);

                run.Held = 0;
                run.Opened = now;
            }
            else if (now - run.Last > Fold + Fold)
            {
                // quiet for two windows: the run is over, and holding the key
                // only costs memory
                (done ??= []).Add(key);
            }
        }

        if (done != null)
        {
            foreach (var key in done)
            {
                Runs.Remove(key);
            }
        }
    }

    #endregion

    #region Reading

    /// <summary>
    /// Everything after the given position that matches, oldest first.
    /// </summary>
    /// <remarks>
    /// At most as many as were asked for, taking the newest and counting the
    /// rest as missed: a reader behind by more than it can carry is better off
    /// jumping to the tail than working through a backlog it will never catch
    /// up with.
    /// </remarks>
    public LogPage Read(LogQuery query)
    {
        var wanted = Math.Clamp(query.Limit, 1, 50_000);

        var since = Math.Max(0, query.After);

        var matched = new List<LogEntry>();

        long cursor;

        int missed;

        lock (Gate)
        {
            Settle();

            cursor = Next - 1;

            var oldest = Next - Count;

            // a reader that has been away longer than the ring is deep cannot
            // be given what is gone
            missed = since > 0 && since + 1 < oldest ? (int)(oldest - since - 1) : 0;

            /*
             * Newest first, stopping at the reader's cursor - and, for a
             * reader without one, as soon as it has its screenful.
             *
             * Every request on every core writes its event under this lock, so
             * the walk is what all of them wait for. It costs what is new since
             * the reader last asked, not the whole ring.
             */
            for (var i = Count - 1; i >= 0; i--)
            {
                var line = Lines[(Head + i) % Capacity];

                if (line == null)
                {
                    continue;
                }

                // positions grow along the ring, so everything older was seen
                if (line.Position <= since)
                {
                    break;
                }

                if (!Matches(line.Event, query))
                {
                    continue;
                }

                /*
                 * What does not fit is only counted as missed for a reader that
                 * had a cursor, which bounds the walk by what is new. One
                 * arriving without one is asking for the tail, not falling
                 * behind it, and telling somebody who has just opened the page
                 * that two hundred lines got past them is alarming and untrue -
                 * so for them the walk ends with the screenful.
                 */
                if (matched.Count < wanted)
                {
                    matched.Add(line);
                }
                else if (since > 0)
                {
                    missed++;
                }
                else
                {
                    break;
                }
            }
        }

        // walked newest first, read oldest first
        matched.Reverse();

        return new LogPage(matched, cursor, missed);
    }

    private static bool Matches(LogEvent entry, LogQuery query)
    {
        if (entry.Level < query.Minimum)
        {
            return false;
        }

        if (query.LambdaId is { } id && entry.Lambda?.Id != id)
        {
            return false;
        }

        if (query.PublicKey is { } key && !string.Equals(entry.Lambda?.PublicKey, key, StringComparison.Ordinal))
        {
            return false;
        }

        if (!query.Features.Match(entry.Lambda?.FeatureId))
        {
            return false;
        }

        // a caller that arrived through a proxy is recorded as the claim and
        // the hop together, so asking for either finds it
        if (query.Client is { } client && (entry.Caller?.Address is not { } address || !address.Contains(client, StringComparison.OrdinalIgnoreCase)))
        {
            return false;
        }

        return true;
    }

    /// <summary>
    /// Every caller the ring still holds, with what they have been doing.
    /// </summary>
    /// <remarks>
    /// Over the whole ring rather than over the page somebody is looking at,
    /// because the question this answers - who is out there and where from -
    /// is about the run and not about the last screenful. One pass, under the
    /// same lock as everything else, which at a million events is a few
    /// milliseconds: not something to do per request, and fine for a panel
    /// that asks while the list is open.
    ///
    /// Grouped by address rather than by place: two callers in one town are
    /// two callers, and it is the address that identifies one.
    /// </remarks>
    public IReadOnlyList<LogCallerSummary> Callers(int limit)
    {
        var found = new Dictionary<string, Tally>(StringComparer.Ordinal);

        lock (Gate)
        {
            for (var i = 0; i < Count; i++)
            {
                var line = Lines[(Head + i) % Capacity];

                if (line?.Event.Caller is not { Address: { } address } caller)
                {
                    continue;
                }

                if (!found.TryGetValue(address, out var tally))
                {
                    if (found.Count >= 20_000)
                    {
                        // a scan from more addresses than this is a number, not
                        // a list, and building the list is the expensive part
                        continue;
                    }

                    found[address] = tally = new Tally { First = line.Event.At };
                }

                tally.Events += line.Repeats;
                tally.Last = line.Event.At;

                if (line.Event.Level >= LogLevel.Error)
                {
                    tally.Failed += line.Repeats;
                }

                tally.Place ??= caller.Place;
                tally.Country ??= caller.Country;
                tally.Agent ??= caller.Agent;
            }
        }

        return found.OrderByDescending(e => e.Value.Events)
                    .Take(Math.Clamp(limit, 1, 5000))
                    .Select(e => new LogCallerSummary(e.Key, e.Value.Place, e.Value.Country, e.Value.Agent,
                                                      e.Value.Events, e.Value.Failed, e.Value.First, e.Value.Last))
                    .ToList();
    }

    private sealed class Tally
    {
        public string? Place;
        public string? Country;
        public string? Agent;
        public long Events;
        public long Failed;
        public DateTimeOffset First;
        public DateTimeOffset Last;
    }

    #endregion

    #region Helpers

    /// <summary>
    /// What of an event is kept: its text cut to size, its caller shared with
    /// every other event of theirs, and nothing nobody reads back - the
    /// properties and the template of a record are for a log server to search
    /// by.
    /// </summary>
    private LogEvent Keep(LogEvent entry)
    {
        var caller = Pool.Share(entry.Caller);

        return entry switch
        {
            LogRecord record => record with
            {
                Caller = caller,
                Category = Shorten(record.Category, 200),
                Message = Shorten(record.Message, MaxText),
                Template = null,
                Properties = [],
                Error = record.Error is { } error ? error with { Message = Shorten(error.Message, MaxText), Detail = Shorten(error.Detail, MaxDetail) } : null
            },
            LogRequest request => request with { Caller = caller, Path = Shorten(request.Path, MaxText) },
            LogOutput output => output with { Caller = caller, Text = Shorten(output.Text, MaxText) },
            _ => entry with { Caller = caller }
        };
    }

    /// <summary>
    /// What makes an event the same as another for the purpose of gathering
    /// repeats: the parts that identify it, without the parts that merely
    /// measure it - or nothing for an event never to be folded.
    /// </summary>
    /// <remarks>
    /// A request carries how long it took, and no two requests take the same
    /// number of microseconds: what it asked for and what it got back identify
    /// it. A print is what it says, so the same print twice is the same event -
    /// which is what folds a reactor faulting over and over into one entry and
    /// a count.
    /// </remarks>
    private static string? Identity(LogEvent entry)
    {
        var what = entry switch
        {
            LogRecord record => $"r{Separator}{record.Category}{Separator}{record.Message}{Separator}{record.Error?.Type}",
            LogRequest request => $"q{Separator}{request.Method}{Separator}{request.Path}{Separator}{request.Status}",
            LogOutput output => $"o{Separator}{output.StandardError}{Separator}{output.Text}",
            _ => null
        };

        if (what == null)
        {
            return null;
        }

        var lambda = entry.Lambda;
        var caller = entry.Caller;

        return $"{(int)entry.Level}{Separator}{lambda?.Id}{Separator}{lambda?.PublicKey}{Separator}{lambda?.FeatureId}{Separator}{caller?.Domain}{Separator}{caller?.Address}{Separator}{what}";
    }

    private static int Weigh(LogEvent? entry) => entry switch
    {
        LogRecord record => record.Message.Length + (record.Error?.Detail.Length ?? 0) + record.Category.Length,
        LogRequest request => request.Path.Length + request.Method.Length + 32,
        LogOutput output => output.Text.Length,
        null => 0,
        _ => 64
    };

    private static string Shorten(string value, int most)
        => value.Length <= most ? value : string.Concat(value.AsSpan(0, most), " …");

    #endregion

}
