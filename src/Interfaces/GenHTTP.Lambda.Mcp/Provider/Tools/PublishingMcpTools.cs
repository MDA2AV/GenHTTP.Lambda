using System.ComponentModel.DataAnnotations;

using GenHTTP.Api.Content.Documentation;
using GenHTTP.Api.Protocol;

using GenHTTP.Modules.Mcp;

using GenHTTP.Lambda.Infrastructure;
using GenHTTP.Lambda.Services.Agents;
using GenHTTP.Lambda.Services.Analytics;
using GenHTTP.Lambda.Services.Diagnostics;
using GenHTTP.Lambda.Services.Hosting;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Services.Meta.Model;
using GenHTTP.Lambda.Services.Showcase;
using GenHTTP.Lambda.Services.Source;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Mcp;

/// <summary>
/// MCP tools for publishing and measuring a lambda: open source, visitor
/// analytics, and the installation's showcase.
/// </summary>
internal sealed class PublishingMcpTools(McpToolRunner runner, ILambdaCatalog catalog, ILambdaLookup lambdas, ILambdaVersioning versions, ISourceService sources, IAnalyticsService analytics,
                                         IShowcaseService showcases, IAgentService agents, ILogger<PublishingMcpTools> logger)
{

    #region Tools

    [Tool("open_source", Title = "Publish a lambda's source code", ReadOnly = false, Destructive = true, Idempotent = true, OpenWorld = false)]
    [Summary("Publish a lambda's source code at /source/{publicKey} for anybody to read, star and download as a .NET project, change the license it is published under, or take it down. What is published is the program and what is written about it - every version's code, resources, documentation and tests, and the history of what each changed - never its data: not the database, not the workspace, not a secret's value. Not part of building: only do this when the user asks for it, and ask which license if they did not say (MIT unless they want another). With only privateKey it returns whether it is published. Once published, everything in every version is public, older ones included: keep keys, passwords and personal data out of the files - in secrets and the database.")]
    public ValueTask<object> OpenSource(IRequest request,
                                        [Summary(McpToolFields.PrivateKey)] string privateKey,
                                        [Summary(McpToolFields.LicenseField)] string? license = null,
                                        [Summary("Who holds the copyright, as the license names them - the user's name or organization, only if they gave it. Left out, it stays as it is; empty, the license names 'the authors of' the lambda."), MaxLength(SourceLicenses.MaxAuthor)] string? author = null,
                                        [Summary("Take the source down instead. Its stars are kept for when it is published again.")] bool remove = false)
        => runner.RecordingAsync(request, "open_source", RunSteps.Of("source"), by => ChangeSourceAsync(privateKey, license, author, remove, RequestOrigin.Of(request), by));

    [Tool("analytics", Title = "Read who visits a lambda", ReadOnly = false, Destructive = true, Idempotent = true, OpenWorld = false)]
    [Summary("How people reach a lambda, as its owner sees it in the editor: visitors, pages opened and requests per day, and the pages, referring sites, countries, devices, browsers, operating systems and crawlers (search engines, AIs, link previews) behind them. Counted by day in UTC and written down every few minutes; a year is kept, of which the lambda's tier decides how much is shown (platform_guide, analytics). Off until switched on - nothing is counted before. enable: true switches it on, only when the user asks; switching off deletes what was counted and is the owner's to do in the editor. Use it to answer what the user asks about their visitors, or to see which pages matter before changing them.")]
    public ValueTask<object> Analytics(IRequest request, [Summary(McpToolFields.PrivateKey)] string privateKey,
                                       [Summary("How many days, today included. Left out, as many as the lambda's tier shows, which is also the most.")] int? days = null,
                                       [Summary("Switch analytics on, counting from the next request - only when the user asked for it.")] bool enable = false)
        => runner.RecordingAsync(request, "analytics", RunSteps.Of("analytics"), author => ReadAnalyticsAsync(privateKey, days, enable, author));

    [Tool("showcase", Title = "List a lambda in the showcase", ReadOnly = false, Destructive = true, Idempotent = true, OpenWorld = false)]
    [Summary("Lists a lambda in the installation's showcase, where anybody browsing it finds it, with a title, a line about it and a picture - or changes its entry, or takes it out. The picture is named, never sent: a file the person attached (its id), or a picture of the newest version's resources ('resources/web/preview.png') - PNG, JPEG, GIF or WebP. Only when the user asks for it: showcasing is the owner's choice. The REST API does the same (platform_guide, showcase).")]
    public ValueTask<object> Showcase(IRequest request,
                                      [Summary(McpToolFields.PrivateKey)] string privateKey,
                                      [Summary("What it is called there, in the language of its pages."), MaxLength(ShowcaseLimits.MaxTitle)] string? title = null,
                                      [Summary("A line or two about what it does, for people browsing."), MaxLength(ShowcaseLimits.MaxDescription)] string? description = null,
                                      [Summary("The picture, by the id of a file the person attached; left out, the one it has is kept."), MaxLength(32)] string? attachment = null,
                                      [Summary("The picture, as a file of the newest version's resources instead."), MaxLength(512)] string? resource = null,
                                      [Summary("Take it out of the showcase instead.")] bool remove = false)
        => runner.RecordingAsync(request, "showcase", RunSteps.Of("showcase"), author => ShowcaseAsync(privateKey, title, description, attachment, resource, remove, author));

    #endregion

    #region Publishing

    /// <summary>
    /// Reads what was counted of a lambda's visitors, and switches counting on.
    /// </summary>
    private async ValueTask<ToolOutcome> ReadAnalyticsAsync(string privateKey, int? days, bool enable, VersionAuthor? author)
    {
        LambdaAnalytics found;

        if (enable)
        {
            found = await analytics.EnableAsync(privateKey, author);

            logger.LogInformation("Switched on analytics of lambda {Lambda}", found.PublicKey);

            if (days != null)
            {
                found = await analytics.GetAsync(privateKey, days);
            }
        }
        else
        {
            found = await analytics.GetAsync(privateKey, days);

            logger.LogInformation("Read analytics of lambda {Lambda} days {Days}", found.PublicKey, found.Shown);
        }

        if (found.Since == null)
        {
            return ToolOutcome.Ok(new
            {
                ok = true,
                enabled = false,
                note = "Analytics are off for this lambda, so nothing about its visitors was counted. The owner switches them on in the editor (Analytics); pass enable: true only when the user asks for it."
            });
        }

        var minutes = Math.Max(1, (int)found.Interval.TotalMinutes);

        return ToolOutcome.Ok(new
        {
            ok = true,
            analytics = AnalyticsResponse.Of(found),
            visitorContent = McpToolFields.VisitorContent,
            note = found.Shown < found.Kept && found.Earliest is { } earliest && earliest < found.From
                ? $"Counted by day in UTC, written down every {minutes} minutes. More is kept than this tier shows: " + ((await catalog.GetAsync(privateKey))?.Above is { } above && above.AnalyticsDays > found.Shown
                    ? $"in the tier '{above.Name}', which whoever runs the installation assigns, the owner sees {above.AnalyticsDays} days of it."
                    : "a tier that shows more shows what was kept as well.")
                : $"Counted by day in UTC, written down every {minutes} minutes - the visits of the last minutes are not in it yet. Views are pages opened, by people and programs alike - botViews are those of programs, so people opened views - botViews; hits are every request; visitors are people who opened a page, counted once a day."
        });
    }

    /// <summary>
    /// Lists a lambda in the showcase, changes its entry or takes it out -
    /// with a picture the person attached or one of the version's resources,
    /// never one sent through the tool.
    /// </summary>
    private async ValueTask<ToolOutcome> ShowcaseAsync(string privateKey, string? title, string? description, string? attachment, string? resource, bool remove,
                                                       VersionAuthor? author)
    {
        if (remove)
        {
            await showcases.RemoveAsync(privateKey);

            logger.LogInformation("Removed lambda {Lambda} from showcase", await lambdas.PublicKeyOfAsync(privateKey));

            return ToolOutcome.Ok(new { ok = true, removed = true });
        }

        byte[]? picture = null;

        if (attachment is { Length: > 0 })
        {
            picture = (await agents.ReadFileAsync(attachment.Trim().ToLowerInvariant()))?.Content
                   ?? throw LambdaException.NotFound("There is no attachment by this id (any more).");
        }
        else if (resource is { Length: > 0 })
        {
            var files = await versions.GetLatestFilesAsync(privateKey);

            var found = files.FirstOrDefault(f => f.Name == resource.Trim().TrimStart('/'))
                     ?? throw LambdaException.NotFound($"The newest version has no file '{resource}'.");

            picture = found.ReadBytes();
        }

        var current = await showcases.GetAsync(privateKey);

        var saved = await showcases.SaveAsync(privateKey, new ShowcaseDraft(title ?? current?.Title, description ?? current?.Description, picture), author);

        logger.LogInformation("Added lambda {Lambda} to showcase as '{Title}'", saved.PublicKey, saved.Title);

        return ToolOutcome.Ok(new { ok = true, saved.Title, saved.Description, listed = true });
    }

    /// <summary>
    /// Reads, publishes or takes down the source of a lambda.
    /// </summary>
    /// <remarks>
    /// One tool rather than three: it is used rarely, and every tool listed is
    /// read by every agent in every conversation.
    /// </remarks>
    private async ValueTask<ToolOutcome> ChangeSourceAsync(string privateKey, string? license, string? author, bool remove, string origin, VersionAuthor? by)
    {
        SourceSettings? source;

        if (remove)
        {
            source = await sources.WithdrawAsync(privateKey);

            logger.LogInformation("Unpublished source of lambda {Lambda}", source?.PublicKey ?? await lambdas.PublicKeyOfAsync(privateKey));

            return ToolOutcome.Ok(new
            {
                ok = true,
                published = false,
                stars = source?.Stars,
                note = "Taken down: the page and the downloads are gone. Whatever somebody downloaded while it was published stays theirs under the license it came with."
            });
        }

        if (license == null && author == null)
        {
            source = await sources.GetAsync(privateKey);

            logger.LogInformation("Read source status of lambda {Lambda}", await lambdas.PublicKeyOfAsync(privateKey));
        }
        else
        {
            source = await sources.PublishAsync(privateKey, new SourceDraft(license, author), by);

            logger.LogInformation("Published source of lambda {Lambda} license {License}", source.PublicKey, source.License);
        }

        if (source is not { Published: true })
        {
            return ToolOutcome.Ok(new
            {
                ok = true,
                published = false,
                stars = source?.Stars,
                licenses = SourceLicenses.All.Select(l => new { l.Id, l.Name, kind = LicenseKindNames.Name(l.Kind) }),
                note = "Not published. Pass license (and author, if the user named one) to publish it - only if the user asked for that."
            });
        }

        var chosen = SourceLicenses.Find(source.License)!;

        return ToolOutcome.Ok(new
        {
            ok = true,
            published = true,
            license = chosen.Id,
            licenseName = chosen.Name,
            source.Author,
            holder = SourceLicenses.Holder(source.Author, source.PublicKey),
            source.Stars,
            url = origin + PlatformRoutes.SourceOf(source.PublicKey),
            note = "Everything in every version is public now, older versions included - code, resources, documentation, tests and the one line each version says it changed. Never write keys, passwords or personal data into files: secrets and the database stay private."
        });
    }

    #endregion

}
