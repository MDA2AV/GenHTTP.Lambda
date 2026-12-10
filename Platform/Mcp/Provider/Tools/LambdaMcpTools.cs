using System.ComponentModel.DataAnnotations;

using GenHTTP.Api.Content.Documentation;
using GenHTTP.Api.Protocol;

using GenHTTP.Modules.Mcp;

using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Infrastructure;
using GenHTTP.Lambda.Services.Agents;
using GenHTTP.Lambda.Services.Deployment.Model;
using GenHTTP.Lambda.Services.Diagnostics;
using GenHTTP.Lambda.Services.Features;
using GenHTTP.Lambda.Services.Hosting;
using GenHTTP.Lambda.Services.Logging;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Services.Meta.Model;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Mcp;

/// <summary>
/// MCP tools for creating lambdas, changing their view, saving and checking
/// code, and deploying versions or feature previews.
/// </summary>
internal sealed class LambdaMcpTools(McpToolRunner runner, ILambdaCatalog catalog, ILambdaLookup lambdas, ILambdaVersioning versions, IFeatureService features, IAgentService agents,
                                     ILambdaAddresses addresses, ILogService log, LambdaOptions options, ILogger<LambdaMcpTools> logger)
{

    #region Tools

    [Tool("create_lambda", Title = "Create a lambda", ReadOnly = false, Destructive = false, Idempotent = false, OpenWorld = false)]
    [Summary("Create a lambda. Returns its public address and a private editor key, the only way back in. It starts with version 1 - an empty starter, or a copy of a demo. Nothing is online until deploy.")]
    public ValueTask<object> CreateLambda(IRequest request,
                                          [Summary("Must be true where the installation has terms - on a free shared machine, say, that deployments may be removed and nothing malicious is run (platform_guide, terms): the user accepts them. Ignored where it has none.")] bool acceptTerms,
                                          [Summary("Requested address: lower case letters, digits and dashes. Generated if omitted.")] string? publicKey = null,
                                          [Summary("Left out, the lambda starts empty. The id of a demo from list_demos starts it as a copy of that demo, which is yours to change.")] string? template = null,
                                          [Summary(McpToolFields.ViewField), EnumDataType(typeof(EditorView))] EditorView? view = null)
        => runner.RecordingAsync(request, "create_lambda", RunSteps.Of("create"), author => CreateAsync(acceptTerms, publicKey, template, view, RequestOrigin.Of(request), author));

    [Tool("update_lambda", Title = "Change a lambda's settings", ReadOnly = false, Destructive = true, Idempotent = true, OpenWorld = false)]
    [Summary("Change how a lambda's editor opens: view 'Simple' shows the app, how it is doing and a box to ask for a change - for an owner who does not write code - and 'Full' every section, the code, files, data, versions and logs included. Only the default: whoever opens the editor can switch for themselves, and that choice stays theirs. Only do this when the user asks for it.")]
    public ValueTask<object> UpdateLambda(IRequest request,
                                          [Summary(McpToolFields.PrivateKey)] string privateKey,
                                          [Summary(McpToolFields.ViewField), EnumDataType(typeof(EditorView))] EditorView view)
        => runner.RecordingAsync(request, "update_lambda", RunSteps.Of("other", tool: "update_lambda"), author => UpdateAsync(privateKey, view, RequestOrigin.Of(request), author));

    [Tool("write_code", Title = "Save all files", ReadOnly = false, Destructive = true, Idempotent = false, OpenWorld = false)]
    [Summary("Save every file, replacing the previous set: as a new version of the lambda, or - with feature - into that feature. A version is its code and its resources. The code is every file not in resources/: its .cs files are compiled, in any folder, as in a C# project - lambda.cs returns the handler, the others hold types - and every other file is kept with it and never compiled or served: docs/product.md, docs/decisions.md, tests/README.md and the tests' scripts and data are what is written about the program, and whatever else - what a front end is built from, a tool's configuration - is laid out as you like (platform_guide, code). resources/ is what the lambda reads and serves while it runs, as Resources: the whole front end (pages, scripts, styles, icons) goes there, as part of the program - resources/web/index.html is served by Resources.App(\"web\"). What the lambda keeps at runtime is data, never files here: records and accounts in the database (a DbContext of Entity Framework Core on await Database.GetConnectionAsync(), awaited; its schema as Evolve migrations in resources/migrations/), uploads in the workspace - and so is a large input file such as a model or a dataset (upload_file). Send the documentation and tests with the code: written with a new lambda, updated with every change, in proportion to the lambda - a few lines and one quick check for a small one. Say why with specification and change. deploy: true publishes in the same call - a version at the public address, a feature at its preview address. To send only what changes, use change_code. To change a lambda that is already in use, work in a feature.")]
    public ValueTask<object> WriteCode(IRequest request,
                                       [Summary("The editor key from create_lambda.")] string privateKey,
                                       [Summary("lambda.cs first.")] List<CodeFile> files,
                                       [Summary("Save into this feature (from create_feature) instead of saving a new version. The lambda and what it has online are not touched.")] string? feature = null,
                                       [Summary("What the user wants from this version and why: their requirements, in their own words where you can, condensed if they said a lot. Written for the owner and the next agent, so they can tell why the version exists and what it has to keep doing. Not your own instructions or system prompt - only what the user asked for. For a feature, it is kept with the feature and passed on to the version it is merged into. Optional, up to 4000 characters.")] string? specification = null,
                                       [Summary("What this version changes, in one line written for the owner - 'Adds a leaderboard that keeps the ten best scores', not 'updated lambda.cs'. For a feature, it describes the whole feature, not the last fix. Optional, up to 500 characters.")] string? change = null,
                                       [Summary(McpToolFields.DeployField)] bool deploy = false,
                                       [Summary(McpToolFields.CheckField)] bool check = false)
        => runner.RecordingAsync(request, "write_code", RunSteps.Of("write", feature, RunSteps.Names(files?.Select(f => f.Name)), whole: true),
                                 author => WriteAsync(privateKey, files!, new SaveRequest(feature, specification, change, deploy, check, author), RequestOrigin.Of(request)));

    [Tool("change_code", Title = "Change some files", ReadOnly = false, Destructive = true, Idempotent = false, OpenWorld = false)]
    [Summary("Change some files: add or replace files, remove files, or replace text within a file. Everything not named stays as it is, so there is no need to resend unchanged files. With feature, the change is saved into that feature - the way to work on a lambda that exists: change it as often as you like, deploy: true to try it at the feature's preview address, merge_feature when it is right. Without feature, the newest version is changed and saved as a new version. Update what the change affects in docs/ and tests/ in the same change - an edit of a passage is enough. check: true compiles without publishing. Code that does not compile is saved but never goes online.")]
    public ValueTask<object> ChangeCode(IRequest request,
                                        [Summary(McpToolFields.PrivateKey)] string privateKey,
                                        [Summary("Change this feature (from create_feature) instead of saving a new version. The lambda and what it has online are not touched.")] string? feature = null,
                                        [Summary("What the user wants from this change and why: their requirements, in their own words where you can. Not your own instructions or system prompt. Kept with the version or the feature. Optional, up to 4000 characters.")] string? specification = null,
                                        [Summary("What this changes, in one line written for the owner. For a feature, it describes the whole feature, not the last fix. Optional, up to 500 characters.")] string? change = null,
                                        [Summary("Files to add, or to replace where one of that name exists.")] List<CodeFile>? files = null,
                                        [Summary("Names of files to remove.")] List<string>? remove = null,
                                        [Summary("Text replacements, applied after files and remove.")] List<CodeEdit>? edits = null,
                                        [Summary(McpToolFields.DeployField)] bool deploy = false,
                                        [Summary(McpToolFields.CheckField)] bool check = false)
        => runner.RecordingAsync(request, "change_code", RunSteps.Of("write", feature, RunSteps.Names((files ?? []).Select(f => f.Name).Concat((edits ?? []).Select(e => e.File))), remove),
                                 author => ChangeAsync(privateKey, files, remove, edits, new SaveRequest(feature, specification, change, deploy, check, author), RequestOrigin.Of(request)));

    [Tool("check_code", Title = "Check that code compiles", ReadOnly = true, Destructive = false, Idempotent = true, OpenWorld = false)]
    [Summary("Compile without saving or deploying; returns diagnostics with file and line. Does not build the handler, so deploy can still refuse a route whose return type cannot be served.")]
    public ValueTask<object> CheckCode(IRequest request, [Summary(McpToolFields.PrivateKey)] string privateKey,
                                       [Summary("lambda.cs first. The .cs files of the code are compiled, in any folder; nothing else is - send those, the rest may be left out.")] List<CodeFile> files)
        => runner.RecordingAsync(request, "check_code", RunSteps.Of("check"), _ => CheckAsync(privateKey, files));

    [Tool("deploy", Title = "Deploy a version or a feature", ReadOnly = false, Destructive = true, Idempotent = true, OpenWorld = false)]
    [Summary("Deploy (publish) a saved version so it goes live at its public address - the newest by default. With feature, deploy that feature's files to its own preview address instead, against its copy of the data, leaving the lambda alone. Returns diagnostics on failure, and whatever was online stays online.")]
    public ValueTask<object> Deploy(IRequest request,
                                    [Summary(McpToolFields.PrivateKey)] string privateKey,
                                    [Summary("Defaults to the newest.")] int? version = null,
                                    [Summary("Deploy this feature to its preview address instead of a version to the lambda's.")] string? feature = null)
        => runner.RecordingAsync(request, "deploy", feature != null ? RunSteps.Of("deploy", feature) : RunSteps.Of("deploy", version: version),
                                 author => feature != null
                                               ? DeployFeatureAsync(privateKey, feature, RequestOrigin.Of(request))
                                               : DeployVersionAsync(privateKey, version, author: author));

    #endregion

    #region Code

    private async ValueTask<ToolOutcome> CreateAsync(bool acceptTerms, string? publicKey, string? template, EditorView? view, string origin, VersionAuthor? author)
    {
        if (options.Terms != null && !acceptTerms)
        {
            return ToolOutcome.Error("acceptTerms must be true. Show the user the terms from platform_guide first.");
        }

        var lambda = await catalog.CreateAsync(publicKey, template, view ?? EditorView.Full, author);

        logger.LogInformation("Created lambda {Lambda} template {Template} view {View}", lambda.PublicKey,
                              template ?? "(none)", lambda.View);

        return ToolOutcome.Ok(new
        {
            ok = true,
            publicKey = lambda.PublicKey,
            privateKey = lambda.PrivateKey,
            publicUrl = lambda.PublicUrl,
            editorUrl = $"{origin}{PlatformRoutes.EditorOf(lambda.PrivateKey)}",
            gitUrl = $"{origin}{PlatformRoutes.RepositoryOf(lambda.PrivateKey, lambda.PublicKey)}",
            view = lambda.View,
            next = "write_code with deploy: true, and fix what needs fixing with change_code and deploy: true - a new lambda needs no feature. Send docs/product.md, docs/decisions.md and tests/README.md with the code - short for a small app (platform_guide, documentationAndTests). Once people use it, make further changes in a feature (create_feature).",
            warning = "The editor key cannot be recovered. Give it to the user."
        });
    }

    private async ValueTask<ToolOutcome> UpdateAsync(string privateKey, EditorView view, string origin, VersionAuthor? author)
    {
        var lambda = await catalog.ChangeViewAsync(privateKey, view, author);

        logger.LogInformation("Set view of lambda {Lambda} to {View}", lambda.PublicKey, lambda.View);

        return ToolOutcome.Ok(new
        {
            ok = true,
            publicKey = lambda.PublicKey,
            editorUrl = $"{origin}{PlatformRoutes.EditorOf(lambda.PrivateKey)}",
            view = lambda.View,
            note = "The editor opens in this view for everybody who has not switched it for themselves; whoever has keeps their own."
        });
    }

    private async ValueTask<ToolOutcome> WriteAsync(string privateKey, List<CodeFile> sent, SaveRequest save, string origin)
    {
        var written = await FilesAsync(sent);

        if (LambdaSource.Validate(written) is { } invalid)
        {
            return ToolOutcome.Error(invalid);
        }

        var files = VersionFile.FromSent(written);

        // what it held before the save replaces it - by name, nothing of it read
        var had = save.Feature is { } feature
            ? (await features.GetAsync(privateKey, feature)).Files
            : await versions.GetLatestFilesAsync(privateKey);

        var warnings = new SaveWarnings(McpCodeChecks.Dropped(had, files), McpCodeChecks.Misplaced(files));

        return await SaveAsync(privateKey, files, save, origin, warnings: warnings);
    }

    private async ValueTask<ToolOutcome> ChangeAsync(string privateKey, List<CodeFile>? sent, List<string>? remove, List<CodeEdit>? replacements, SaveRequest save,
                                                     string origin)
    {
        var changed = sent != null ? await FilesAsync(sent) : [];

        var edits = replacements?.Select(e => new FileEdit(e.File, e.Find, e.Replace)).ToList();

        // a feature is changed from what it holds - and only if that is still
        // what it holds when the change is saved; a new version from the newest.
        // What the change leaves alone is never read
        IReadOnlyList<VersionFile> current;

        int? read = null;

        if (save.Feature is { } feature)
        {
            var content = await features.GetAsync(privateKey, feature);

            current = content.Files;

            read = content.Feature.Revision;
        }
        else
        {
            current = await versions.GetLatestFilesAsync(privateKey);
        }

        var files = LambdaChanges.Apply(current, changed, remove, edits);

        if (LambdaSource.Validate(files) is { } invalid)
        {
            return ToolOutcome.Error(invalid);
        }

        var warnings = new SaveWarnings(Misplaced: McpCodeChecks.Misplaced(files));

        return await SaveAsync(privateKey, files, save, origin, read, warnings);
    }

    /// <summary>
    /// Stores the files - as a new version, or into the feature named - and
    /// deploys or checks them if the arguments ask for that.
    /// </summary>
    private async ValueTask<ToolOutcome> SaveAsync(string privateKey, IReadOnlyList<VersionFile> files, SaveRequest save, string origin,
                                                   int? read = null, SaveWarnings? warnings = null)
    {
        var note = new VersionNote(save.Specification, save.Change, VersionOrigin.Agent, save.Author);

        // said where the next save is decided, and as a request rather than a
        // refusal - like the note below: the code matters more
        var documentation = McpCodeChecks.Unwritten(files);

        if (save.Feature is { } feature)
        {
            return await SaveFeatureAsync(save, privateKey, feature, files, note, origin, read, documentation, warnings);
        }

        var version = await versions.SaveAsync(privateKey, files, note);

        logger.LogInformation("Saved lambda {Lambda} version {Version} files {Files}", await lambdas.PublicKeyOfAsync(privateKey), version.Version, files.Count);

        // said only when it is missing, and as a request rather than a
        // refusal: the code matters more than the note about it
        var reminder = version.Change == null
            ? "Pass change (one line on what the version does) and specification (what the user wants, and why) next time; the owner reads them in the version history."
            : null;

        if (!save.Deploy)
        {
            if (!save.Check)
            {
                return ToolOutcome.Ok(new
                {
                    ok = true,
                    version = version.Version,
                    next = "deploy",
                    note = reminder,
                    documentation,
                    dropped = warnings?.Dropped,
                    misplaced = warnings?.Misplaced
                }, step => RunSteps.Saved(step, version: version.Version));
            }

            /*
             * Compiled here rather than left to check_code, which wants every
             * file sent again: an agent that changed one line with change_code
             * would have to read the whole lambda back to find out whether the
             * line compiles. The version is saved either way.
             */
            var outcome = await versions.CheckAsync(privateKey, files);

            return ToolOutcome.Ok(new
            {
                ok = true,
                version = version.Version,
                compiles = outcome.Success,
                diagnostics = McpCodeChecks.Diagnostics(outcome.Diagnostics),
                next = outcome.Success ? "deploy, when it should go online" : "fix the diagnostics with change_code",
                note = reminder,
                documentation,
                dropped = warnings?.Dropped,
                misplaced = warnings?.Misplaced
            }, step => RunSteps.Saved(step, version: version.Version, diagnostics: outcome.Diagnostics));
        }

        return await DeployVersionAsync(privateKey, version.Version, reminder, documentation, warnings, save.Author);
    }

    /// <summary>
    /// Stores the files as the feature's, and puts its preview online or
    /// compiles it if the arguments ask for that.
    /// </summary>
    private async ValueTask<ToolOutcome> SaveFeatureAsync(SaveRequest save, string privateKey, string feature, IReadOnlyList<VersionFile> files, VersionNote note,
                                                          string origin, int? read, string? documentation, SaveWarnings? warnings)
    {
        var saved = await features.SaveAsync(privateKey, feature, files, note, read);

        logger.LogInformation("Saved feature '{Feature}' of lambda {Lambda} files {Files}", saved.Name, await lambdas.PublicKeyOfAsync(privateKey), files.Count);

        if (save.Deploy)
        {
            return await DeployFeatureAsync(privateKey, feature, origin, warnings);
        }

        if (save.Check)
        {
            var outcome = await versions.CheckAsync(privateKey, files);

            return ToolOutcome.Ok(new
            {
                ok = true,
                feature = McpCodeChecks.Brief(saved, origin),
                compiles = outcome.Success,
                diagnostics = McpCodeChecks.Diagnostics(outcome.Diagnostics),
                next = outcome.Success
                    ? $"deploy with feature: '{saved.Key}' to try it at its preview address"
                    : $"fix the diagnostics with change_code and feature: '{saved.Key}'",
                documentation,
                dropped = warnings?.Dropped,
                misplaced = warnings?.Misplaced
            }, step => RunSteps.Saved(step, feature: saved.Name, diagnostics: outcome.Diagnostics));
        }

        return ToolOutcome.Ok(new
        {
            ok = true,
            feature = McpCodeChecks.Brief(saved, origin),
            next = $"Saved into the feature; nothing is online yet. Try it with deploy and feature: '{saved.Key}' (or deploy: true on the next save), then merge_feature when it does what was asked.",
            documentation,
            dropped = warnings?.Dropped,
            misplaced = warnings?.Misplaced
        }, step => RunSteps.Saved(step, feature: saved.Name));
    }

    private async ValueTask<ToolOutcome> CheckAsync(string privateKey, List<CodeFile> sent)
    {
        var files = await FilesAsync(sent);

        if (LambdaSource.Validate(files) is { } invalid)
        {
            return ToolOutcome.Error(invalid);
        }

        var outcome = await versions.CheckAsync(privateKey, VersionFile.FromSent(files));

        logger.LogInformation("Checked code of lambda {Lambda} files {Files} compiles {Compiles}", await lambdas.PublicKeyOfAsync(privateKey), files.Count, outcome.Success);

        return ToolOutcome.Ok(new
        {
            ok = outcome.Success,
            compiles = outcome.Success,
            diagnostics = McpCodeChecks.Diagnostics(outcome.Diagnostics)
        }, step => RunSteps.Checked(step, outcome.Diagnostics));
    }

    #endregion

    #region Deploying

    private async ValueTask<ToolOutcome> DeployVersionAsync(string privateKey, int? version, string? reminder = null, string? documentation = null,
                                                            SaveWarnings? warnings = null, VersionAuthor? author = null)
    {
        var result = await versions.DeployAsync(privateKey, version, VersionOrigin.Agent, author);

        logger.Deployed(result, await lambdas.PublicKeyOfAsync(privateKey), version);

        if (!result.Success)
        {
            /*
             * Which version was refused, and what is online instead. A save
             * with deploy: true that does not compile has still made a
             * version, and an answer without its number left an agent - and
             * whatever reports on it - unable to say which one it was, or
             * whether anything had gone offline. Nothing has: a refused
             * deployment leaves the one before it running.
             */
            var current = await catalog.GetAsync(privateKey);
            var failed = version ?? current?.LatestVersion;

            return ToolOutcome.Failed(new
            {
                ok = false,
                problem = "Not deployed. The diagnostics say whether compiling or building the handler failed. Whatever was online before still is.",
                version = failed,
                stillOnline = current?.ActiveVersion,
                diagnostics = McpCodeChecks.Diagnostics(result.Diagnostics),
                next = "Fix the diagnostics with change_code and deploy: true. If people already use the lambda, fix it in a feature (create_feature) instead, so every attempt is tried at its own address rather than saved as a version.",
                dropped = warnings?.Dropped,
                misplaced = warnings?.Misplaced
            }, step => RunSteps.Saved(step, version: failed, online: false, diagnostics: result.Diagnostics));
        }

        var lambda = result.Lambda!;

        /*
         * online says it went online, for anything that reads the answer:
         * onlineUntil is no such signal, since a tier that keeps its lambdas
         * online has no deadline, and the field is then left out. The build
         * agent's runner read it as one, and told the owner of a lambda in
         * production that a change it had just put online had not gone online.
         */
        return ToolOutcome.Ok(new
        {
            ok = true,
            publicKey = lambda.PublicKey,
            publicUrl = lambda.PublicUrl,
            domainUrl = McpCodeChecks.DomainUrl(lambda),
            version = lambda.ActiveVersion,
            online = true,
            onlineUntil = lambda.DeployedUntil,
            next = $"{McpCodeChecks.LogsHint(log.Capabilities.Reads, "Call the public address, then read_logs to see how it answers.", "Call the public address to see how it answers - this installation's log cannot be read here.")} While you are still building it, fix with change_code and deploy: true; once people use it, make changes in a feature (create_feature), which is tried at an address of its own and merged into the next version once it is right.",
            note = reminder ?? (lambda.DeployedUntil != null ? "Deploying again extends onlineUntil." : null),
            documentation,
            dropped = warnings?.Dropped,
            misplaced = warnings?.Misplaced
        }, step => RunSteps.Saved(step, version: lambda.ActiveVersion, online: true));
    }

    private async ValueTask<ToolOutcome> DeployFeatureAsync(string privateKey, string feature, string origin, SaveWarnings? warnings = null)
    {
        var result = await features.DeployAsync(privateKey, feature);

        logger.Previewed(result, await lambdas.PublicKeyOfAsync(privateKey));

        if (!result.Success)
        {
            return ToolOutcome.Failed(new
            {
                ok = false,
                problem = "The preview was not deployed. The diagnostics say whether compiling or building the handler failed. Whatever the preview served before, it still does; the lambda was not touched.",
                feature = McpCodeChecks.Brief(result.Feature, origin),
                diagnostics = McpCodeChecks.Diagnostics(result.Diagnostics),
                next = $"Fix the diagnostics with change_code and feature: '{result.Feature.Key}', deploy: true.",
                dropped = warnings?.Dropped,
                misplaced = warnings?.Misplaced
            }, step => RunSteps.Saved(step, feature: result.Feature.Name, online: false, diagnostics: result.Diagnostics));
        }

        // links that leave the preview for the live lambda, said while there is still time
        var lambda = await catalog.GetAsync(privateKey);

        var files = (await features.GetAsync(privateKey, feature)).Files;

        // the text of its pages and scripts, read away from the reactor
        var warning = lambda != null ? await Offload.Run(() => McpCodeChecks.Leaks(files, lambda.PublicKey, addresses)) : null;

        return ToolOutcome.Ok(new
        {
            ok = true,
            feature = McpCodeChecks.Brief(result.Feature, origin),
            previewUrl = $"{origin}{result.Feature.Path}",
            warning,
            next = result.Feature.Mergeable
                ? $"{McpCodeChecks.LogsHint(log.Capabilities.Reads, $"Call previewUrl, and read_logs with feature: '{result.Feature.Key}' to see how it answered.", "Call previewUrl to see how it answered - this installation's log cannot be read here.")} It works on its own copy of the data. Run what tests/README.md describes against previewUrl, and bring docs/ and tests/ up to date with what the feature changes. When it does what was asked: merge_feature (deploy: true to put it live)."
                : $"{McpCodeChecks.LogsHint(log.Capabilities.Reads, "Call previewUrl, and read_logs with feature to see how it answered.", "Call previewUrl to see how it answered - this installation's log cannot be read here.")} Before merging: {McpCodeChecks.Later(result.Feature)} saved after this feature's base, version {result.Feature.Base} - bring those changes in and move the base to {result.Feature.Newest} with update_feature.",
            documentation = McpCodeChecks.Unwritten(files),
            dropped = warnings?.Dropped,
            misplaced = warnings?.Misplaced
        }, step => RunSteps.Saved(step, feature: result.Feature.Name, online: true));
    }

    #endregion

    #region Helpers

    /// <summary>
    /// What a save is asked to do besides storing the files.
    /// </summary>
    /// <param name="Feature">The feature to save into, or nothing for a new version</param>
    /// <param name="Author">Who saves, where the platform knows: a run of the agent, by the credential the call carries</param>
    private sealed record SaveRequest(string? Feature, string? Specification, string? Change, bool Deploy, bool Check, VersionAuthor? Author);

    /// <summary>
    /// The files as they were sent - an attachment named by its id read from
    /// the platform, so its bytes never pass through the agent.
    /// </summary>
    private async ValueTask<List<LambdaFile>> FilesAsync(IEnumerable<CodeFile> files)
    {
        var read = new List<LambdaFile>();

        foreach (var file in files)
        {
            if (file.Attachment is { Length: > 0 } attachment)
            {
                var found = await agents.ReadFileAsync(attachment.Trim().ToLowerInvariant())
                         ?? throw LambdaException.NotFound($"There is no attachment '{attachment}' (any more) for {file.Name}.");

                read.Add(new LambdaFile(file.Name, Convert.ToBase64String(found.Content), McpToolFields.Base64));
            }
            else
            {
                read.Add(new LambdaFile(file.Name, file.Code ?? throw LambdaException.Invalid($"{file.Name} has neither code nor an attachment."), file.Encoding));
            }
        }

        return read;
    }

    #endregion

}
