using System.ComponentModel.DataAnnotations;
using System.Text;

using GenHTTP.Api.Content.Documentation;
using GenHTTP.Api.Protocol;

using GenHTTP.Lambda.Infrastructure;
using GenHTTP.Lambda.Services.Guide;

using GenHTTP.Modules.Mcp;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Mcp;

/// <summary>
/// The operator's section of the guide agents read over MCP.
/// </summary>
public sealed class GuideOperatorTools(IGuideService guide, ILogger<GuideOperatorTools> logger)
{

    #region Tools

    [Tool("read_guide", Title = "Read the guide's operator section", ReadOnly = true, Destructive = false, Idempotent = true, OpenWorld = false)]
    [Summary("The operator's own section of the guide agents read (platform_guide on /mcp), last after the platform's sections, with what it may be; whole: true adds the guide as agents read it.")]
    public ValueTask<object> ReadGuide(IRequest request, [Summary("Whether to add the whole guide as agents read it, which is long.")] bool whole = false)
        => Refusing.Async(() => GuideAsync(request, whole));

    [Tool("change_guide_section", Title = "Write the guide's operator section", ReadOnly = false, Destructive = false, Idempotent = true, OpenWorld = false)]
    [Summary("Writes the operator's section of the guide, replacing what it said: rules for agents where the guide leaves them the choice - which languages, a house style, what to call things. It changes nothing the platform requires. A title of one line that is not one of the platform's sections; Markdown without # or ## headings and with every code block closed; read_guide says how long each may be. A link to shared/{name} is one to that shared file (list_shared_files), handed to agents with its address: what is too long for the section goes into a shared text they read with platform_guide. Agents read it from their next platform_guide on.")]
    public ValueTask<object> ChangeGuideSection([Summary("The section's title, one line."), MaxLength(GuideChecks.MaxTitle)] string title,
                                                [Summary("The section's text, in Markdown.")] string text)
        => Refusing.Async(() => ChangeGuideAsync(title, text));

    [Tool("remove_guide_section", Title = "Remove the guide's operator section", ReadOnly = false, Destructive = true, Idempotent = true, OpenWorld = false)]
    [Summary("Removes the operator's section of the guide: agents read only the platform's from their next platform_guide on. Its text is gone - read it with read_guide first and ask the operator before removing it.")]
    public ValueTask<object> RemoveGuideSection()
        => Refusing.Async(RemoveGuideAsync);

    #endregion

    #region Implementation

    private async ValueTask<object> GuideAsync(IRequest request, bool whole)
    {
        var written = whole ? await guide.WriteAsync(RequestOrigin.Of(request)) : null;

        logger.LogInformation("Read guide by operator");

        return new
        {
            section = Describe(guide.Section),
            limits = new { title = GuideChecks.MaxTitle, textBytes = GuideChecks.MaxTextBytes },
            guide = written,
            bytes = written == null ? (int?)null : Encoding.UTF8.GetByteCount(written)
        };
    }

    private static object? Describe(GuideSection? section)
        => section == null ? null : new { title = section.Title, text = section.Text, bytes = section.Bytes };

    private async ValueTask<object> ChangeGuideAsync(string title, string text)
    {
        var section = await guide.ChangeAsync(title, text);

        logger.GuideSectionChanged(section);

        return new { ok = true, section = Describe(section) };
    }

    private async ValueTask<object> RemoveGuideAsync()
    {
        var removed = await guide.RemoveAsync();

        if (removed != null)
        {
            logger.GuideSectionRemoved(removed);
        }

        return new { ok = true, removed = removed?.Title };
    }

    #endregion

}
