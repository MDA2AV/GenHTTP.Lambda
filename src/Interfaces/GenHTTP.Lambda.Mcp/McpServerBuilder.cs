using GenHTTP.Api.Content;

using GenHTTP.Lambda.Infrastructure;
using GenHTTP.Lambda.Services.Agents;
using GenHTTP.Lambda.Services.Logging;

using Microsoft.Extensions.DependencyInjection;

namespace GenHTTP.Lambda.Mcp;

/// <summary>
/// Configures the MCP endpoint.
/// </summary>
/// <remarks>
/// The browsers it may be driven from are the platform's own names (see
/// <c>LambdaOptions.McpOrigins</c>), since they are the names the platform
/// answers at as well.
/// </remarks>
public sealed class McpServerBuilder(LambdaPlatform platform) : IHandlerBuilder<McpServerBuilder>
{
    private readonly List<IConcernBuilder> _concerns = [];

    #region Functionality

    public McpServerBuilder Add(IConcernBuilder concern)
    {
        _concerns.Add(concern);
        return this;
    }

    public IHandler Build()
    {
        var services = platform.Services;

        // once, rather than per call: the tools keep nothing of a call's
        var runner = ActivatorUtilities.CreateInstance<McpToolRunner>(services);

        var lambdas = ActivatorUtilities.CreateInstance<LambdaMcpTools>(services, runner);
        var features = ActivatorUtilities.CreateInstance<FeatureMcpTools>(services, runner);
        var inspection = ActivatorUtilities.CreateInstance<InspectionMcpTools>(services, runner);
        var data = ActivatorUtilities.CreateInstance<DataMcpTools>(services, runner);
        var publishing = ActivatorUtilities.CreateInstance<PublishingMcpTools>(services, runner);
        var discovery = ActivatorUtilities.CreateInstance<DiscoveryMcpTools>(services, runner);

        // a call of a run of the agent is the run's: found before the module reads the body
        return Concerns.Chain([.. _concerns, ServiceConcern.Of<AgentCallerConcern>(services)],
                              McpEndpoint.Create(platform.Options, services.GetRequiredService<ILogService>().Capabilities.Reads,
                                                 lambdas, features, inspection, data, publishing, discovery).Build());
    }

    #endregion

}
