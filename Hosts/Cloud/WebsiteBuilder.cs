using GenHTTP.Api.Content;

using GenHTTP.Lambda.Web;

using GenHTTP.Modules.Functional;
using GenHTTP.Modules.Layouting;

namespace GenHTTP.Lambda.Cloud;

public sealed class WebsiteBuilder(LambdaPlatform platform) : IHandlerBuilder<WebsiteBuilder>
{
    private readonly List<IConcernBuilder> _concerns = [];

    private Web.Bundle _bundle = Web.Bundle.Beside("cloud");

    /// <summary>
    /// Where the site's bundle was built to, where it is not beside the host.
    /// </summary>
    public WebsiteBuilder Bundle(string directory)
    {
        _bundle = Web.Bundle.In(directory);
        return this;
    }

    public WebsiteBuilder Add(IConcernBuilder concern)
    {
        _concerns.Add(concern);
        return this;
    }

    public IHandler Build()
    {
        var stats = new CloudStats(platform);

        var pages = SitePages.Create(platform, _bundle)
                             // genhttp.dev says who runs it, and what it is, on its front page
                             .Head(page => page.Path == "/" ? CloudStructuredData.Render("GenHTTP Lambda", page.Description, page.Language) : null)
                             .Catalog()
                             // the features were a page of their own until they became the front page
                             .Moved("/platform", "/");

        // unauthenticated live figures for the cloud landing page, kept out of the shared REST API
        var site = Layout.Create()
                         .Add(Inline.Create().Get("/stats", () => stats.ReadAsync()).Add(new CacheControlBuilder("public, max-age=60")))
                         .Add(pages);

        return Concerns.Chain(_concerns, site.Build());
    }

}
