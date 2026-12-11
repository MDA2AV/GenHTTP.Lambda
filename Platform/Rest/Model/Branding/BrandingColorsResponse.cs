using GenHTTP.Api.Content.Documentation;

using GenHTTP.Lambda.Services.Branding;

namespace GenHTTP.Lambda.Rest.Model;

[Summary("The colours the pages are drawn in, and what they come to in each theme.")]
public sealed record BrandingColorsResponse(
    [Summary("What links, buttons and marks are drawn in, as `#rrggbb`; absent for the platform's purple")]
    string? Accent,
    [Summary("What is drawn in the purple of the platform's mark otherwise - what is special rather than something to press, such as the production tier - as `#rrggbb`; absent for the platform's")]
    string? Second,
    [Summary("What they come to on a light page")]
    BrandingThemeResponse Light,
    [Summary("What they come to on a dark page")]
    BrandingThemeResponse Dark
)
{

    internal static BrandingColorsResponse Of(BrandLook look)
        => new(look.Accent?.Hex, look.Second?.Hex, BrandingThemeResponse.Of(look, p => p.Light), BrandingThemeResponse.Of(look, p => p.Dark));

}
