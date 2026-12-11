using System.Globalization;
using System.Text;
using System.Text.Json;
using System.Xml.Linq;

using GenHTTP.Lambda.Services.Branding;
using GenHTTP.Lambda.Services.Source;

namespace GenHTTP.Lambda.Web;

/// <summary>
/// What crawlers, search engines and agents read at the root of a site to
/// discover what lives here: <c>robots.txt</c>, <c>sitemap.xml</c>,
/// <c>llms.txt</c> and <c>/.well-known/ai-catalog.json</c>.
/// </summary>
public sealed class SiteDiscovery
{

    private static readonly JsonSerializerOptions IndentedJson = new() { WriteIndented = true };

    #region Get-/Setters

    private SitePagesTable Table { get; }

    /// <summary>
    /// The address pages are listed under, without a trailing slash.
    /// </summary>
    private string? PublicUrl { get; }

    #endregion

    #region Initialization

    /// <summary>
    /// Creates a discovery generator backed by the site's table of public pages.
    /// </summary>
    /// <param name="table">The table listing the site's public pages</param>
    /// <param name="publicUrl">Where the installation is found, which addresses are listed under</param>
    public SiteDiscovery(SitePagesTable table, string? publicUrl)
    {
        Table = table;
        PublicUrl = publicUrl;
    }

    #endregion

    #region Functionality

    /// <summary>
    /// What crawlers may visit: the site, but not the API, the editor behind
    /// its keys or the views only an administrator can open.
    /// </summary>
    /// <remarks>
    /// The old addresses of the lambdas below <c>/lambda</c> are not excluded:
    /// they send a crawler on to where each lambda answers now, which is how a
    /// search engine learns that it moved.
    ///
    /// Nor is the part of the API the pages of the published sources are drawn
    /// from: they are not prerendered, and a crawler that renders one may only
    /// fetch what it is allowed to - so without it, it would find each page
    /// named and described, and empty. The same goes for the showcase pictures
    /// those pages show and are previewed with, and for the shared files:
    /// the pages are set in their fonts, and an app may be drawn with a style
    /// sheet that is one, wherever the app answers. The zip of a version stays
    /// out: it is a download, and packing it is work nobody reads. So does
    /// the repository of a published source, which is for git, not a page.
    ///
    /// So do the pages of a source no search engine is to list: its files, its
    /// tests, its changes, its older versions and its pages in any language
    /// but English (the list of the sources, <c>/de/source</c>, stays open).
    /// Every file of every version in every language is far more addresses
    /// than the site has pages, and a crawler visiting a young site rarely
    /// spent its visits on them only to leave them out. Each page says
    /// <c>noindex</c> as well, for a crawler that does not read this file; one
    /// that does never sees it, which is why this suits pages that were never
    /// listed and would not suit taking a listed one out. A page of the
    /// documentation in a folder called <c>files</c> is kept out with them,
    /// since a rule cannot tell where the key ends.
    /// </remarks>
    public string Robots(Brand? brand = null)
    {
        var robots = new StringBuilder();

        robots.Append("User-agent: *\n")
              .Append("Allow: /api/v1/sources/\n")
              .Append("Allow: /api/v1/showcases/\n")
              .Append("Allow: /api/v1/shared/\n");

        // the picture a branded installation's pages show as their icon,
        // which a search engine fetches to show beside its results
        if (brand is { Own: true })
        {
            robots.Append("Allow: /api/v1/system/logo\n");
        }

        robots.Append("Disallow: /api/v1/sources/*/zip\n")
              .Append("Disallow: /source/*.git\n")
              .Append("Disallow: /*/source/*/files/\n")
              .Append("Disallow: /*/source/*/tests$\n")
              .Append("Disallow: /*/source/*/changes$\n")
              .Append("Disallow: /*/source/*?version=\n");

        // a source in another language is the same code and documentation
        // around other words; the list of the sources is translated, and stays
        foreach (var language in SiteLanguages.All.Where(l => l != SiteLanguages.Default))
        {
            robots.Append($"Disallow: /{language}/source/\n");
        }

        robots
              .Append("Disallow: /api/\n")
              .Append("Disallow: /mcp\n")
              .Append("Disallow: /start\n")
              .Append("Disallow: /editor/\n")
              .Append("Disallow: /features/\n")
              .Append("Disallow: /admin\n")
              .Append("Disallow: /logs\n")
              .Append("Disallow: /stats\n");

        if (PublicUrl != null)
        {
            robots.Append($"\nSitemap: {PublicUrl}/sitemap.xml\n");
        }

        return robots.ToString();
    }

    /// <summary>
    /// Every public page in every language, under the public address, each
    /// with the addresses of its translations - or nothing, when there is no
    /// public address to list them under.
    /// </summary>
    /// <remarks>
    /// Never a lambda: a sitemap names pages of the host it is served from,
    /// and every lambda answers at a host of its own.
    /// </remarks>
    /// <param name="sources">The published sources, each a page in English</param>
    public string? Sitemap(IReadOnlyList<SourceAddress>? sources = null)
    {
        if (PublicUrl == null)
        {
            return null;
        }

        XNamespace ns = "http://www.sitemaps.org/schemas/sitemap/0.9";
        XNamespace xhtml = "http://www.w3.org/1999/xhtml";

        var pages = Table.Pages;

        XElement Alternate(string hreflang, string path)
            => new(xhtml + "link",
                   new XAttribute("rel", "alternate"),
                   new XAttribute("hreflang", hreflang),
                   new XAttribute("href", PublicUrl + path));

        var urls = pages.SelectMany(page =>
        {
            var languages = SiteLanguages.All.Where(page.Value.Text.ContainsKey).ToList();

            return languages.Select(language => new XElement(ns + "url",
                new XElement(ns + "loc", PublicUrl + SiteLanguages.In(language, page.Key)),
                languages.SelectMany(other => SiteLanguages.HreflangsOf(other)
                                                           .Select(hreflang => Alternate(hreflang, SiteLanguages.In(other, page.Key)))),
                Alternate("x-default", page.Key)));
        });

        // the catalog of the published sources, which the component of the
        // sources serves beside the site's pages, in every language - once
        // there is something in it
        var catalog = SiteLanguages.All.Select(language => new XElement(ns + "url",
            new XElement(ns + "loc", PublicUrl + SiteLanguages.In(language, "/source")),
            SiteLanguages.All.SelectMany(other => SiteLanguages.HreflangsOf(other).Select(hreflang => Alternate(hreflang, SiteLanguages.In(other, "/source")))),
            Alternate("x-default", "/source")));

        // the page of each published source, when its newest version was saved
        // being when it last changed - in English alone: the code and the
        // documentation are the same in every language, only the words around
        // them are not, so every other language is a copy that is not listed
        var published = (sources ?? []).Select(source => new XElement(ns + "url",
            new XElement(ns + "loc", PublicUrl + SiteLanguages.In(SiteLanguages.Default, $"/source/{source.PublicKey}")),
            source.Updated is { } updated ? new XElement(ns + "lastmod", updated.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture)) : null));

        var sitemap = new XDocument(
            new XDeclaration("1.0", "utf-8", null),
            new XElement(ns + "urlset", new XAttribute(XNamespace.Xmlns + "xhtml", xhtml.NamespaceName), urls, pages.ContainsKey("/source") || (sources ?? []).Count == 0 ? null : catalog, published)
        );

        return sitemap.Declaration + "\n" + sitemap;
    }

    /// <summary>
    /// The site as a language model reads it (<c>llms.txt</c>): what it is,
    /// and a link to each public page and to what an agent works with here.
    /// </summary>
    /// <remarks>
    /// In English, the language models read best. Without a public address
    /// the links are relative, which is less than a model wants but still
    /// points somewhere.
    /// </remarks>
    public string LlmsText(Brand? brand = null)
    {
        var site = (brand ?? Brand.Platform).Name;

        var root = PublicUrl ?? string.Empty;

        var pages = Table.Pages;

        var summary = pages.TryGetValue("/", out var front) && front.Text.TryGetValue("en", out var home)
                          ? home.Description
                          : "Describe an app to an AI agent and get it online with a link to share.";

        var text = new StringBuilder();

        text.Append($"# {site}\n\n")
            .Append($"> {summary}\n\n")
            .Append("An app is a snippet of C# whose GenHTTP handler is served at a public HTTPS address. ")
            .Append("An agent creates, changes and deploys it through the MCP server or the REST API below.\n\n")
            .Append("## Pages\n\n");

        foreach (var (path, entry) in pages)
        {
            if (entry.Text.TryGetValue("en", out var page))
            {
                text.Append($"- [{page.Title}]({root}{SiteLanguages.In("en", path)}): {page.Description}\n");
            }
        }

        text.Append("\n## For agents\n\n")
            .Append($"- [MCP server]({root}/mcp): Streamable HTTP; start with the platform_guide tool\n")
            .Append($"- [REST API]({root}/api/v1/openapi.json): OpenAPI description of the same functionality\n");

        return text.ToString();
    }

    /// <summary>
    /// What an agent can use here, for agents and registries that look for it
    /// (<c>/.well-known/ai-catalog.json</c>, Agentic Resource Discovery) - or
    /// nothing, when there is no public address to name it under.
    /// </summary>
    public string? AiCatalog(Brand? brand = null)
    {
        if (PublicUrl == null)
        {
            return null;
        }

        var site = (brand ?? Brand.Platform).Name;

        var host = new Uri(PublicUrl).Host;

        var catalog = new
        {
            specVersion = "1.0",
            host = new { displayName = site, documentationUrl = $"{PublicUrl}/api/v1/scalar/" },
            entries = new object[]
            {
                new
                {
                    identifier = $"urn:air:{host}:server:lambda",
                    displayName = site,
                    type = "application/mcp-server-card+json",
                    description = "Write, deploy and host small C# web services and sites at a public address.",
                    representativeQueries = new[]
                    {
                        "build a poll and give me a link to share it",
                        "host a small web app an AI agent wrote",
                        "deploy a C# web service to a public HTTPS address"
                    },
                    data = new
                    {
                        name = "dev.genhttp/lambda",
                        title = site,
                        description = "Write, deploy and host small C# web services and sites at a public address.",
                        websiteUrl = PublicUrl,
                        remotes = new[] { new { type = "streamable-http", url = $"{PublicUrl}/mcp" } }
                    }
                },
                new
                {
                    identifier = $"urn:air:{host}:api:lambda",
                    displayName = $"{site} REST API",
                    type = "application/vnd.oai.openapi+json",
                    description = "The same functionality as the MCP server over HTTP; versions can be downloaded and uploaded as a zip, and a feature being worked on downloaded and put back as one.",
                    url = $"{PublicUrl}/api/v1/openapi.json"
                }
            }
        };

        return JsonSerializer.Serialize(catalog, IndentedJson);
    }

    #endregion

}
