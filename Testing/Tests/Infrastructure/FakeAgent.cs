using System.Collections.Concurrent;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Text.Json.Nodes;

namespace GenHTTP.Lambda.Tests.Infrastructure;

/// <summary>
/// Answers the way the build agent's runner does (docker/claude-code/builder.mjs),
/// without a container or a model behind it: jobs are taken, queued and kept
/// by lambda, and a test says how each one ends.
/// </summary>
/// <remarks>
/// What is tested with it is this server's half - what it forwards, what it
/// refuses before forwarding, and what it counts - so the runner is played
/// only as far as those need it.
/// </remarks>
public sealed class FakeAgent : IAsyncDisposable
{
    private readonly HttpListener _listener;
    private readonly Task _loop;

    private readonly ConcurrentDictionary<string, JsonObject> _jobs = [];
    private readonly ConcurrentDictionary<string, string> _latest = [];
    private readonly ConcurrentDictionary<string, List<JsonObject>> _events = [];

    private FakeAgent(HttpListener listener, string url)
    {
        _listener = listener;
        Url = url;
        _loop = Task.Run(ServeAsync);
    }

    /// <summary>Where it listens.</summary>
    public string Url { get; }

    /// <summary>Every job it was asked for, as it was asked.</summary>
    public ConcurrentQueue<JsonObject> Received { get; } = [];

    /// <summary>Every job it was asked for, as the bytes that came, in UTF-8.</summary>
    public ConcurrentQueue<byte[]> Bodies { get; } = [];

    /// <summary>Every token a request came with.</summary>
    public ConcurrentQueue<string?> Tokens { get; } = [];

    /// <summary>Whether it files a job under an id of its own, as a runner from before runs were the platform's does.</summary>
    public bool IgnoresRun { get; set; }

    /// <summary>When set, a new job is refused with this status, as a full queue is.</summary>
    public HttpStatusCode? Refuse { get; set; }

    /// <summary>What its health says the builds sign in with, as the runner says it.</summary>
    public string? SignsInWith { get; set; } = "subscription";

    /// <summary>Who its health says runs the models, and where (name, host); nothing, as a runner from before says.</summary>
    public JsonObject? Provider { get; set; }

    /// <summary>The models its health offers, by short name, each with the identifier it runs as.</summary>
    public JsonObject Models { get; set; } = new()
    {
        ["opus"] = "claude-opus-5-5",
        ["sonnet"] = "claude-sonnet-5-5",
        ["haiku"] = "claude-haiku-5-5",
        ["fable"] = "claude-fable-5-2"
    };

    /// <summary>What its health says the models are called; nothing, as a runner on Anthropic's models says.</summary>
    public JsonObject? Labels { get; set; }

    /// <summary>The efforts its health offers.</summary>
    public string[] Efforts { get; set; } = ["low", "medium", "high", "xhigh", "max"];

    /// <summary>Whether its health says a build may read the pages of the sites its request names.</summary>
    public bool ReadsPages { get; set; } = true;

    /// <summary>How many builds its health says run at once; nothing, as a runner from before says.</summary>
    public int? Concurrency { get; set; }

    /// <summary>How many installations its health says share it; nothing, as a runner of one says.</summary>
    public int? Installations { get; set; }

    /// <summary>
    /// Whether it speaks protocol 2, as a runner of this release does: takes
    /// files, asks back, hands files over, and streams what happens.
    /// </summary>
    public bool Streams { get; set; }

    /// <summary>
    /// Tells what happens in a job the way a runner of protocol 2 streams it:
    /// numbered in order, the time added.
    /// </summary>
    public void Emit(string id, JsonObject happened)
    {
        var events = _events.GetOrAdd(id, _ => []);

        lock (events)
        {
            happened["seq"] = (long)(events.Count + 1);
            happened["at"] = DateTimeOffset.UtcNow.ToString("O");
            events.Add(happened);
        }
    }

    public static FakeAgent Start()
    {
        // a port nobody has, found by asking for any
        var probe = new TcpListener(IPAddress.Loopback, 0);
        probe.Start();
        var port = ((IPEndPoint)probe.LocalEndpoint).Port;
        probe.Stop();

        var url = $"http://127.0.0.1:{port}/";

        var listener = new HttpListener();
        listener.Prefixes.Add(url);
        listener.Start();

        return new FakeAgent(listener, url);
    }

    /// <summary>Records a step of a job the way the runner does when the agent calls a tool.</summary>
    public void Step(string id, JsonObject step)
    {
        var job = _jobs[id];

        lock (job)
        {
            job["state"] = "running";
            job["waiting"] = 0;

            ((JsonArray)job["steps"]!).Add(step);
        }
    }

    /// <summary>Says how long a job has run and may run, the way the runner counts it.</summary>
    public void Clock(string id, int seconds, int? limit)
    {
        var job = _jobs[id];

        lock (job)
        {
            job["seconds"] = seconds;
            job["limit"] = limit;
        }
    }

    /// <summary>Ends a job the way the runner would once the agent is done.</summary>
    public void Finish(string id, JsonObject result, string state = "done")
    {
        var job = _jobs[id];

        lock (job)
        {
            job["state"] = state;
            job["result"] = result;
            job["waiting"] = 0;
        }
    }

    private async Task ServeAsync()
    {
        while (_listener.IsListening)
        {
            HttpListenerContext context;

            try
            {
                context = await _listener.GetContextAsync();
            }
            catch (Exception)
            {
                return;
            }

            // each on its own, as a stream of events stays open while other
            // requests come in
            _ = Task.Run(async () =>
            {
                try
                {
                    await AnswerAsync(context);
                }
                catch (Exception e) when (e is not (ObjectDisposedException or HttpListenerException))
                {
                    try
                    {
                        await SendAsync(context, HttpStatusCode.InternalServerError, new JsonObject { ["error"] = e.Message });
                    }
                    catch (Exception)
                    {
                        // gone with the listener
                    }
                }
                catch (Exception)
                {
                    // the listener stopped under it
                }
            });
        }
    }

    private async Task AnswerAsync(HttpListenerContext context)
    {
        var request = context.Request;
        var path = request.Url!.AbsolutePath;

        Tokens.Enqueue(request.Headers["X-Agent-Token"]);

        if (request.HttpMethod == "POST" && path == "/build")
        {
            using var bytes = new MemoryStream();

            await request.InputStream.CopyToAsync(bytes);

            Bodies.Enqueue(bytes.ToArray());

            var body = (JsonObject)JsonNode.Parse(Encoding.UTF8.GetString(bytes.ToArray()))!;

            Received.Enqueue(body);

            if (Refuse is { } refused)
            {
                await SendAsync(context, refused, new JsonObject { ["error"] = "Too many builds waiting. Try again shortly." });
                return;
            }

            // a runner of this release files a job under the platform's id,
            // one from before under an id of its own
            var id = !IgnoresRun && body["run"]?.GetValue<string>() is { Length: 36 } run ? run : Guid.NewGuid().ToString();
            var key = body["key"]?.GetValue<string>();

            var job = new JsonObject
            {
                ["id"] = id,
                ["kind"] = key != null ? "change" : "build",
                ["state"] = "queued",
                ["prompt"] = body["prompt"]?.GetValue<string>(),
                ["deploy"] = body["deploy"]?.GetValue<bool>() ?? true,
                ["model"] = body["model"]?.GetValue<string>() ?? "opus",
                ["effort"] = body["effort"]?.GetValue<string>() ?? "high",
                ["before"] = body["before"]?.DeepClone(),
                ["feature"] = body["feature"]?.DeepClone(),
                ["steps"] = new JsonArray(),
                ["waiting"] = 1,
                ["seconds"] = 0,
                ["limit"] = body["unbounded"]?.GetValue<bool>() == true ? null : 600
            };

            _jobs[id] = job;

            if (key != null)
            {
                _latest[body["lambda"]!.GetValue<string>()] = id;
            }

            var answer = (JsonObject)job.DeepClone();
            answer["queued"] = 1;

            await SendAsync(context, HttpStatusCode.Accepted, answer);
            return;
        }

        if (request.HttpMethod == "GET" && path == "/health")
        {
            var health = new JsonObject
            {
                ["ok"] = true,
                ["auth"] = SignsInWith,
                ["provider"] = Provider?.DeepClone(),
                ["models"] = Models.DeepClone(),
                ["labels"] = Labels?.DeepClone(),
                ["efforts"] = new JsonArray([.. Efforts.Select(e => (JsonNode)e)]),
                ["fetch"] = ReadsPages,
                ["cli"] = "2.1.329",
                ["quick"] = new JsonObject { ["running"] = !_jobs.IsEmpty, ["queued"] = 0 },
                ["long"] = new JsonObject { ["running"] = false, ["queued"] = 0 },
                ["concurrency"] = Concurrency,
                ["installations"] = Installations
            };

            if (Streams)
            {
                health["protocol"] = 2;
                health["web"] = "any";
                health["timeout"] = 600;
                health["maxTurns"] = 60;
                health["attachments"] = new JsonObject { ["types"] = new JsonArray("image/png", "text/*"), ["maxBytes"] = 1024 * 1024, ["maxCount"] = 3 };
                health["files"] = true;
                health["asks"] = true;
            }

            await SendAsync(context, HttpStatusCode.OK, health);

            return;
        }

        if (request.HttpMethod == "GET" && path.StartsWith("/build/", StringComparison.Ordinal) && path.EndsWith("/events", StringComparison.Ordinal))
        {
            await StreamAsync(context, path["/build/".Length..^"/events".Length], long.Parse(request.QueryString["after"] ?? "0", System.Globalization.CultureInfo.InvariantCulture));
            return;
        }

        if (request.HttpMethod == "GET" && path.StartsWith("/lambda/", StringComparison.Ordinal))
        {
            if (_latest.TryGetValue(path["/lambda/".Length..], out var id))
            {
                await SendAsync(context, HttpStatusCode.OK, Copy(_jobs[id]));
            }
            else
            {
                await SendAsync(context, HttpStatusCode.NotFound, new JsonObject { ["error"] = "Nothing has been asked of this lambda lately." });
            }

            return;
        }

        if (path.StartsWith("/build/", StringComparison.Ordinal) && _jobs.TryGetValue(path["/build/".Length..], out var found))
        {
            if (request.HttpMethod == "GET")
            {
                await SendAsync(context, HttpStatusCode.OK, Copy(found));
                return;
            }

            if (request.HttpMethod == "DELETE")
            {
                var lambda = request.QueryString["lambda"];

                if (_latest.GetValueOrDefault(lambda ?? "") != found["id"]!.GetValue<string>())
                {
                    await SendAsync(context, HttpStatusCode.NotFound, new JsonObject { ["error"] = "No such build." });
                    return;
                }

                Finish(found["id"]!.GetValue<string>(), new JsonObject { ["ok"] = false, ["cancelled"] = true }, "cancelled");

                await SendAsync(context, HttpStatusCode.OK, Copy(found));
                return;
            }
        }

        await SendAsync(context, HttpStatusCode.NotFound, new JsonObject { ["error"] = "No such thing." });
    }

    /// <summary>
    /// One event a line, from the position asked after, until the job ended -
    /// or a while passed, as a stream may break off and be asked for again.
    /// </summary>
    private async Task StreamAsync(HttpListenerContext context, string id, long after)
    {
        if (!_jobs.ContainsKey(id))
        {
            await SendAsync(context, HttpStatusCode.NotFound, new JsonObject { ["error"] = "No such build." });
            return;
        }

        context.Response.StatusCode = 200;
        context.Response.ContentType = "application/x-ndjson";
        context.Response.SendChunked = true;

        var until = DateTime.UtcNow.AddSeconds(10);

        try
        {
            while (DateTime.UtcNow < until)
            {
                List<JsonObject> fresh;

                var events = _events.GetOrAdd(id, _ => []);

                lock (events)
                {
                    fresh = [.. events.Where(e => e["seq"]!.GetValue<long>() > after).Select(e => (JsonObject)e.DeepClone())];
                }

                foreach (var happened in fresh)
                {
                    await context.Response.OutputStream.WriteAsync(Encoding.UTF8.GetBytes(happened.ToJsonString() + "\n"));
                    after = happened["seq"]!.GetValue<long>();

                    if (happened["type"]!.GetValue<string>() == "ended")
                    {
                        return;
                    }
                }

                await context.Response.OutputStream.FlushAsync();
                await Task.Delay(20);
            }
        }
        finally
        {
            context.Response.Close();
        }
    }

    private static JsonObject Copy(JsonObject job)
    {
        lock (job)
        {
            return (JsonObject)job.DeepClone();
        }
    }

    private static async Task SendAsync(HttpListenerContext context, HttpStatusCode status, JsonObject body)
    {
        var bytes = Encoding.UTF8.GetBytes(body.ToJsonString());

        context.Response.StatusCode = (int)status;
        context.Response.ContentType = "application/json";
        context.Response.ContentLength64 = bytes.Length;

        await context.Response.OutputStream.WriteAsync(bytes);

        context.Response.Close();
    }

    public async ValueTask DisposeAsync()
    {
        _listener.Stop();
        _listener.Close();

        await _loop;
    }

}
