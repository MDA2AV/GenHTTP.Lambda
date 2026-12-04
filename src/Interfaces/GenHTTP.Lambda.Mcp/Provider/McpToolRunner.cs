using System.Text.Json;
using System.Text.Json.Serialization;

using GenHTTP.Api.Protocol;

using GenHTTP.Lambda.Infrastructure;
using GenHTTP.Lambda.Services.Agents;
using GenHTTP.Lambda.Services.Features;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Services.Meta.Model;

using GenHTTP.Modules.Mcp;

namespace GenHTTP.Lambda.Mcp;

/// <summary>
/// Executes public MCP tools with consistent refusal handling, owner-only
/// enforcement, agent step recording, and target resolution for logging.
/// </summary>
/// <remarks>
/// Shared across the tool classes registered on <see cref="McpEndpoint"/> so
/// every tool enforces the same rules without duplicating step bookkeeping or
/// exception translation.
/// </remarks>
internal sealed class McpToolRunner(IAgentJournal journal, ILambdaLookup meta, IFeatureService features)
{

    /// <summary>
    /// What only the owner does, which a run of the installation's agent is
    /// refused whatever agent it is - the platform holds the rule, not the
    /// agent's list of tools.
    /// </summary>
    private static readonly HashSet<string> OwnersOnly = ["set_secret", "delete_secret"];

    /// <summary>
    /// Matches the MCP module's JSON serialization settings for tools that
    /// embed serialized metadata alongside binary content (such as images).
    /// </summary>
    internal static readonly JsonSerializerOptions AnswerFormat = new(JsonSerializerDefaults.Web)
    {
        DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull,
        Converters = { new JsonStringEnumConverter() }
    };

    #region Functionality

    /// <summary>
    /// Runs a tool, turning a <see cref="LambdaException"/> into an error
    /// answer that explains why, and - for a call of a run of the
    /// installation's agent - records it as a step of the run: as it begins,
    /// and with how it went once it answered.
    /// </summary>
    /// <remarks>
    /// Who the call is was found as it came in (<see cref="AgentCallerConcern"/>)
    /// and is handed to the tool, which hands it to the services that change
    /// what the call changes, so what the run did is recorded there whichever
    /// door it came through. A call of nobody known records nothing.
    /// </remarks>
    public async ValueTask<object> RecordingAsync(IRequest request, string tool, AgentStep step, Func<VersionAuthor?, ValueTask<ToolOutcome>> work)
    {
        var author = AgentCallerConcern.Of(request);

        if (author != null && OwnersOnly.Contains(tool))
        {
            return Failed(new
            {
                ok = false,
                error = "The installation's agent does not enter or delete keys and passwords. Name the ones the app needs; the owner enters them in the editor (Keys and passwords)."
            });
        }

        var number = await journal.BeginAsync(author, step);

        ToolOutcome outcome;

        using var stepping = journal.Step();

        try
        {
            outcome = await work(author);
        }
        catch (LambdaException e)
        {
            outcome = ToolOutcome.Error(e.Message);
        }
        catch
        {
            await journal.CompleteAsync(author, number, step with { Done = true, Problem = "The platform failed to do this." });
            throw;
        }

        // read off the outcome only for a run's call: every other client's goes on as it is
        if (author != null)
        {
            var finished = outcome.Finish != null ? outcome.Finish(step) : RunSteps.Done(step);

            await journal.CompleteAsync(author, number, finished);
        }

        return outcome.Payload;
    }

    /// <summary>
    /// Resolves the public key of the lambda (and, when given, the display
    /// name of the feature) for structured operation logging.
    /// </summary>
    public async ValueTask<(string PublicKey, string? FeatureName)> TargetAsync(string privateKey, string? feature)
    {
        var publicKey = await meta.PublicKeyOfAsync(privateKey);

        var featureName = feature != null ? await features.NameOfAsync(privateKey, feature) : null;

        return (publicKey, featureName);
    }

    /// <summary>
    /// An answer that says the tool did not do what it was asked, with what
    /// the agent needs to know to try again: the diagnostics, what is online.
    /// </summary>
    /// <remarks>
    /// Read as text by the model and as data by anything that would rather
    /// parse it, like every other answer.
    /// </remarks>
    public static ToolResult Failed(object answer) => new(null, answer, isError: true);

    #endregion

}
