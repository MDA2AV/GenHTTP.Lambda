using GenHTTP.Api.Content.Documentation;

using GenHTTP.Lambda.Services.Branding;

namespace GenHTTP.Lambda.Rest.Model;

[Summary("What the colours come to in one theme; absent is what the platform's own are drawn in.")]
public sealed record BrandingThemeResponse(
    [Summary("The shades of the accent")]
    BrandingShadesResponse? Accent,
    [Summary("The shades of the second accent")]
    BrandingShadesResponse? Second
)
{

    internal static BrandingThemeResponse Of(BrandLook look, Func<BrandPalette, BrandShades> theme)
        => new(BrandingShadesResponse.Of(Shades(look.AccentShades, theme)),
               BrandingShadesResponse.Of(Shades(look.SecondShades, theme)));

    private static BrandShades? Shades(BrandPalette? palette, Func<BrandPalette, BrandShades> theme) => palette == null ? null : theme(palette);

}
