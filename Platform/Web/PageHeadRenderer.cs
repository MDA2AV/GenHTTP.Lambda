using System.Text;
using System.Text.Encodings.Web;
using System.Text.RegularExpressions;

using GenHTTP.Lambda.Services.Branding;

namespace GenHTTP.Lambda.Web;

/// <summary>
/// Writes a page's language, title, description, link-preview metadata,
/// canonical address and translation links into the <c>&lt;head&gt;</c> of an
/// index page before it is sent.
/// </summary>
/// <remarks>
/// Every route is answered with the same index page, and the client names the
/// page once its script runs. A crawler that runs no script, and every chat
/// that unfurls a link, never sees that - to them each page was the front
/// page. So the public pages are named here, in the markup, before it is sent.
///
/// Existing <c>&lt;meta&gt;</c> tags are updated or removed in a single pass
/// using compile-time generated regular expressions, and any missing tags,
/// canonical link and <c>hreflang</c> alternates are inserted once before
/// <c>&lt;/head&gt;</c>.
///
/// Each is named for the installation it is answered by: GenHTTP Lambda, or
/// what its operator named it (see <see cref="Brand"/>), which is handed in
/// as a page is rendered, since the operator may change it any time.
/// </remarks>
public sealed partial class PageHeadRenderer
{

    /// <summary>
    /// The picture shown for a page that has none of its own.
    /// </summary>
    private const string DefaultImage = "/social/default.png";

    /// <summary>
    /// Escapes what markup needs escaped and leaves every language's letters
    /// as they are - a title reads "veröffentlichen", not "ver&amp;#246;ffentlichen".
    /// </summary>
    private static readonly HtmlEncoder Html = HtmlEncoder.Create(System.Text.Unicode.UnicodeRanges.All);

    [GeneratedRegex("<title>.*?</title>", RegexOptions.Singleline | RegexOptions.IgnoreCase)]
    private static partial Regex TitleTag();

    [GeneratedRegex("<html\\b[^>]*>", RegexOptions.IgnoreCase)]
    private static partial Regex HtmlTag();

    [GeneratedRegex("\\slang=\"[^\"]*\"", RegexOptions.IgnoreCase)]
    private static partial Regex LangAttribute();

    [GeneratedRegex("<meta\\s+(name|property)=\"([^\"]+)\"[^>]*>(\\s*)", RegexOptions.IgnoreCase)]
    private static partial Regex MetaTag();

    #region Get-/Setters

    /// <summary>
    /// The address pages are canonical under, without a trailing slash.
    /// </summary>
    private string? PublicUrl { get; }

    #endregion

    #region Initialization

    /// <summary>
    /// Creates a head renderer for pages served under the given public address.
    /// </summary>
    /// <param name="publicUrl">Where the installation is found, which addresses are canonical under</param>
    public PageHeadRenderer(string? publicUrl)
    {
        PublicUrl = publicUrl;
    }

    #endregion

    #region Functionality

    /// <summary>
    /// The page of a published source, named, with what a search engine is
    /// told about the code beside it in schema.org terms.
    /// </summary>
    public string RenderSource(string markup, SitePage page, SourceSchema schema, Brand? brand = null)
    {
        markup = Render(markup, page, brand);

        return PublicUrl == null ? markup : InHead(markup, StructuredData.RenderSource(schema, PublicUrl, SiteLanguages.In(page.Language, page.Path), page.Language));
    }

    /// <summary>
    /// The index page, named as the given page and in its language, on the
    /// installation of the given brand - the platform's own, where none is given.
    /// </summary>
    public string Render(string markup, SitePage page, Brand? brand = null)
    {
        brand ??= Brand.Platform;

        var title = Encode($"{page.Title} - {brand.Name}");
        var description = Encode(page.Description);
        var locale = SiteLanguages.Locales[page.Language];

        // a preview needs the full address of the picture, which only the
        // public address can give - without it, the path is still better than
        // the front page's picture on every page
        string? picture = page.Image ?? DefaultImage;
        var imageType = ImageTypeOf(page, picture);

        string? twitterCard = null;
        var removeImages = false;

        // the site's own pictures have the platform's name drawn into them, so
        // a branded installation's pages are previewed with its logo instead -
        // small, beside the words - or with none where a network would not
        // draw it; a lambda's own picture is the lambda's, whoever runs it
        if (brand.Own && page.ImageType == null)
        {
            twitterCard = "summary";

            if (brand.Picture is { Raster: true } logo)
            {
                picture = brand.PicturePath!;
                imageType = logo.Type;
            }
            else
            {
                picture = null;
                removeImages = true;
            }
        }

        var image = picture != null ? Encode((PublicUrl ?? string.Empty) + picture) : null;
        var address = PublicUrl != null ? Encode(PublicUrl + SiteLanguages.In(page.Language, page.Path)) : null;

        if (HtmlTag().Match(markup) is { Success: true } html)
        {
            markup = string.Concat(markup.AsSpan(0, html.Index), Lang(html.Value, SiteLanguages.TagOf(page.Language)), markup.AsSpan(html.Index + html.Length));
        }

        if (TitleTag().Match(markup) is { Success: true } titleMatch)
        {
            markup = string.Concat(markup.AsSpan(0, titleMatch.Index), $"<title>{title}</title>", markup.AsSpan(titleMatch.Index + titleMatch.Length));
        }

        var seen = MetaSlot.None;

        markup = MetaTag().Replace(markup, match =>
        {
            var slot = SlotOf(match.Groups[1].ValueSpan, match.Groups[2].ValueSpan);

            if (slot == MetaSlot.None || (seen & slot) != 0)
            {
                return match.Value;
            }

            var replacement = slot switch
            {
                MetaSlot.Description => Meta("name", "description", description),
                MetaSlot.OgTitle => Meta("property", "og:title", title),
                MetaSlot.OgDescription => Meta("property", "og:description", description),
                MetaSlot.TwitterTitle => Meta("name", "twitter:title", title),
                MetaSlot.TwitterDescription => Meta("name", "twitter:description", description),
                MetaSlot.OgLocale => Meta("property", "og:locale", locale),
                MetaSlot.TwitterCard when twitterCard != null => Meta("name", "twitter:card", twitterCard),
                MetaSlot.OgImage when image != null => Meta("property", "og:image", image),
                MetaSlot.OgImageType when image != null => Meta("property", "og:image:type", imageType),
                MetaSlot.OgImageAlt when image != null => Meta("property", "og:image:alt", title),
                MetaSlot.TwitterImage when image != null => Meta("name", "twitter:image", image),
                MetaSlot.OgUrl when address != null => Meta("property", "og:url", address),
                MetaSlot.OgImage or MetaSlot.OgImageType or MetaSlot.OgImageAlt or MetaSlot.TwitterImage when removeImages => string.Empty,
                _ => null
            };

            if (replacement == null)
            {
                return match.Value;
            }

            seen |= slot;

            return replacement.Length == 0 ? string.Empty : replacement + match.Groups[3].Value;
        });

        var additions = new StringBuilder();

        void AppendIfMissing(MetaSlot slot, string attribute, string key, string value)
        {
            if ((seen & slot) == 0)
            {
                additions.Append(Meta(attribute, key, value)).Append('\n');
            }
        }

        AppendIfMissing(MetaSlot.Description, "name", "description", description);
        AppendIfMissing(MetaSlot.OgTitle, "property", "og:title", title);
        AppendIfMissing(MetaSlot.OgDescription, "property", "og:description", description);
        AppendIfMissing(MetaSlot.TwitterTitle, "name", "twitter:title", title);
        AppendIfMissing(MetaSlot.TwitterDescription, "name", "twitter:description", description);
        AppendIfMissing(MetaSlot.OgLocale, "property", "og:locale", locale);

        // which other languages the preview is written in
        foreach (var other in page.Languages)
        {
            if (other != page.Language)
            {
                additions.Append("<meta property=\"og:locale:alternate\" content=\"")
                         .Append(SiteLanguages.Locales[other])
                         .Append("\" />\n");
            }
        }

        if (twitterCard != null)
        {
            AppendIfMissing(MetaSlot.TwitterCard, "name", "twitter:card", twitterCard);
        }

        if (image != null)
        {
            AppendIfMissing(MetaSlot.OgImage, "property", "og:image", image);
            AppendIfMissing(MetaSlot.OgImageType, "property", "og:image:type", imageType);
            AppendIfMissing(MetaSlot.OgImageAlt, "property", "og:image:alt", title);
            AppendIfMissing(MetaSlot.TwitterImage, "name", "twitter:image", image);
        }

        if (address != null)
        {
            AppendIfMissing(MetaSlot.OgUrl, "property", "og:url", address);
        }

        // a page left out of a search names no canonical address: one that
        // pointed elsewhere would contradict it, and one of its own would
        // offer it as the page to list
        if (!page.Indexed)
        {
            additions.Append("<meta name=\"robots\" content=\"noindex\" />\n");
        }
        else if (address != null)
        {
            additions.Append("<link rel=\"canonical\" href=\"").Append(address).Append("\" />\n");

            // a page in one language has no translations to name, and none
            // to send a visitor on to
            if (page.Languages.Count > 1)
            {
                AppendAlternates(additions, page);
            }
        }

        if (additions.Length > 0)
        {
            var end = markup.IndexOf("</head>", StringComparison.OrdinalIgnoreCase);

            if (end >= 0)
            {
                markup = markup.Insert(end, additions.ToString());
            }
        }

        return markup;
    }

    /// <summary>
    /// Inserts an element immediately before <c>&lt;/head&gt;</c>.
    /// </summary>
    public static string InHead(string markup, string element)
    {
        var end = markup.IndexOf("</head>", StringComparison.OrdinalIgnoreCase);

        return end < 0 ? markup : markup.Insert(end, element + "\n");
    }

    /// <summary>
    /// The page in every language it is written in, and without one for a
    /// visitor matching none of them - where they are sent on to the language
    /// they prefer.
    /// </summary>
    private void AppendAlternates(StringBuilder target, SitePage page)
    {
        foreach (var language in page.Languages)
        {
            var href = Encode(PublicUrl + SiteLanguages.In(language, page.Path));

            foreach (var hreflang in SiteLanguages.HreflangsOf(language))
            {
                target.Append("<link rel=\"alternate\" hreflang=\"")
                      .Append(hreflang)
                      .Append("\" href=\"")
                      .Append(href)
                      .Append("\" />\n");
            }
        }

        target.Append("<link rel=\"alternate\" hreflang=\"x-default\" href=\"")
              .Append(Encode(PublicUrl + page.Path))
              .Append("\" />\n");
    }

    private static string Encode(string value) => Html.Encode(value);

    private static string Meta(string attribute, string key, string value)
        => $"<meta {attribute}=\"{key}\" content=\"{value}\" />";

    /// <summary>
    /// What a picture is, by its name: the previews in English are PNG, the
    /// ones in the other languages JPEG, which is a fifth of the size.
    /// </summary>
    private static string ImageType(string path)
        => path.EndsWith(".jpg", StringComparison.OrdinalIgnoreCase) || path.EndsWith(".jpeg", StringComparison.OrdinalIgnoreCase)
               ? "image/jpeg"
               : "image/png";

    /// <summary>
    /// The type of a picture that is not one of the site's own, as it was
    /// sniffed when it was uploaded - or what its name says.
    /// </summary>
    private static string ImageTypeOf(SitePage page, string picture) => page.ImageType ?? ImageType(picture);

    /// <summary>
    /// The opening tag of the document, in the given language.
    /// </summary>
    private static string Lang(string tag, string language)
    {
        var attribute = $" lang=\"{language}\"";
        var match = LangAttribute().Match(tag);

        return match.Success
                   ? string.Concat(tag.AsSpan(0, match.Index), attribute, tag.AsSpan(match.Index + match.Length))
                   : tag.Insert("<html".Length, attribute);
    }

    private static MetaSlot SlotOf(ReadOnlySpan<char> attribute, ReadOnlySpan<char> key)
    {
        if (attribute.Equals("name", StringComparison.OrdinalIgnoreCase))
        {
            if (key.Equals("description", StringComparison.OrdinalIgnoreCase)) return MetaSlot.Description;
            if (key.Equals("twitter:title", StringComparison.OrdinalIgnoreCase)) return MetaSlot.TwitterTitle;
            if (key.Equals("twitter:description", StringComparison.OrdinalIgnoreCase)) return MetaSlot.TwitterDescription;
            if (key.Equals("twitter:card", StringComparison.OrdinalIgnoreCase)) return MetaSlot.TwitterCard;
            if (key.Equals("twitter:image", StringComparison.OrdinalIgnoreCase)) return MetaSlot.TwitterImage;

            return MetaSlot.None;
        }

        if (attribute.Equals("property", StringComparison.OrdinalIgnoreCase))
        {
            if (key.Equals("og:title", StringComparison.OrdinalIgnoreCase)) return MetaSlot.OgTitle;
            if (key.Equals("og:description", StringComparison.OrdinalIgnoreCase)) return MetaSlot.OgDescription;
            if (key.Equals("og:locale", StringComparison.OrdinalIgnoreCase)) return MetaSlot.OgLocale;
            if (key.Equals("og:image", StringComparison.OrdinalIgnoreCase)) return MetaSlot.OgImage;
            if (key.Equals("og:image:type", StringComparison.OrdinalIgnoreCase)) return MetaSlot.OgImageType;
            if (key.Equals("og:image:alt", StringComparison.OrdinalIgnoreCase)) return MetaSlot.OgImageAlt;
            if (key.Equals("og:url", StringComparison.OrdinalIgnoreCase)) return MetaSlot.OgUrl;
        }

        return MetaSlot.None;
    }

    #endregion

    #region Types

    [Flags]
    private enum MetaSlot
    {
        None = 0,
        Description = 1 << 0,
        OgTitle = 1 << 1,
        OgDescription = 1 << 2,
        TwitterTitle = 1 << 3,
        TwitterDescription = 1 << 4,
        OgLocale = 1 << 5,
        TwitterCard = 1 << 6,
        OgImage = 1 << 7,
        OgImageType = 1 << 8,
        OgImageAlt = 1 << 9,
        TwitterImage = 1 << 10,
        OgUrl = 1 << 11
    }

    #endregion

}
