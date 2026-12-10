using GenHTTP.Lambda.Services.Agents;

using GenHTTP.Modules.Mcp;

namespace GenHTTP.Lambda.Mcp;

/// <summary>
/// What an MCP tool answered, together with how that answer completes the
/// step recorded for a run of the installation's agent.
/// </summary>
/// <remarks>
/// Kept beside the payload rather than read back by serializing the payload
/// to JSON and probing property names: every tool already holds the typed
/// domain result (version, feature, diagnostics, log lines) when it builds
/// its answer, so step completion is checked by the compiler and adds no
/// serialization round-trip.
/// </remarks>
internal readonly record struct ToolOutcome(object Payload, Func<AgentStep, AgentStep>? Finish = null)
{

    /// <summary>
    /// A successful answer, with an optional step updater for facts the pages
    /// show about what happened (version, feature, online status, diagnostics).
    /// </summary>
    public static ToolOutcome Ok(object payload, Func<AgentStep, AgentStep>? finish = null) => new(payload, finish);

    /// <summary>
    /// A refusal or validation failure returned as a plain error message.
    /// </summary>
    public static ToolOutcome Error(string message) => new(ToolResult.Error(message), step => RunSteps.Problem(step, message));

    /// <summary>
    /// A structured failure (such as compile or deployment diagnostics) that
    /// carries what the agent needs to try again.
    /// </summary>
    public static ToolOutcome Failed(object answer, Func<AgentStep, AgentStep> finish) => new(McpToolRunner.Failed(answer), finish);

}
