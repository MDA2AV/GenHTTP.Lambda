using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Integrations;

/// <summary>
/// What the platform hands an integration as it is built.
/// </summary>
/// <param name="DataDirectory">The directory the installation keeps its data in, for whatever an integration keeps on the disk</param>
/// <param name="Loggers">Where the integration logs to, which is where the platform does: its log integration</param>
/// <param name="Console">
/// The process's console, for a log integration that writes there: what is
/// written to it goes to the standard output and does not come back as output
/// of the process. Nothing where there is none to write to.
/// </param>
public sealed record IntegrationContext(string DataDirectory, ILoggerFactory Loggers, TextWriter? Console = null);
