using GenHTTP.Lambda.Api;
using GenHTTP.Lambda.Api.Files;

namespace GenHTTP.Lambda.Integrations.Local;

/// <summary>
/// Configures the local files of an installation.
/// </summary>
/// <remarks>
/// Nothing to configure: where they are follows from the data directory.
/// </remarks>
public sealed class LocalFilesBuilder : IIntegrationBuilder<IFileProvider>
{

    public IFileProvider Build(IntegrationContext context) => new LocalFileProvider(context.DataDirectory);

}
