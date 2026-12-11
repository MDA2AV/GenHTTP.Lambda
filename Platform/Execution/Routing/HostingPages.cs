using System.Text.Encodings.Web;

using GenHTTP.Api.Content;
using GenHTTP.Api.Infrastructure;
using GenHTTP.Api.Protocol;

using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Services.Branding;
using GenHTTP.Lambda.Services.Hosting;
using GenHTTP.Lambda.Web;

using GenHTTP.Modules.IO;

namespace GenHTTP.Lambda.Execution;

/// <summary>
/// The two pages of the hosting domain that are nobody's lambda: the one at
/// its root, and the one at a subdomain nothing answers at - which a host
/// nobody here answers for is shown as well. Both say where the apps here
/// come from and lead to the site.
/// </summary>
/// <remarks>
/// Rendered here, plain and on their own, rather than taken from the bundle of
/// the site: the hosting domain is where strangers' code runs, so none of the
/// site's scripts are served there, and nothing of what the site keeps in a
/// browser is ever on it.
///
/// Their words are the runner's own, in <c>Resources/hosting.json</c> - a
/// table like a bundle's <c>pages.json</c>, translated with the rest - in the
/// language the browser prefers, since a cookie of the site is never sent to
/// this domain. Nothing of a frontend build is needed to draw them. Where they
/// name the installation rather than link to it, they name it as its operator
/// did (see <see cref="Brand"/>), and they are in its colours and fonts.
/// </remarks>
public sealed class HostingPages(LambdaOptions options, IBrandingService branding)
{

    /// <summary>The words of the page at the root of the hosting domain, with <c>{site}</c> where the site goes and <c>{platform}</c> where its name does.</summary>
    public const string HomeTemplate = "hosting:/";

    /// <summary>The words of a subdomain nothing answers at, with <c>{address}</c> and <c>{site}</c>.</summary>
    public const string MissingTemplate = "hosting:/:key";

    private const string ImprintTemplate = "hosting:/imprint";

    private const string PrivacyTemplate = "hosting:/privacy";

    private readonly SitePagesTable table = SitePagesTable.From(Words.Value);

    private static readonly Lazy<string> Words = new(() =>
    {
        using var stream = typeof(HostingPages).Assembly.GetManifestResourceStream("GenHTTP.Lambda.Execution.Resources.hosting.json")
                           ?? throw new InvalidOperationException("The words of the hosting pages are missing from the assembly.");

        using var reader = new StreamReader(stream);

        return reader.ReadToEnd();
    });

    private static readonly SiteText HomeFallback = new("Apps made with {platform}",
        "The apps on this domain were built with {platform}, each at an address of its own. To build one of your own, go to {site}.");

    private static readonly SiteText MissingFallback = new("Nothing is running here",
        "No app is online at {address}. It may have been taken offline or removed, or there never was one. To build one of your own, go to {site}.");

    private static readonly SiteText ImprintFallback = new("Legal Notice", string.Empty);

    private static readonly SiteText PrivacyFallback = new("Privacy Policy", string.Empty);

    private static readonly HtmlEncoder Html = HtmlEncoder.Create(System.Text.Unicode.UnicodeRanges.All);

    #region Functionality

    /// <summary>
    /// What answers at the root of the hosting domain, and below it.
    /// </summary>
    /// <remarks>
    /// Any other path there is not found, but says the same: whoever typed it
    /// was looking for an app here.
    /// </remarks>
    public IHandler CreateHome() => new Home(this);

    /// <summary>
    /// What answers at a host the installation does not answer for, on
    /// every path: that no app is online there.
    /// </summary>
    /// <remarks>
    /// Such a host is usually a domain pointed at the server before it is
    /// given to a lambda - its certificate is issued first - or after it was
    /// taken off one. Served the site, it was a copy of the site at somebody
    /// else's name, which crawlers found, kept and came back to long after
    /// the domain was a lambda's, whose pages then answered for paths it
    /// never had. A page that is not found lets them go.
    /// </remarks>
    public IHandler CreateUnknown() => new Unknown(this);

    /// <summary>
    /// What a request is told at a subdomain of the hosting domain no lambda
    /// is online at, and at a host nobody here answers for - a page for a
    /// browser, a line of JSON for anything else.
    /// </summary>
    public IResponse Missing(IRequest request, string host)
    {
        var accepted = request.Header.Headers.GetEntry("Accept");

        if (accepted == null || !accepted.Contains("text/html", StringComparison.OrdinalIgnoreCase))
        {
            return request.Respond()
                          .Status(ResponseStatus.NotFound)
                          .Content($$"""{"error":{{System.Text.Json.JsonSerializer.Serialize($"There is no lambda online at {host}.")}}}""", ContentType.ApplicationJson)
                          .Build();
        }

        return Render(request, ResponseStatus.NotFound, MissingTemplate, MissingFallback, host);
    }

    private IResponse Render(IRequest request, ResponseStatus status, string template, SiteText fallback, string host)
    {
        var preferred = SiteLanguages.Negotiate(null, request.Header.Headers.GetEntry("Accept-Language"));

        var (language, text) = table.Words(template, preferred, fallback);

        return request.Respond()
                      .Status(status)
                      .Content(Markup(language, text, host), ContentType.TextHtml)
                      .Header("Content-Language", SiteLanguages.TagOf(language))
                      .Header("Vary", "Accept-Language")
                      .Header("Cache-Control", "no-cache")
                      .Build();
    }

    private string Markup(string language, SiteText text, string host)
    {
        // the site as a link where the installation names its address, and
        // by its name where it does not
        var named = branding.Current.Name;

        var site = options.PublicUrl is { } url
                       ? $"<a href=\"{Html.Encode(url + "/")}\">{Html.Encode(new Uri(url).Authority)}</a>"
                       : Html.Encode(named);

        var title = Html.Encode(text.Title.Replace("{platform}", named, StringComparison.Ordinal));

        var description = Html.Encode(text.Description).Replace(Html.Encode("{address}"), $"<strong>{Html.Encode(host)}</strong>", StringComparison.Ordinal)
                                                       .Replace(Html.Encode("{site}"), site, StringComparison.Ordinal)
                                                       .Replace(Html.Encode("{platform}"), Html.Encode(named), StringComparison.Ordinal);

        var summary = Html.Encode(text.Description.Replace("{address}", host, StringComparison.Ordinal)
                                                  .Replace("{site}", options.PublicUrl is { } address ? new Uri(address).Authority : named, StringComparison.Ordinal)
                                                  .Replace("{platform}", named, StringComparison.Ordinal));

        // who runs it and what is recorded of a visit, on the site's pages
        // for both - where it has them - named as the site names them
        var legal = options.LegalPages && options.PublicUrl is { } root
                        ? $"<small>{Legal(root, language, "/imprint", ImprintTemplate, ImprintFallback)} · {Legal(root, language, "/privacy", PrivacyTemplate, PrivacyFallback)}</small>"
                        : string.Empty;

        var look = branding.Current.Look;

        // the shades the pages of the platform draw a link in (the kit's accent-600 and accent-400)
        var link = look.AccentShades?.Light.Text.Hex ?? "#5f1fa6";
        var linkAtNight = look.AccentShades?.Dark.Tint.Hex ?? "#c99bff";

        // the installation's fonts are the platform's to serve, which answers
        // elsewhere - so they are only there where it says where
        var fonts = options.PublicUrl is { } platform ? look.FontsFor(platform, "ui-sans-serif, system-ui, sans-serif") : string.Empty;

        return $$"""
            <!doctype html>
            <html lang="{{SiteLanguages.TagOf(language)}}">
            <head>
                <meta charset="utf-8">
                <meta name="viewport" content="width=device-width, initial-scale=1">
                <title>{{title}}</title>
                <meta name="description" content="{{summary}}">
                <style>
                    :root { color-scheme: dark light; }
                    body { margin: 0; min-height: 100vh; display: grid; place-items: center;
                           background: #f8f5ee; color: #1d1a17;
                           font: 16px/1.6 ui-sans-serif, system-ui, sans-serif; }
                    @media (prefers-color-scheme: dark) { body { background: #151311; color: #f4eee5; } }
                    main { max-width: 36rem; padding: 2rem; }
                    h1 { font-size: 1.5rem; margin: 0 0 .75rem; }
                    p { margin: 0; opacity: .85; }
                    a { color: {{link}}; }
                    @media (prefers-color-scheme: dark) { a { color: {{linkAtNight}}; } }
                    small { display: block; margin-top: 2rem; font-size: .8rem; opacity: .65; }
                    small a { color: inherit; }
                    {{fonts}}
                </style>
            </head>
            <body>
            <main>
                <h1>{{title}}</h1>
                <p>{{description}}</p>
                {{legal}}
            </main>
            </body>
            </html>
            """;
    }

    private string Legal(string root, string language, string page, string template, SiteText fallback)
    {
        var (written, words) = table.Words(template, language, fallback);

        return $"<a href=\"{Html.Encode(root + SiteLanguages.In(written, page))}\">{Html.Encode(words.Title)}</a>";
    }

    #endregion

    #region Types

    /// <summary>
    /// The root of the hosting domain.
    /// </summary>
    private sealed class Home(HostingPages pages) : IHandler
    {

        public ValueTask PrepareAsync(IServer server) => ValueTask.CompletedTask;

        public ValueTask<IResponse?> HandleAsync(IRequest request)
        {
            var status = request.Header.Path.ToString() == "/" ? ResponseStatus.Ok : ResponseStatus.NotFound;

            return new(pages.Render(request, status, HomeTemplate, HomeFallback, request.GetHost()?.Name ?? string.Empty));
        }

    }

    /// <summary>
    /// A host nobody here answers for.
    /// </summary>
    private sealed class Unknown(HostingPages pages) : IHandler
    {

        public ValueTask PrepareAsync(IServer server) => ValueTask.CompletedTask;

        public ValueTask<IResponse?> HandleAsync(IRequest request) => new(pages.Missing(request, request.GetHost()?.Name ?? string.Empty));

    }

    #endregion

}
