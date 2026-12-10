using GenHTTP.Api.Content.Documentation;

namespace GenHTTP.Lambda.Rest.Model;

[Summary("Which version to put online.")]
public sealed record DeploymentRequest(
    [Summary("The number of the version; left out, the newest")]
    int? Version
);
