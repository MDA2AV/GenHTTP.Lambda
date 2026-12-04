using GenHTTP.Lambda.Integrations.Agents;

namespace GenHTTP.Lambda.Services.Agents;

/// <summary>
/// What a web reading scope is called wherever it leaves the platform - the
/// API, the operator's MCP endpoint and the offer the pages read.
/// </summary>
/// <remarks>
/// Spelled out rather than taken from the enum, so a rename in the code does
/// not rename what callers read.
/// </remarks>
public static class AgentWebScopeNames
{

    public static string Name(AgentWebScope scope) => scope switch
    {
        AgentWebScope.NamedSites => "named",
        AgentWebScope.Any => "any",
        _ => "none"
    };

}
