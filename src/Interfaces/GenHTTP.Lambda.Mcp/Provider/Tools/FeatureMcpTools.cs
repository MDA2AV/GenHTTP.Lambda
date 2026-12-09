using System.ComponentModel.DataAnnotations;

using GenHTTP.Api.Content.Documentation;
using GenHTTP.Api.Protocol;

using GenHTTP.Modules.Mcp;

using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Infrastructure;
using GenHTTP.Lambda.Services.Agents;
using GenHTTP.Lambda.Services.Diagnostics;
using GenHTTP.Lambda.Services.Features;
using GenHTTP.Lambda.Services.Logging;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Services.Meta.Model;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Mcp;

/// <summary>
/// MCP tools for managing features (drafts): starting, updating, merging,
/// and discarding them.
/// </summary>
internal sealed class FeatureMcpTools(McpToolRunner runner, IFeatureService features, ILambdaCatalog catalog, ILambdaLookup meta, ILogService log, ILogger<FeatureMcpTools> logger)
{

    #region Tools

    [Tool("create_feature", Title = "Start a feature", ReadOnly = false, Destructive = false, Idempotent = false, OpenWorld = false)]
    [Summary("Start a feature: a place to change a lambda without touching what it has online. It branches off a version - the newest unless base names another - with a copy of its files (its documentation and tests included) and a copy of the lambda's data, and gets an address of its own to try it at. Change it with change_code or write_code and feature (deploy: true puts it online at its preview address), test it there, and merge_feature once it does what was asked. The lambda goes on serving its visitors from the version online the whole time.")]
    public ValueTask<object> CreateFeature(IRequest request,
                                           [Summary(McpToolFields.PrivateKey)] string privateKey,
                                           [Summary("What the feature is, in a few words for the owner - 'Leaderboard', 'Dark mode'."), MaxLength(FeatureService.MaxName)] string name,
                                           [Summary("What the user wants from it and why, in their words where you can. Kept with the feature and passed on to the version it is merged into. Optional, up to 4000 characters.")] string? specification = null,
                                           [Summary("The version to branch off. Defaults to the newest - leave it out unless the user asked to start from an older one.")] int? @base = null)
        => runner.RecordingAsync(request, "create_feature", RunSteps.Of("feature", "new", named: name.Length > 80 ? name[..80] : name),
                                 author => CreateFeatureAsync(privateKey, name, specification, @base, RequestOrigin.Of(request), author));

    [Tool("update_feature", Title = "Change a feature's name, notes or base", ReadOnly = false, Destructive = true, Idempotent = true, OpenWorld = false)]
    [Summary("Rename a feature, change what it says about itself, or move its base. merge_feature refuses a feature that is not based on the newest version, since merging it would undo what was saved after it branched off: bring the newer versions' changes into the feature first, then move base to the newest version here. Nothing checks that the changes really are in - that is up to you.")]
    public ValueTask<object> UpdateFeature(IRequest request,
                                           [Summary(McpToolFields.PrivateKey)] string privateKey,
                                           [Summary("The feature: its key or branch from create_feature or read_lambda, or its name.")] string feature,
                                           [Summary("A new name."), MaxLength(FeatureService.MaxName)] string? name = null,
                                           [Summary("What the user wants from it and why.")] string? specification = null,
                                           [Summary("What it changes, in one line - what the version it is merged into will say.")] string? change = null,
                                           [Summary("The version the feature is now based on, once that version's changes are in its files.")] int? @base = null)
        => runner.RecordingAsync(request, "update_feature", RunSteps.Of("update", feature, version: @base),
                                 _ => ChangeFeatureAsync(privateKey, feature, new FeatureUpdate(name, specification, change, @base), RequestOrigin.Of(request)));

    [Tool("merge_feature", Title = "Merge a feature into the lambda", ReadOnly = false, Destructive = true, Idempotent = false, OpenWorld = false)]
    [Summary("Make a feature's files the next version of the lambda, and delete the feature with its preview and its copy of the data - the lambda's own data is not touched. Its docs/ and tests/ become the version's documentation and tests, so bring them up to date in the feature first, and run its tests against the preview. Refused while the feature is not based on the newest version (update_feature says how to get it there), and while its code does not compile. deploy: true puts the new version online at once; otherwise deploy it when the user wants it live.")]
    public ValueTask<object> MergeFeature(IRequest request, [Summary(McpToolFields.PrivateKey)] string privateKey,
                                          [Summary("The feature.")] string feature,
                                          [Summary("What the new version keeps as what the user wanted. Left out, the feature's.")] string? specification = null,
                                          [Summary("What the new version says it changes. Left out, the feature's.")] string? change = null,
                                          [Summary("Also put the new version online.")] bool deploy = false)
        => runner.RecordingAsync(request, "merge_feature", RunSteps.Of("merge", feature), author => MergeFeatureAsync(privateKey, feature, specification, change, deploy, author));

    [Tool("delete_feature", Title = "Delete a feature", ReadOnly = false, Destructive = true, Idempotent = true, OpenWorld = false)]
    [Summary("Throw a feature away: its files, its preview and its copy of the data. The lambda is not touched. For a feature the user does not want after all.")]
    public ValueTask<object> DeleteFeature(IRequest request, [Summary(McpToolFields.PrivateKey)] string privateKey,
                                           [Summary("The feature.")] string feature)
        => runner.RecordingAsync(request, "delete_feature", RunSteps.Of("discard", feature), author => RemoveFeatureAsync(privateKey, feature, author));

    #endregion

    #region Features

    private async ValueTask<ToolOutcome> CreateFeatureAsync(string privateKey, string name, string? specification, int? @base, string origin, VersionAuthor? author)
    {
        var created = await features.CreateAsync(privateKey, new FeatureDraft(name, specification, @base, VersionOrigin.Agent, Author: author));

        logger.LogInformation("Created feature '{Feature}' of lambda {Lambda} base {Version}", created.Name, await meta.PublicKeyOfAsync(privateKey), created.Base);

        return ToolOutcome.Ok(new
        {
            ok = true,
            feature = McpCodeChecks.Brief(created, origin),
            next = $"Change it with change_code (or write_code) and feature: '{created.Key}' - it holds the files of version {created.Base} and a copy of the lambda's data. deploy: true on a save puts it online at previewUrl, never at the lambda's address; {McpCodeChecks.LogsHint(log.Capabilities.Reads, "read_logs with feature shows how it answers", "call it there to see how it answers - this installation's log cannot be read here")}. merge_feature when it does what was asked."
        }, step => RunSteps.CreatedFeature(step, created));
    }

    private async ValueTask<ToolOutcome> ChangeFeatureAsync(string privateKey, string feature, FeatureUpdate update, string origin)
    {
        var updated = await features.UpdateAsync(privateKey, feature, update);

        logger.LogInformation("Updated feature '{Feature}' of lambda {Lambda} base {Version}", updated.Name, await meta.PublicKeyOfAsync(privateKey), updated.Base);

        return ToolOutcome.Ok(new
        {
            ok = true,
            feature = McpCodeChecks.Brief(updated, origin),
            next = updated.Mergeable
                ? "It is based on the newest version, so merge_feature can merge it once it does what was asked."
                : $"It is based on version {updated.Base}, the newest is {updated.Newest}: bring the newer versions' changes in and move base to {updated.Newest} before merging."
        }, step => RunSteps.WithFeature(step, updated.Name));
    }

    private async ValueTask<ToolOutcome> MergeFeatureAsync(string privateKey, string feature, string? specification, string? change, bool deploy, VersionAuthor? author)
    {
        var note = new VersionNote(specification, change, VersionOrigin.Agent, author);

        var merged = await features.MergeAsync(privateKey, feature, note, deploy);

        var publicKey = await meta.PublicKeyOfAsync(privateKey);

        if (merged.Merged)
        {
            logger.LogInformation("Merged feature '{Feature}' of lambda {Lambda} as version {Version}", merged.Name, publicKey, merged.Version?.Version);
        }
        else
        {
            logger.LogInformation("Failed to merge feature '{Feature}' of lambda {Lambda}", merged.Name, publicKey);
        }

        if (merged.Deployment is { } online)
        {
            logger.Deployed(online, publicKey, merged.Version?.Version);
        }

        if (!merged.Merged)
        {
            return ToolOutcome.Failed(new
            {
                ok = false,
                problem = "Not merged: the feature's code does not compile. Nothing changed - fix it with change_code and feature, then merge again.",
                diagnostics = McpCodeChecks.Diagnostics(merged.Diagnostics)
            }, step => RunSteps.Saved(step, online: false, diagnostics: merged.Diagnostics));
        }

        var version = merged.Version!;

        if (merged.Deployment is not { } deployment)
        {
            return ToolOutcome.Ok(new
            {
                ok = true,
                merged = true,
                version = version.Version,
                next = $"The feature is now version {version.Version}, and gone - its preview and its copy of the data with it; the lambda's own data is as it was. deploy puts version {version.Version} online when the user wants it live."
            }, step => RunSteps.Saved(step, version: version.Version));
        }

        if (!deployment.Success)
        {
            var current = await catalog.GetAsync(privateKey);

            return ToolOutcome.Failed(new
            {
                ok = false,
                merged = true,
                problem = $"Merged as version {version.Version}, but it did not go online: building its handler failed. Whatever was online before still is.",
                version = version.Version,
                stillOnline = current?.ActiveVersion,
                diagnostics = McpCodeChecks.Diagnostics(deployment.Diagnostics)
            }, step => RunSteps.Saved(step, version: version.Version, online: false, diagnostics: deployment.Diagnostics));
        }

        var lambda = deployment.Lambda!;

        return ToolOutcome.Ok(new
        {
            ok = true,
            merged = true,
            publicKey = lambda.PublicKey,
            publicUrl = lambda.PublicUrl,
            domainUrl = McpCodeChecks.DomainUrl(lambda),
            version = lambda.ActiveVersion,
            online = true,
            onlineUntil = lambda.DeployedUntil,
            next = $"Merged and online. {McpCodeChecks.LogsHint(log.Capabilities.Reads, "Call the public address, then read_logs to see how it answers.", "Call the public address to see how it answers - this installation's log cannot be read here.")}"
        }, step => RunSteps.Saved(step, version: lambda.ActiveVersion, online: true));
    }

    private async ValueTask<ToolOutcome> RemoveFeatureAsync(string privateKey, string feature, VersionAuthor? author)
    {
        var (key, name) = await features.DeleteAsync(privateKey, feature, author);

        logger.LogInformation("Deleted feature '{Feature}' of lambda {Lambda}", name, await meta.PublicKeyOfAsync(privateKey));

        return ToolOutcome.Ok(new { ok = true, deleted = key });
    }

    #endregion

}
