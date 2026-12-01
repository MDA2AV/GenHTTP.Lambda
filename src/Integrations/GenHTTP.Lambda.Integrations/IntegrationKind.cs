namespace GenHTTP.Lambda.Integrations;

/// <summary>
/// The kinds of integration an installation has one of each.
/// </summary>
public enum IntegrationKind
{

    /// <summary>
    /// The relational database: the platform's own records, its analytics and
    /// the database of every lambda that keeps one.
    /// </summary>
    Database,

    /// <summary>
    /// The files a lambda writes and reads as data - its workspace - and the
    /// platform's pictures.
    /// </summary>
    Files,

    /// <summary>
    /// The API keys and passwords a lambda reads and nobody sees.
    /// </summary>
    Secrets,

    /// <summary>
    /// The agent that builds and changes apps for the people who ask on the
    /// installation's pages - optional: without one, nothing is built from a
    /// request there.
    /// </summary>
    Agent,

    /// <summary>
    /// Where the log goes: what the platform said, how requests were answered
    /// and what the lambdas printed - and, where it can be read back, what the
    /// operator, the owners and their agents read.
    /// </summary>
    Log

}
