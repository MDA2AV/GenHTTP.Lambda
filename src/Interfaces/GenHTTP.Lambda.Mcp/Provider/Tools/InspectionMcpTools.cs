using System.ComponentModel.DataAnnotations;

using GenHTTP.Api.Content.Documentation;
using GenHTTP.Api.Protocol;

using GenHTTP.Modules.Mcp;

using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Infrastructure;
using GenHTTP.Lambda.Integrations.Logging;
using GenHTTP.Lambda.Services.Data;
using GenHTTP.Lambda.Services.Databases;
using GenHTTP.Lambda.Services.Deployment.Compilation;
using GenHTTP.Lambda.Services.Deployment.Model;
using GenHTTP.Lambda.Services.Diagnostics;
using GenHTTP.Lambda.Services.Features;
using GenHTTP.Lambda.Services.Hosting;
using GenHTTP.Lambda.Services.Logging;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Services.Meta.Model;
using GenHTTP.Lambda.Services.Secrets;
using GenHTTP.Lambda.Services.Settings;
using GenHTTP.Lambda.Services.Source;
using GenHTTP.Lambda.Services.Telemetry;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Mcp;

/// <summary>
/// MCP tools for inspecting a lambda: its status, files, documentation,
/// history, logs, and recent traffic.
/// </summary>
internal sealed class InspectionMcpTools(McpToolRunner runner, ILambdaCatalog catalog, ILambdaLookup lambdas, ILambdaVersioning versions, IFeatureService features, IDataService data,
                                         ISecretService secrets, ISourceService sources, ITelemetryService telemetry, ILogService log,
                                         ILimitsService tiers, LambdaOptions options, ILogger<InspectionMcpTools> logger)
{

    /// <summary>
    /// How many files read_lambda names without their contents, before it
    /// only counts the rest.
    /// </summary>
    private const int Listed = 200;

    /// <summary>
    /// How much of the documentation and the tests read_lambda sends in one
    /// answer, beside the files.
    /// </summary>
    /// <remarks>
    /// Enough for three pages that say what they should without saying it
    /// three times; a page past it is named with its length rather than
    /// sent, so the answer stays under what a client accepts.
    /// </remarks>
    private const int ContextBudget = 20_000;

    /// <summary>
    /// How much file content read_lambda sends in one answer.
    /// </summary>
    /// <remarks>
    /// Clients cap what a tool may answer, and a lambda of any size went over:
    /// the answer failed as a whole and the agent saw nothing at all, not even
    /// the status. Under the budget every file comes back whole; past it the
    /// answer names the rest with their lengths, and file fetches one in full.
    /// </remarks>
    private const int ReadBudget = 30_000;

    /// <summary>
    /// The largest file read_lambda sends when it is asked for one by name.
    /// </summary>
    /// <remarks>
    /// A lambda in production may ship a hundred megabytes. An answer is built
    /// whole before any of it is sent, and past a megabyte it is more than an
    /// agent reads in one piece anyway - the zip of the version has every file,
    /// and streams it.
    /// </remarks>
    private const int ReadFileLimit = 1024 * 1024;

    #region Tools

    [Tool("read_lambda", Title = "Read a lambda", ReadOnly = true, Destructive = false, Idempotent = true, OpenWorld = false)]
    [Summary("A lambda's status (online version, newest version, expiry, its tier and what it may use there), its open features, the recent versions with what each was asked for and changed, its data (the database, the workspace and the secrets: whether each is on, what it holds, and which secrets the code reads that have no value yet), and one version - or, with feature, that feature: its documentation (docs/: what the app is and why, the technical decisions), how it is tested (tests/), and its files. The documentation comes first and in full up to 20,000 characters; the files come in full while they fit into 30,000 characters - the C# first, then the resources, then the rest of the code - and by name and length after that, with file to read one - a test script or its data too. Read the documentation and the history before changing what you did not write. Also how a demo is read: pass its key from list_demos.")]
    public ValueTask<object> ReadLambda(IRequest request,
                                        [Summary(McpToolFields.PrivateKeyOrDemo)] string privateKey,
                                        [Summary("Defaults to the newest.")] int? version = null,
                                        [Summary("Read this feature - its files, its base, and which newer versions it would have to take in before it can be merged - instead of a version.")] string? feature = null,
                                        [Summary("Return only this file, in full however large the rest is - up to 1,048,576 characters, beyond which the zip has it. Any file of the version, 'tests/smoke.mjs' and 'resources/web/index.html' included.")] string? file = null)
        => runner.RecordingAsync(request, "read_lambda", RunSteps.Of("read", feature, file != null ? [file] : null), _ => ReadAsync(privateKey, version, feature, file, RequestOrigin.Of(request)));

    [Tool("read_logs", Title = "Read a lambda's logs", ReadOnly = true, Destructive = false, Idempotent = true, OpenWorld = false)]
    [Summary("What a deployed lambda has been doing: its recent requests and how they were answered, what it printed, the errors it threw with their stack traces, and how much traffic it has had in the last hour and day. With feature, what that feature's preview has been doing instead, kept apart from the lambda's visitors. Call it after deploying to see that it works, and first when something is reported broken. An installation that sends its log elsewhere says so, with the traffic and no lines.")]
    public ValueTask<object> ReadLogs(IRequest request, [Summary(McpToolFields.PrivateKeyOrDemo)] string privateKey,
                                      [Summary("Read what this feature's preview did instead.")] string? feature = null,
                                      [Summary("The lowest level worth reading: 'info' for everything, 'warn' for problems, 'error' for failures."), AllowedValues("debug", "info", "warn", "warning", "error")] string level = "info",
                                      [Summary("The cursor a previous call answered with, to read only what is new since then.")] long since = 0,
                                      [Summary("At most this many lines, the newest."), Range(1, 1000)] int limit = 100)
        => runner.RecordingAsync(request, "read_logs", RunSteps.Of("logs", feature), _ => LogsAsync(privateKey, feature, level, since, limit));

    #endregion

    #region Reading

    /// <summary>
    /// What a deployed lambda - or the preview of one of its features - has
    /// been saying, and how much the lambda is used.
    /// </summary>
    /// <remarks>
    /// An agent that deploys and never looks has no way to tell working code
    /// from code that throws on the first request. This is the same view the
    /// owner gets in the control center, with the same thing left out: who
    /// the visitors were.
    /// </remarks>
    private async ValueTask<ToolOutcome> LogsAsync(string privateKey, string? feature, string level, long since, int limit)
    {
        var id = await lambdas.GetIdAsync(privateKey)
              ?? throw LambdaException.NotFound("There is no lambda with that editor key.");

        var lines = LogFeatures.None;

        LambdaInfo? lambda = null;

        if (feature != null)
        {
            lines = LogFeatures.Of((await features.RequireAsync(privateKey, feature, false)).FeatureId);

            var (publicKey, featureName) = await runner.TargetAsync(privateKey, feature);

            logger.LogInformation("Read logs of feature '{Feature}' of lambda {Lambda}", featureName, publicKey);
        }
        else
        {
            lambda = await catalog.GetAsync(privateKey);

            logger.LogInformation("Read logs of lambda {Lambda}", lambda?.PublicKey ?? await lambdas.PublicKeyOfAsync(privateKey));
        }

        var readable = log.Capabilities.Reads;

        var said = await log.ReadAsync(new LogQuery(since, LogLevelNames.Parse(level), limit) { LambdaId = id, Features = lines });

        var shown = said.Lines.Select(l => new { l.At, l.Level, l.Source, l.Text, detail = l.Detail, repeats = l.Repeats > 1 ? l.Repeats : (int?)null });

        var note = !readable
            ? feature == null
                ? "This installation sends its log elsewhere, where only its operator reads it: there are no lines to read here. Call the public address and judge by what it answers - a handler that throws answers 500 - and read the traffic below."
                : "This installation sends its log elsewhere, where only its operator reads it: there are no lines to read here. Call the feature's previewUrl and judge by what it answers - a handler that throws answers 500."
            : said.Lines.Count == 0
                ? feature == null
                    ? "Nothing yet. Requests appear here once somebody calls the lambda - call its public address and read again."
                    : "Nothing yet. Requests appear here once somebody calls the feature's preview - call its previewUrl and read again."
                : "Requests are the source 'Requests'; what the code printed is 'stdout' and 'stderr'; a handler that threw appears with its stack trace in detail. Pass cursor as since to read only what is new.";

        if (feature != null)
        {
            // a preview is not counted, so there is no traffic to report
            return ToolOutcome.Ok(new
            {
                ok = true,
                feature,
                readable,
                lines = shown,
                cursor = said.Cursor,
                missed = said.Missed,
                capturingOutput = options.CaptureLambdaOutput,
                note,
                visitorContent = McpToolFields.VisitorContent
            }, step => RunSteps.ReadLogs(step, said.Lines));
        }

        var traffic = telemetry.DescribeLambda(id);

        return ToolOutcome.Ok(new
        {
            ok = true,
            online = lambda?.ActiveVersion != null,
            version = lambda?.ActiveVersion,
            traffic = new
            {
                lastHour = new { requests = traffic.Minutes.Sum(m => m.Requests), serverErrors = traffic.Minutes.Sum(m => m.Failed), clientErrors = traffic.Minutes.Sum(m => m.Rejected) },
                lastDay = new { requests = traffic.Quarters.Sum(m => m.Requests), serverErrors = traffic.Quarters.Sum(m => m.Failed), clientErrors = traffic.Quarters.Sum(m => m.Rejected) },
                countedSince = traffic.Since
            },
            readable,
            lines = shown,
            cursor = said.Cursor,
            missed = said.Missed,
            capturingOutput = options.CaptureLambdaOutput,
            note,
            visitorContent = McpToolFields.VisitorContent
        }, step => RunSteps.ReadLogs(step, said.Lines));
    }

    private async ValueTask<ToolOutcome> ReadAsync(string privateKey, int? asked, string? wanted, string? only, string origin)
    {
        var lambda = await catalog.GetAsync(privateKey)
                  ?? throw LambdaException.NotFound("There is no lambda with that editor key.");

        var history = await versions.GetVersionsAsync(privateKey);

        var open = await features.ListAsync(privateKey);

        // read for a feature, the data it works on is its own copy
        var stores = await data.ListAsync(privateKey, wanted);

        // by name only, and which the code waits for
        var kept = await secrets.ListAsync(privateKey, wanted);

        int? version = null;

        LambdaVersionContent? content = null;

        FeatureContent? feature = null;

        IReadOnlyList<VersionFile> files = [];

        if (wanted != null)
        {
            feature = await features.GetAsync(privateKey, wanted);

            files = feature.Files;
        }
        else
        {
            version = asked ?? lambda.LatestVersion;

            if (version is { } which)
            {
                content = await versions.GetVersionAsync(privateKey, which);

                files = content.Files;
            }
        }

        if (feature != null)
        {
            logger.LogInformation("Read feature '{Feature}' of lambda {Lambda}", feature.Feature.Name, lambda.PublicKey);
        }
        else
        {
            logger.LogInformation("Read lambda {Lambda} version {Version}", lambda.PublicKey, version?.ToString() ?? "(none)");
        }

        // whose code is public, which changes what may be written into it
        var published = await sources.GetAsync(privateKey) is { Published: true } source ? source : null;

        var archive = feature != null
            ? $"GET {PlatformRoutes.ApiBase}/lambdas/{{privateKey}}/features/{feature.Feature.Key}/zip"
            : $"GET {PlatformRoutes.ApiBase}/lambdas/{{privateKey}}/versions/{version}/zip";

        var (listing, note) = SelectFiles(files, only, archive);

        // asked for one file, the answer is about that file
        var (documentation, tests) = only == null ? Context(files) : (null, null);

        var unwritten = only == null ? McpCodeChecks.Unwritten(files) : null;

        var working = feature != null ? DescribeFeature(feature.Feature, history, origin) : null;

        return ToolOutcome.Ok(new
        {
            ok = true,
            lambda.PublicKey,
            publicUrl = lambda.PublicUrl,
            domainUrl = McpCodeChecks.DomainUrl(lambda),
            // where it is cloned with git, if git is at hand: AGENTS.md in it says how to work there
            gitUrl = $"{origin}{PlatformRoutes.RepositoryOf(lambda.PrivateKey, lambda.PublicKey)}",
            lambda.Tier,
            // what the installation calls its tier, for whoever the agent tells
            tierLabel = lambda.Policy.Label,
            lambda.View,
            limits = Limits(lambda),
            // whether its code may connect to other servers, which it does not compile without
            connectivity = McpCodeChecks.Describe(lambda.Connectivity),
            connectivityNote = lambda.Connectivity?.Allowed != true && CodeGuard.Connects(LambdaSource.Compiled(files))
                ? "The code connects to other servers, which this lambda may not do: it does not compile. Fetch what browsers may fetch from the page, or ask with request_connectivity - see platform_guide, connectivity."
                : null,
            lambda.ActiveVersion,
            lambda.LatestVersion,
            online = lambda.ActiveVersion != null,
            lambda.DeployedUntil,
            lambda.KeptUntil,
            // the work under way beside the lambda, which a change should
            // continue rather than start over where one fits
            features = open.Select(f => new { feature = f.Key, f.Name, f.Branch, @base = f.Base, mergeable = f.Mergeable, previewOnline = f.Online, f.Modified }),
            workIn = lambda.ActiveVersion != null && feature == null
                ? "The lambda is online: make changes in a feature - create_feature, or continue one listed under features."
                : null,
            // what the lambda keeps, which no version holds and none brings back
            data = DescribeData(stores, kept, files),
            version,
            specification = content?.Specification,
            change = content?.Change,
            openSource = published == null
                ? null
                : new
                {
                    license = published.License,
                    url = origin + PlatformRoutes.SourceOf(lambda.PublicKey),
                    note = "The owner published this lambda's source: every version is public, and so is what you save next - code, resources, documentation, tests and each version's change line. Keep keys, passwords and personal data out of the files; they belong in secrets and the database, which are never published."
                },
            feature = working,
            // what the app is for and why it is built as it is, before anything
            // else about it: what a change has to keep
            documentation,
            tests,
            documentationNote = unwritten,
            // the why of the recent past, so a change made on top of somebody
            // else's work can follow what they were trying to do - the one line
            // each, since a specification can be a page and this is read every time
            history = history.Take(10).Select(v => new { v.Version, v.Created, v.Change, v.Origin }),
            files = listing,
            filesOmitted = note != null ? true : (bool?)null,
            note
        }, step => RunSteps.ReadLambda(step, version, feature?.Feature.Name));
    }

    #endregion

    #region Helpers

    private static (IEnumerable<object> Listing, string? Note) SelectFiles(IReadOnlyList<VersionFile> files, string? only, string archive)
    {
        if (only == null)
        {
            return Listing(files, archive);
        }

        var one = files.FirstOrDefault(f => f.Name == only)
               ?? throw LambdaException.NotFound($"There is no file '{only}' here. read_lambda without file lists what there is.");

        if (one.Length <= ReadFileLimit)
        {
            return ([new { one.Name, one.ToSent().Code }], null);
        }

        return ([new { one.Name, length = one.Length }], $"{one.Name} comes to {one.Length:N0} characters, more than is sent here. {archive} has every file.");
    }

    private static object DescribeFeature(FeatureInfo info, IReadOnlyList<LambdaVersionInfo> history, string origin) => new
    {
        feature = info.Key,
        info.Name,
        info.Branch,
        info.Specification,
        info.Change,
        @base = info.Base,
        mergeable = info.Mergeable,
        previewUrl = $"{origin}{info.Path}",
        previewOnline = info.Online,
        // what it would have to take in before it can be merged, so
        // the agent knows which versions to read and compare
        newerVersions = info.Mergeable
            ? null
            : history.Where(v => v.Version > info.Base).OrderBy(v => v.Version).Select(v => new { v.Version, v.Change }),
        next = info.Mergeable
            ? "It is based on the newest version: merge_feature merges it once it does what was asked."
            : $"Before it can be merged, bring in what newerVersions changed (read_lambda with version, compare with version {info.Base}), then update_feature with base: {info.Newest}."
    };

    private static Dictionary<string, object> DescribeData(IReadOnlyList<DataStoreInfo> stores, SecretListing kept, IReadOnlyList<VersionFile> files)
        => stores.ToDictionary(s => s.Kind, s => s.Kind switch
        {
            DataKinds.SecretsId => (object)new
            {
                s.Enabled,
                names = kept.Secrets.Select(n => n.Name),
                missing = kept.Missing.Count > 0 ? kept.Missing : null,
                note = kept.Missing.Count > 0
                    ? "The code reads secrets that have no value yet: Secret.ReadAsync throws until the user sets them under Secrets in the editor (Keys and passwords in its simple view), or you store one they gave you with set_secret."
                    : null
            },
            DataKinds.DatabaseId => new
            {
                s.Enabled,
                tables = s.Items,
                s.UsedBytes,
                s.QuotaBytes,
                note = !s.Enabled && files.Any(f => f.IsCode && !f.Binary && DatabaseService.Uses(f.ReadText()))
                    ? "The code connects to the database, which is switched off: Database.GetConnectionAsync() throws until it is on (enable_data with kind 'database')."
                    : s.Enabled ? "read_database lists its tables and reads their rows." : null
            },
            _ => new { s.Enabled, items = s.Items, s.UsedBytes, s.QuotaBytes }
        });

    /// <summary>
    /// What is written about a version, as read_lambda hands it over: its
    /// documentation and how it is tested - docs/ and tests/ of its code -
    /// apart from its other files.
    /// </summary>
    /// <remarks>
    /// Apart, because it is read first and for another reason: what the app
    /// is for and why it is built the way it is says what a change has to
    /// keep, which the code does not. Within a budget of its own, so a long
    /// page cannot push the program out of the answer, nor the program the
    /// pages; a page that does not fit is named with its length, like a file.
    /// The pages are the markdown, the known ones first. Anything else - a
    /// picture, a script, the data a test uses - is named with its length and
    /// read with file when it is wanted.
    /// </remarks>
    private static (object Documentation, object Tests) Context(IReadOnlyList<VersionFile> files)
    {
        var budget = (long)ContextBudget;

        object Part(string folder, params string[] known)
        {
            var inside = files.Where(f => f.Name.StartsWith(folder, StringComparison.Ordinal)).ToList();

            var pages = inside.Where(f => !f.Binary && f.Name.EndsWith(".md", StringComparison.OrdinalIgnoreCase))
                              .OrderBy(f => Array.IndexOf(known, f.Name) is var at and >= 0 ? at : known.Length)
                              .ThenBy(f => f.Name, StringComparer.Ordinal)
                              .ToList();

            var shown = new List<object>();

            foreach (var page in pages)
            {
                if (page.Length <= budget)
                {
                    budget -= page.Length;

                    shown.Add(new { page.Name, content = page.ReadText() });
                }
                else
                {
                    shown.Add(new { page.Name, length = page.Length, read = "Longer than this answer carries beside the rest: pass it as file." });
                }
            }

            var others = inside.Except(pages).Select(f => new { f.Name, length = f.Length }).ToList();

            var missing = known.Where(k => string.IsNullOrWhiteSpace(ContextPages.Read(files, k))).ToList();

            return new
            {
                pages = shown,
                files = others.Count > 0 ? others : null,
                missing = missing.Count > 0 ? missing : null
            };
        }

        return (Part(LambdaSource.DocsFolder, LambdaSource.ProductDoc, LambdaSource.DecisionsDoc),
                Part(LambdaSource.TestsFolder, LambdaSource.TestingDoc));
    }

    /// <summary>
    /// The files of a version as read_lambda hands them over, beside its
    /// documentation and its tests: in full while they fit, by name and
    /// length after that.
    /// </summary>
    /// <remarks>
    /// The program first - the C#, then the resources, the front end among
    /// them - so a folder of the code that holds a large file, the lock file
    /// of what a front end is built from, does not push the program out of
    /// the answer. What does not fit is named with its length and read with
    /// file. A folder of the code may hold hundreds of files - the sources of
    /// a front end - so only so many are named before the rest is counted.
    /// </remarks>
    private static (IEnumerable<object> Listing, string? Note) Listing(IReadOnlyList<VersionFile> files, string archive)
    {
        var program = files.Where(f => !f.Name.StartsWith(LambdaSource.DocsFolder, StringComparison.Ordinal)
                                    && !f.Name.StartsWith(LambdaSource.TestsFolder, StringComparison.Ordinal))
                           .OrderBy(f => f.IsCompiled ? 0 : f.IsResource ? 1 : 2)
                           .ToList();

        var budget = (long)ReadBudget;

        var listing = new List<object>();

        var omitted = 0;

        foreach (var file in program)
        {
            // read only where it fits: the length of what does not is known without reading it
            if (file.Length <= budget)
            {
                budget -= file.Length;

                listing.Add(new { file.Name, file.ToSent().Code });
            }
            else if (omitted++ < Listed)
            {
                listing.Add(new { file.Name, length = file.Length });
            }
        }

        if (omitted == 0)
        {
            return (listing, null);
        }

        var more = omitted > Listed ? $" {omitted - Listed} more are not named." : string.Empty;

        return (listing, $"The files come to more than one answer carries: those without code are named with their length.{more} Pass file to read one of them, up to {ReadFileLimit:N0} characters; {archive} has every file.");
    }

    /// <summary>
    /// What a lambda may use in its tier, and how it is kept, as read_lambda
    /// reports it - with the tier above, so an agent that runs into a limit
    /// can tell the user what would allow more.
    /// </summary>
    private object Limits(LambdaInfo lambda)
    {
        var policy = lambda.Policy;
        var product = tiers.Get();

        return new
        {
            // a version: its code and its resources together
            buildBytes = policy.MaxVersionBytes,
            // its data: the database and the workspace together
            dataBytes = policy.MaxDataBytes,
            product.Versions,
            product.Features,
            analyticsDays = policy.AnalyticsDays,
            ownDomain = policy.OwnDomain,
            offlineWhenUnused = policy.ExpiresWhenUnused,
            above = lambda.Above is { } above
                ? new { tier = LambdaTierNames.Name(above.Tier), label = above.Label, buildBytes = above.MaxVersionBytes, dataBytes = above.MaxDataBytes, ownDomain = above.OwnDomain, offlineWhenUnused = above.ExpiresWhenUnused }
                : null
        };
    }

    #endregion

}
