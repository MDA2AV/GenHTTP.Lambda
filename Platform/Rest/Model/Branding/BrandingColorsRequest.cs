using GenHTTP.Api.Content.Documentation;

namespace GenHTTP.Lambda.Rest.Model;

[Summary("The colours of the pages. The two are set together: one that is empty or left out is given back to the platform's.")]
public sealed record BrandingColorsRequest(
    [Summary("What links, buttons and marks are drawn in, as `#rrggbb`")]
    string? Accent = null,
    [Summary("What is drawn in the purple of the platform's mark otherwise - what is special rather than something to press, such as the production tier - as `#rrggbb`")]
    string? Second = null
);
