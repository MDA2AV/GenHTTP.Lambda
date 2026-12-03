using System.Text.Json;

using GenHTTP.Lambda.Services.Branding;

namespace GenHTTP.Lambda.Web;

/// <summary>
/// The table of public pages a bundle ships in <c>pages.json</c> (or that an
/// assembly embeds for pages the server draws on its own): which paths are
/// public pages, what each is called in every language, and the wording
/// templates used for dynamic pages such as published sources.
/// </summary>
/// <remarks>
/// Kept in memory as a snapshot holding both the raw table (including templates
/// whose addresses contain placeholders like <c>/source/:key</c>) and the
/// pre-filtered non-template pages, together with pre-resolved
/// <see cref="SitePage"/> records per localized path, so request-time lookups
/// allocate nothing. The snapshot is replaced only when the file on disk has a
/// newer modification timestamp, so <c>npm run build</c> updates a running
/// server without restart.
/// </remarks>
public sealed class SitePagesTable
{

    private static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web);

    private static readonly IReadOnlyDictionary<string, SiteEntry> EmptyEntries = new Dictionary<string, SiteEntry>();

    private static readonly IReadOnlyDictionary<string, SitePage> EmptyResolved = new Dictionary<string, SitePage>();

    /// <summary>
    /// The entry of <c>pages.json</c> that names the page of every published
    /// source, with <c>{name}</c> where the name of the lambda goes.
    /// </summary>
    /// <remarks>
    /// A template rather than a page: its address has a placeholder in it, so
    /// it is never looked up, listed or rendered as one - only its words are
    /// used, which is how a page the build cannot know is named in every
    /// language the build does know.
    /// </remarks>
    public const string SourceTemplate = "/source/:key";

    /// <summary>
    /// What the page of a published source is called where the build named it
    /// nothing.
    /// </summary>
    private static readonly SiteText SourceFallback = new("{name} - Source code",
        "The source code of {name}, an app built with {platform}: read it, download it and run it anywhere.");

    private volatile PagesSnapshot? _snapshot;

    #region Get-/Setters

    private string? PageFile { get; }

    /// <summary>
    /// The snapshot where the table is given directly rather than read from a bundle.
    /// </summary>
    private PagesSnapshot? Fixed { get; }

    /// <summary>
    /// The pages of the build, without the templates for the pages it cannot
    /// know - whose addresses have a placeholder in them.
    /// </summary>
    public IReadOnlyDictionary<string, SiteEntry> Pages => Snapshot().Pages;

    /// <summary>
    /// Whether the build named any public pages at all.
    /// </summary>
    public bool HasPages => Snapshot().Pages.Count > 0;

    #endregion

    #region Initialization

    /// <summary>
    /// The pages of a bundle, named by the table its build put beside them.
    /// </summary>
    /// <param name="bundle">The bundle whose table it is</param>
    public SitePagesTable(Bundle bundle)
    {
        PageFile = bundle.PageFile;
    }

    private SitePagesTable(IReadOnlyDictionary<string, SiteEntry> table)
    {
        Fixed = PagesSnapshot.Of(DateTime.MinValue, table);
    }

    /// <summary>
    /// A table that is part of an assembly rather than of a bundle - the words
    /// of pages the server draws on its own.
    /// </summary>
    public static SitePagesTable From(string json)
        => new(JsonSerializer.Deserialize<Dictionary<string, SiteEntry>>(json, Json) ?? []);

    #endregion

    #region Functionality

    /// <summary>
    /// The public page at the given path, in the language the path names - or
    /// nothing, for a path that has no language or is no page.
    /// </summary>
    public SitePage? Find(string path) => Snapshot().Resolved.GetValueOrDefault(Normalize(path));

    /// <summary>
    /// Whether the path is a public page asked for without a language.
    /// </summary>
    public bool IsPage(string path) => Snapshot().Pages.ContainsKey(Normalize(path));

    /// <summary>
    /// The languages the page of a published source is written in, or all
    /// supported languages where the table has no source template.
    /// </summary>
    public IReadOnlyList<string> SourceLanguages() => Snapshot().SourceLanguages;

    /// <summary>
    /// The page of a published source, in a language: named after the lambda
    /// in the words the build gave the page, and described by what the lambda
    /// says it is.
    /// </summary>
    /// <param name="language">The language the page is requested in</param>
    /// <param name="path">Its path without a language: /source/{key}, and whatever follows</param>
    /// <param name="name">What the lambda is called</param>
    /// <param name="about">What it says it is, if it says</param>
    /// <param name="image">Its picture on the showcase, if it has one</param>
    /// <param name="brand">The installation it is published on, which the words name with <c>{platform}</c></param>
    public SitePage Source(string language, string path, string name, string? about, string? image, Brand? brand = null)
    {
        var platform = (brand ?? Brand.Platform).Name;

        var snapshot = Snapshot();
        var entry = snapshot.All.GetValueOrDefault(SourceTemplate);

        var text = entry?.Text.GetValueOrDefault(language) ?? entry?.Text.GetValueOrDefault(SiteLanguages.Default) ?? SourceFallback;

        var languages = snapshot.SourceLanguages.Contains(language)
                            ? snapshot.SourceLanguages
                            : [.. snapshot.SourceLanguages, language];

        var description = string.IsNullOrWhiteSpace(about)
                              ? text.Description.Replace("{name}", name, StringComparison.Ordinal).Replace("{platform}", platform, StringComparison.Ordinal)
                              : about;

        return new SitePage(language, path, text.Title.Replace("{name}", name, StringComparison.Ordinal).Replace("{platform}", platform, StringComparison.Ordinal), description, languages,
                            image ?? text.Image ?? entry?.Image);
    }

    /// <summary>
    /// The words of a template in a language, in English where the build wrote
    /// none in that one, and the given ones where there is no build.
    /// </summary>
    /// <returns>The language the words are in, and the words</returns>
    public (string Language, SiteText Text) Words(string template, string language, SiteText fallback)
    {
        var entry = Snapshot().All.GetValueOrDefault(template);

        if (entry?.Text.GetValueOrDefault(language) is { } text)
        {
            return (language, text);
        }

        return (SiteLanguages.Default, entry?.Text.GetValueOrDefault(SiteLanguages.Default) ?? fallback);
    }

    /// <summary>
    /// A path the way the table spells it: "/docs/" is "/docs".
    /// </summary>
    public static string Normalize(string path)
        => path.Length > 1 ? path.TrimEnd('/') : path;

    /// <remarks>
    /// Held in memory and only read again once the file on disk is newer -
    /// "npm run build" updates a running server. It was read on every page
    /// that asked, which was fine while only the site's public pages did; the
    /// pages of the hosting domain answer any name below it, which whoever
    /// likes can make up, so parsing it there would be work anybody could have
    /// done on the reactor for nothing.
    /// </remarks>
    private PagesSnapshot Snapshot()
    {
        if (Fixed != null || PageFile == null)
        {
            return Fixed ?? PagesSnapshot.Empty(DateTime.MinValue);
        }

        var written = File.GetLastWriteTimeUtc(PageFile);

        if (_snapshot is { } known && known.Written == written)
        {
            return known;
        }

        PagesSnapshot next;

        try
        {
            var entries = JsonSerializer.Deserialize<Dictionary<string, SiteEntry>>(File.ReadAllText(PageFile), Json);

            next = entries != null ? PagesSnapshot.Of(written, entries) : PagesSnapshot.Empty(written);
        }
        catch (Exception e) when (e is IOException or JsonException)
        {
            // no build, or a broken one: the pages are still served, unnamed
            next = PagesSnapshot.Empty(written);
        }

        _snapshot = next;

        return next;
    }

    #endregion

    #region Types

    private sealed record PagesSnapshot(
        DateTime Written,
        IReadOnlyDictionary<string, SiteEntry> All,
        IReadOnlyDictionary<string, SiteEntry> Pages,
        IReadOnlyDictionary<string, SitePage> Resolved,
        IReadOnlyList<string> SourceLanguages)
    {

        public static PagesSnapshot Empty(DateTime written)
            => new(written, EmptyEntries, EmptyEntries, EmptyResolved, SiteLanguages.All);

        public static PagesSnapshot Of(DateTime written, IReadOnlyDictionary<string, SiteEntry> all)
        {
            if (all.Count == 0)
            {
                return Empty(written);
            }

            var pages = new Dictionary<string, SiteEntry>();
            var resolved = new Dictionary<string, SitePage>();

            foreach (var (path, entry) in all)
            {
                if (path.Contains(':'))
                {
                    continue;
                }

                pages[path] = entry;

                // the languages it is written in, which are all it may name as its translations
                var languages = SiteLanguages.All.Where(entry.Text.ContainsKey).ToList();

                foreach (var language in languages)
                {
                    var text = entry.Text[language];
                    var localized = path == "/" ? $"/{language}" : $"/{language}{path}";

                    // the picture drawn in its language, where there is one, and the page's own otherwise
                    resolved[localized] = new SitePage(language, path, text.Title, text.Description, languages, text.Image ?? entry.Image);
                }
            }

            var source = all.GetValueOrDefault(SourceTemplate);

            IReadOnlyList<string> sourceLanguages = source != null
                ? SiteLanguages.All.Where(source.Text.ContainsKey).ToList()
                : SiteLanguages.All;

            return new PagesSnapshot(
                written,
                all,
                pages.Count == 0 ? EmptyEntries : pages,
                resolved.Count == 0 ? EmptyResolved : resolved,
                sourceLanguages
            );
        }

    }

    #endregion

}
