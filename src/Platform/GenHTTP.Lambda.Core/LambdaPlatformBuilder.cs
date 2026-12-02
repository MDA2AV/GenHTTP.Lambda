using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Data;
using GenHTTP.Lambda.Integrations;
using GenHTTP.Lambda.Integrations.Agents;
using GenHTTP.Lambda.Integrations.ClaudeCode;
using GenHTTP.Lambda.Integrations.Databases;
using GenHTTP.Lambda.Integrations.Files;
using GenHTTP.Lambda.Integrations.Local;
using GenHTTP.Lambda.Integrations.Logging;
using GenHTTP.Lambda.Integrations.Secrets;
using GenHTTP.Lambda.Integrations.Sqlite;
using GenHTTP.Lambda.Services.Diagnostics;
using GenHTTP.Lambda.Services.Integrations;
using GenHTTP.Lambda.Services.Logging;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda;

/// <summary>
/// Configures and builds a <see cref="LambdaPlatform"/>.
/// </summary>
public sealed class LambdaPlatformBuilder
{
    private LambdaOptions _options = new();

    private RunLog? _runs;

    private LambdaRuntime? _runtime;

    private IIntegrationBuilder<ILogProvider>? _log;

    private IIntegrationBuilder<IDatabaseProvider>? _database;

    private IIntegrationBuilder<IFileProvider>? _files;

    private IIntegrationBuilder<ISecretProvider>? _secrets;

    private IIntegrationBuilder<IAgentProvider>? _agent;

    private bool _agentChosen;

    #region Functionality

    /// <summary>
    /// How the platform is configured.
    /// </summary>
    public LambdaPlatformBuilder Options(LambdaOptions options)
    {
        _options = options;
        return this;
    }

    /// <summary>
    /// Where the log goes - what the platform says, how requests are answered
    /// and what the lambdas print. Without, it is kept in memory for the panel,
    /// the editor and the agents to read, and the platform's records are
    /// written to the console (<see cref="LocalLog"/>), as large as the options
    /// say.
    /// </summary>
    public LambdaPlatformBuilder Log(IIntegrationBuilder<ILogProvider> log)
    {
        _log = log;
        return this;
    }

    /// <summary>
    /// The note on disk about how this run is going, if the host keeps one
    /// already - and has reported the previous run itself. Without, the
    /// platform makes it and reports the previous run as it is built.
    /// </summary>
    public LambdaPlatformBuilder RunLog(RunLog runs)
    {
        _runs = runs;
        return this;
    }

    /// <summary>
    /// What the platform shares with the others of its process, for a host
    /// that runs several. Without, the process is the platform's own.
    /// </summary>
    /// <remarks>
    /// Where the process is shared, when it starts and how it ends are the
    /// host's to keep, so a <see cref="RunLog"/> is neither made nor used.
    /// </remarks>
    public LambdaPlatformBuilder Runtime(LambdaRuntime runtime)
    {
        _runtime = runtime;
        return this;
    }

    /// <summary>
    /// What the platform keeps its own records, its analytics and the
    /// databases of the lambdas in - SQLite files in the data directory
    /// unless chosen otherwise.
    /// </summary>
    public LambdaPlatformBuilder Database(IIntegrationBuilder<IDatabaseProvider> database)
    {
        _database = database;
        return this;
    }

    /// <summary>
    /// What the workspaces of the lambdas are kept in - directories in the
    /// data directory unless chosen otherwise.
    /// </summary>
    public LambdaPlatformBuilder Files(IIntegrationBuilder<IFileProvider> files)
    {
        _files = files;
        return this;
    }

    /// <summary>
    /// What the secrets of the lambdas are kept in - sealed in the platform's
    /// own database unless chosen otherwise.
    /// </summary>
    public LambdaPlatformBuilder Secrets(IIntegrationBuilder<ISecretProvider> secrets)
    {
        _secrets = secrets;
        return this;
    }

    /// <summary>
    /// The agent that builds and changes apps for the people who ask on the
    /// installation's pages - nothing for none. Without, an installation that
    /// names a runner (<see cref="LambdaOptions.AgentUrl"/>) builds with the
    /// platform's own, Claude Code in the runner of <c>docker/claude-code</c>.
    /// </summary>
    public LambdaPlatformBuilder Agent(IIntegrationBuilder<IAgentProvider>? agent)
    {
        _agent = agent;
        _agentChosen = true;
        return this;
    }

    /// <summary>
    /// Builds the integrations, migrates the database and builds the platform.
    /// </summary>
    /// <remarks>
    /// The log is built first, so everything after it is said somewhere -
    /// a start that fails included - and let go of last. The note about this
    /// run is begun next, so that a start which never finishes - a migration
    /// that fails, an option that cannot be read - is written down as this
    /// run's fault, and the next one says so rather than report the run before
    /// it. Awaited, since it reaches what the integrations keep: a database
    /// server is asked before the platform answers anything.
    /// </remarks>
    public async ValueTask<LambdaPlatform> BuildAsync(CancellationToken cancellation = default)
    {
        Directory.CreateDirectory(_options.DataDirectory);

        var log = new LogService();

        var loggers = PlatformLogging.CreateLoggers(_options, log);

        var logger = loggers.CreateLogger("GenHTTP.Lambda");

        // the console under the platform's watch, so what an integration
        // writes there is not handed to the log again as output of the process
        var context = new IntegrationContext(_options.DataDirectory, loggers, new ProcessConsole());

        ILogProvider logs;

        try
        {
            logs = (_log ?? DefaultLog()).Build(context);
        }
        catch
        {
            // nothing to say it to: the exception says it
            loggers.Dispose();
            throw;
        }

        log.Attach(logs);

        // the run is a platform's to write down where the process is its own
        var runs = _runtime == null ? _runs : null;

        if (runs == null && _runtime == null)
        {
            runs = new RunLog(_options.DataDirectory);

            runs.Report(logger);
        }

        var runtime = _runtime;

        PlatformIntegrations? integrations = null;

        LambdaPlatform? platform = null;

        try
        {
            // first, so what the others say as they are prepared is kept
            // where it is read
            await logs.PrepareAsync(cancellation);

            runtime ??= new LambdaRuntime(RuntimeOptions.Of(_options), loggers);

            integrations = await BuildIntegrationsAsync(logs, context, cancellation);

            await Migrator.MigrateAsync(integrations.Database, loggers.CreateLogger<LambdaPlatform>(), cancellation);

            platform = new LambdaPlatform(_options, loggers, log, runs, runtime, integrations);

            await platform.PrepareAsync(cancellation);

            return platform;
        }
        catch (Exception e)
        {
            if (platform != null)
            {
                // its services and its integrations with them, but not the
                // loggers and the log, which are let go of below
                await platform.DisposeAsync(false);
            }
            else
            {
                if (integrations != null)
                {
                    await integrations.DisposeAsync();
                }

                if (_runtime == null && runtime != null)
                {
                    await runtime.DisposeAsync();
                }
            }

            // nothing watches the process for what ends it yet - the server
            // does that once there is a platform to serve
            runs?.Faulted(e);

            logger.LogCritical(e, "The platform could not be started");

            await LambdaPlatform.DisposeLoggingAsync(loggers, log, logs);

            throw;
        }
    }

    /// <summary>
    /// Builds what the host chose, and the platform's own where it chose
    /// nothing, then prepares each - the database, the files, the secrets,
    /// the agent. The log was built and prepared before them.
    /// </summary>
    /// <remarks>
    /// Building only configures, so all are built before the first reaches
    /// its infrastructure. One that fails to build or prepare stops the
    /// platform from starting, and every one built is let go of again,
    /// prepared or not.
    /// </remarks>
    private async ValueTask<PlatformIntegrations> BuildIntegrationsAsync(ILogProvider log, IntegrationContext context, CancellationToken cancellation)
    {
        var built = new List<IIntegration>();

        try
        {
            var database = Keep(built, (_database ?? SqliteDatabase.Create()).Build(context));

            var files = Keep(built, (_files ?? LocalFiles.Create()).Build(context));

            var secrets = _secrets is { } chosen ? Keep(built, chosen.Build(context)) : null;

            var agent = AgentBuilder() is { } agents ? Keep(built, agents.Build(context)) : null;

            foreach (var integration in built)
            {
                await integration.PrepareAsync(cancellation);
            }

            // a host naming the platform's own has not chosen another
            return new PlatformIntegrations(log, database, files, secrets, agent);
        }
        catch
        {
            await PlatformIntegrations.DisposeAsync(built);
            throw;
        }
    }

    /// <summary>
    /// The platform's own log, as large as the options say.
    /// </summary>
    private LocalLogBuilder DefaultLog() => LocalLog.Create()
                                                    .Lines(_options.LogHistory)
                                                    .Memory(_options.LogMemory)
                                                    .Repeats(_options.RepeatWindow);

    /// <summary>
    /// The agent the host chose, or the platform's own where it names a
    /// runner and chose none.
    /// </summary>
    private IIntegrationBuilder<IAgentProvider>? AgentBuilder()
    {
        if (_agentChosen)
        {
            return _agent;
        }

        return string.IsNullOrWhiteSpace(_options.AgentUrl) ? null : ClaudeCodeRunner.Create(_options.AgentUrl).Token(_options.AgentToken);
    }

    private static T Keep<T>(List<IIntegration> built, T integration) where T : IIntegration
    {
        built.Add(integration);
        return integration;
    }

    #endregion

}
