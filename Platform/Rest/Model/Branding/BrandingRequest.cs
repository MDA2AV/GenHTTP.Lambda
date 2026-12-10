using GenHTTP.Api.Content.Documentation;

namespace GenHTTP.Lambda.Rest.Model;

[Summary("What the installation is called.")]
public sealed record BrandingRequest(
    [Summary("The name its pages show, one line of at most 40 characters; empty or absent gives it back the platform's own name")]
    string? Name = null
);
