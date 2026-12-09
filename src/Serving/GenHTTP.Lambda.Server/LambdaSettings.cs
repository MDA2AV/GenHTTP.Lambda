using System.Net;
using System.Net.Sockets;

using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Services.Hosting;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Server;

/// <summary>
/// The configuration of an installation as its environment gives it: the
/// <c>LAMBDA_*</c> variables, read once on startup.
/// </summary>
/// <remarks>
/// The only place below the hosts that reads the environment. Everything
/// else is handed what it needs by the builder it is made with, so a
/// component runs the same in a test, in a host that is configured some
/// other way, and here.
///
/// A value that cannot be read is read as if it were not set and said as the
/// installation starts (<see cref="Ignored"/>), rather than dropped without a
/// word; what would take the installation somewhere it was not meant to be -
/// a port beyond 65535, a database it does not offer, a network nobody can
/// read - stops it instead.
/// </remarks>
/// <param name="Platform">What the platform and its components are built with</param>
/// <param name="Server">How the host serves it</param>
/// <param name="Database">Which database the platform keeps its data in, which the host builds the integration of</param>
public sealed record LambdaSettings(LambdaOptions Platform, ServerSettings Server, DatabaseSettings Database)
{

    #region Get-/Setters

    /// <summary>
    /// The variables set to something that could not be read, each read as
    /// if it were not set - said by <see cref="Report"/>.
    /// </summary>
    public IReadOnlyList<IgnoredValue> Ignored { get; init; } = [];

    #endregion

    #region Functionality

    /// <summary>
    /// Reads the configuration from the environment, falling back to the defaults.
    /// </summary>
    /// <param name="addressing">
    /// How the lambdas answer where the environment does not say: an
    /// installation given <c>LAMBDA_HOSTING_URL</c> has them answer at its
    /// subdomains whatever this is, and <c>LAMBDA_ADDRESSING</c> decides
    /// over both.
    /// </param>
    /// <param name="usageReports">
    /// Whether the installation sends its daily usage report to genhttp.dev
    /// (<see cref="LambdaOptions.DefaultUsageReportUrl"/>) unless the
    /// environment says not to - <c>LAMBDA_USAGE_REPORTS=false</c>, or
    /// <c>DO_NOT_TRACK</c>. Without, it sends none.
    /// </param>
    /// <param name="databases">
    /// The databases the host has an integration for, which <c>LAMBDA_DATABASE</c>
    /// may choose from - SQLite alone unless the host says otherwise. Another
    /// one asked for is refused as the installation starts, rather than
    /// quietly left for SQLite.
    /// </param>
    public static LambdaSettings FromEnvironment(LambdaAddressing addressing = LambdaAddressing.Subdomains, bool usageReports = false,
                                                 IReadOnlyCollection<DatabaseProvider>? databases = null)
    {
        var defaults = new LambdaOptions();
        var server = new ServerSettings();

        var read = new EnvironmentReader();

        var hosting = read.Optional("LAMBDA_HOSTING_URL")?.TrimEnd('/');

        var addressed = hosting != null ? LambdaAddressing.Subdomains : addressing;

        var platform = new LambdaOptions
        {
            Port = read.Port("LAMBDA_PORT", defaults.Port),
            Development = read.Bool("LAMBDA_DEVELOPMENT", defaults.Development),
            AgentUrl = read.Optional("LAMBDA_AGENT_URL"),
            AgentToken = read.Optional("LAMBDA_AGENT_TOKEN"),
            // named after the one model it was for, and still read where the
            // installation set it before models were put behind it in the panel
            AgentPassword = read.Optional("LAMBDA_AGENT_PASSWORD") ?? read.Optional("LAMBDA_AGENT_FABLE_PASSWORD"),
            DataDirectory = Path.GetFullPath(read.String("LAMBDA_DATA_DIRECTORY", defaults.DataDirectory)),
            MaintenanceInterval = read.Hours("LAMBDA_MAINTENANCE_INTERVAL_HOURS", defaults.MaintenanceInterval),
            SourceCacheBytes = read.Long("LAMBDA_SOURCE_CACHE_BYTES", defaults.SourceCacheBytes),
            GitMaxPushBytes = read.Long("LAMBDA_GIT_MAX_PUSH_BYTES", defaults.GitMaxPushBytes),
            MaxConcurrency = read.Int("LAMBDA_MAX_CONCURRENCY", defaults.MaxConcurrency),
            ExecutionTimeout = TimeSpan.FromSeconds(read.Int("LAMBDA_EXECUTION_TIMEOUT_SECONDS", (int)defaults.ExecutionTimeout.TotalSeconds)),
            AdminToken = read.Optional("LAMBDA_ADMIN_TOKEN"),
            TelemetryInterval = TimeSpan.FromSeconds(read.Int("LAMBDA_TELEMETRY_INTERVAL_SECONDS", (int)defaults.TelemetryInterval.TotalSeconds)),
            TelemetrySamples = read.Int("LAMBDA_TELEMETRY_SAMPLES", defaults.TelemetrySamples),
            UsageReportUrl = usageReports && !SwitchedOff(read, "LAMBDA_USAGE_REPORTS") && !DoNotTrack(read) ? LambdaOptions.DefaultUsageReportUrl : null,
            AnalyticsInterval = TimeSpan.FromSeconds(read.Int("LAMBDA_ANALYTICS_INTERVAL_SECONDS", (int)defaults.AnalyticsInterval.TotalSeconds)),
            CrawlerLists = read.Bool("LAMBDA_ANALYTICS_CRAWLER_LISTS", defaults.CrawlerLists),
            CrawlerRefresh = TimeSpan.FromHours(read.Int("LAMBDA_ANALYTICS_CRAWLER_REFRESH_HOURS", (int)defaults.CrawlerRefresh.TotalHours)),
            LogHistory = read.Int("LAMBDA_LOG_HISTORY", defaults.LogHistory),
            LogMemory = read.Int("LAMBDA_LOG_MEMORY_MB", defaults.LogMemory),
            CaptureLambdaOutput = read.Bool("LAMBDA_LOG_LAMBDA_OUTPUT", defaults.CaptureLambdaOutput),
            MaxOutputLines = read.Int("LAMBDA_LOG_MAX_LINES_PER_REQUEST", defaults.MaxOutputLines),
            LogClientAddress = read.Bool("LAMBDA_LOG_CLIENT_ADDRESS", defaults.LogClientAddress),
            UnblockableNetworks = ReadNetworks(read, "LAMBDA_UNBLOCKABLE_NETWORKS", defaults.UnblockableNetworks),
            RepeatWindow = TimeSpan.FromSeconds(read.Int("LAMBDA_LOG_REPEAT_WINDOW_SECONDS", (int)defaults.RepeatWindow.TotalSeconds)),
            Geo = read.Bool("LAMBDA_LOG_GEO", defaults.Geo),
            GeoPlaces = read.Bool("LAMBDA_LOG_GEO_PLACES", defaults.GeoPlaces),
            GeoRefresh = TimeSpan.FromHours(read.Int("LAMBDA_LOG_GEO_REFRESH_HOURS", (int)defaults.GeoRefresh.TotalHours)),
            SecretsKey = read.Optional("LAMBDA_SECRETS_KEY"),
            McpOrigins = (read.Optional("LAMBDA_MCP_ORIGINS") ?? "")
                         .Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries),
            Contact = read.Optional("LAMBDA_CONTACT"),
            AbuseContact = read.Optional("LAMBDA_ABUSE_CONTACT"),
            PublicUrl = read.Optional("LAMBDA_PUBLIC_URL")?.TrimEnd('/'),
            HostingUrl = hosting,
            Addressing = read.Addressing("LAMBDA_ADDRESSING") ?? addressed
        };

        var serving = new ServerSettings
        {
            Port = platform.Port,
            Engine = read.Engine("LAMBDA_ENGINE", server.Engine),
            Protocols = read.Protocols("LAMBDA_HTTP_PROTOCOLS", server.Protocols),
            ReceiveBuffers = read.Int("LAMBDA_RECEIVE_BUFFERS", server.ReceiveBuffers),
            ReceiveQueueEntries = read.Int("LAMBDA_RECEIVE_QUEUE_ENTRIES", server.ReceiveQueueEntries),
            SecurePort = read.Port("LAMBDA_TLS_PORT", server.SecurePort),
            CertificatePath = read.Optional("LAMBDA_CERTIFICATE"),
            CertificateKeyPath = read.Optional("LAMBDA_CERTIFICATE_KEY"),
            CertificatePassword = read.Optional("LAMBDA_CERTIFICATE_PASSWORD"),
            CertificateDirectory = read.Optional("LAMBDA_CERTIFICATE_DIRECTORY"),
            AcmeDirectory = read.Optional("LAMBDA_ACME_DIRECTORY")
        };

        var database = ReadDatabase(read, databases ?? [DatabaseProvider.Sqlite]);

        return new LambdaSettings(platform, serving, database) { Ignored = read.Ignored };
    }

    /// <summary>
    /// Which database the environment asks for, and how to reach it.
    /// </summary>
    private static DatabaseSettings ReadDatabase(EnvironmentReader read, IReadOnlyCollection<DatabaseProvider> offered)
    {
        var named = read.Optional("LAMBDA_DATABASE");

        var provider = named == null ? DatabaseProvider.Sqlite : DatabaseSettings.Parse(named);

        if (provider is not { } chosen || !offered.Contains(chosen))
        {
            throw new InvalidOperationException($"LAMBDA_DATABASE: '{named}' is not a database this installation can keep its data in. "
                                              + $"It offers: {string.Join(", ", offered.Select(DatabaseSettings.NameOf))}.");
        }

        if (chosen != DatabaseProvider.PostgreSql)
        {
            return new DatabaseSettings(chosen);
        }

        var connection = read.Optional("LAMBDA_POSTGRES_CONNECTION")
                      ?? throw new InvalidOperationException("LAMBDA_DATABASE=postgresql needs LAMBDA_POSTGRES_CONNECTION: how to reach the database, such as Host=db;Database=lambda;Username=lambda;Password=...");

        return new DatabaseSettings(chosen, connection, read.Optional("LAMBDA_POSTGRES_ROLE_PREFIX"), read.OptionalInt("LAMBDA_POSTGRES_POOL_SIZE"));
    }

    /// <summary>
    /// Says what about the configuration the operator should know: what was
    /// left out, and what does not fit together.
    /// </summary>
    public void Report(ILogger logger)
    {
        // read as if it were not set, which is what it was read as before it
        // was said - so the operator finds the typo rather than wonder
        foreach (var ignored in Ignored)
        {
            logger.LogWarning("Ignored {Variable}: '{Value}' is not {Expected}, so it is read as if it were not set", ignored.Variable, ignored.Value, ignored.Expected);
        }

        // an entry that names no origin is left out rather than keep the server from
        // starting, and said here so the operator finds out
        foreach (var entry in Platform.McpOrigins.Where(e => McpOrigins.Of(e) == null))
        {
            logger.LogWarning("Ignored {Entry} in LAMBDA_MCP_ORIGINS, which names neither a host nor an origin such as https://genhttp.dev", entry);
        }

        // an installation that names where it is found, and not where its lambdas
        // are, hands its visitors addresses below localhost
        if (Platform.Addressing == LambdaAddressing.Subdomains && Platform.PublicUrl != null && Platform.HostingUrl == null)
        {
            logger.LogWarning("LAMBDA_PUBLIC_URL is set and LAMBDA_HOSTING_URL is not, so the lambdas answer below localhost: set it to the address their subdomains are below, such as https://genhttp.run");
        }

        // fine on a laptop, and what a container is started with first - but
        // the addresses handed out elsewhere would lead nowhere
        if (Platform.Addressing == LambdaAddressing.Paths && Platform.PublicUrl == null)
        {
            logger.LogInformation("LAMBDA_PUBLIC_URL is not set, so the addresses of the lambdas read http://localhost:{Port}/lambda/: set it to where the installation is reached, such as https://lambda.example.com", Platform.Port);
        }

        if (Database.Provider != DatabaseProvider.Sqlite)
        {
            logger.LogInformation("The records of the platform and the databases of the lambdas are kept in {Database}, as LAMBDA_DATABASE says", DatabaseSettings.NameOf(Database.Provider));
        }

        // said once, where the operator reads what the installation does on its own
        if (Platform.UsageReportUrl != null)
        {
            logger.LogInformation("Usage reports are on: once a day the installation sends {Endpoint} figures about how it is set up and used, never what its lambdas contain. Set LAMBDA_USAGE_REPORTS=false to switch them off", Platform.UsageReportUrl);
        }
    }

    /// <summary>
    /// A list of networks, separated by commas: <c>10.0.0.0/8, 2001:db8::/32</c>,
    /// a single address for itself, or <c>none</c> for none at all.
    /// </summary>
    private static IReadOnlyList<IPNetwork> ReadNetworks(EnvironmentReader read, string key, IReadOnlyList<IPNetwork> fallback)
    {
        var value = read.Optional(key);

        if (value == null)
        {
            return fallback;
        }

        if (value.Equals("none", StringComparison.OrdinalIgnoreCase))
        {
            return [];
        }

        var networks = new List<IPNetwork>();

        foreach (var entry in value.Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries))
        {
            if (IPNetwork.TryParse(entry, out var network))
            {
                networks.Add(network);
            }
            else if (IPAddress.TryParse(entry, out var address))
            {
                networks.Add(new IPNetwork(address, address.AddressFamily == AddressFamily.InterNetwork ? 32 : 128));
            }
            else
            {
                throw new InvalidOperationException($"{key}: '{entry}' is neither a network nor an address.");
            }
        }

        return networks;
    }

    /// <summary>
    /// Whether a switch that is on by default is switched off: <c>false</c>,
    /// and the other ways people write it - <c>0</c>, <c>no</c>, <c>off</c>.
    /// </summary>
    /// <remarks>
    /// More forgiving than the switches read as <c>true</c> or <c>false</c>,
    /// because a switch that is on unless somebody turns it off must not stay
    /// on because they wrote <c>0</c>.
    /// </remarks>
    private static bool SwitchedOff(EnvironmentReader read, string key)
        => read.Optional(key)?.ToLowerInvariant() is "false" or "0" or "no" or "off";

    /// <summary>
    /// Whether <c>DO_NOT_TRACK</c> is set, the variable a number of tools
    /// read as "send nothing home" (<c>DO_NOT_TRACK=1</c>).
    /// </summary>
    private static bool DoNotTrack(EnvironmentReader read)
        => read.Optional("DO_NOT_TRACK")?.ToLowerInvariant() is { } value && value is not ("0" or "false");

    #endregion

    #region Types

    /// <summary>
    /// A variable set to something that could not be read.
    /// </summary>
    /// <param name="Variable">Its name: <c>LAMBDA_ENGINE</c></param>
    /// <param name="Value">What it is set to</param>
    /// <param name="Expected">What it would have to be, as the warning says it: <c>one of ioxide, kestrel, internal</c></param>
    public sealed record IgnoredValue(string Variable, string Value, string Expected);

    #endregion

}
