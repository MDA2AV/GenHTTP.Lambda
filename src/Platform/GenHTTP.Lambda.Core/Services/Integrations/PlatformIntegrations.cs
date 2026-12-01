using GenHTTP.Lambda.Integrations;
using GenHTTP.Lambda.Integrations.Agents;
using GenHTTP.Lambda.Integrations.Databases;
using GenHTTP.Lambda.Integrations.Files;
using GenHTTP.Lambda.Integrations.Logging;
using GenHTTP.Lambda.Integrations.Secrets;

namespace GenHTTP.Lambda.Services.Integrations;

/// <summary>
/// Where the platform logs to, what it keeps its data in and the agent it
/// builds with, as its host chose them.
/// </summary>
/// <remarks>
/// Built before the container - the database has to be migrated before the
/// services start - so the platform lets go of them itself. The log is let go
/// of last of all, by the platform, after its loggers: what is said while
/// everything else goes is still written down - so it is not among those let
/// go of here.
/// </remarks>
/// <param name="Log">Where the log goes</param>
/// <param name="Secrets">What the host chose for the secrets, or nothing where the platform keeps them itself</param>
/// <param name="Agent">The agent that builds and changes apps for the people who ask on the installation's pages, or nothing where there is none</param>
public sealed record PlatformIntegrations(ILogProvider Log, IDatabaseProvider Database, IFileProvider Files, ISecretProvider? Secrets, IAgentProvider? Agent = null) : IAsyncDisposable
{

    private IReadOnlyList<IIntegration> Built => [Database, Files, .. Secrets is { } secrets ? [secrets] : Array.Empty<IIntegration>(),
                                                  .. Agent is { } agent ? [agent] : Array.Empty<IIntegration>()];

    /// <summary>
    /// Lets go of every integration but the log.
    /// </summary>
    public ValueTask DisposeAsync() => DisposeAsync(Built);

    /// <summary>
    /// Lets go of integrations in the order opposite to the one they were
    /// built in, as what came later may lean on what came before.
    /// </summary>
    internal static async ValueTask DisposeAsync(IReadOnlyList<IIntegration> integrations)
    {
        for (var i = integrations.Count - 1; i >= 0; i--)
        {
            await integrations[i].DisposeAsync();
        }
    }

}
