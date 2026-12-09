using GenHTTP.Lambda.Data;
using GenHTTP.Lambda.Integrations.Databases;
using GenHTTP.Lambda.Services.Agents;
using GenHTTP.Lambda.Services.Analytics;
using GenHTTP.Lambda.Services.Background;
using GenHTTP.Lambda.Services.Blocking;
using GenHTTP.Lambda.Services.Branding;
using GenHTTP.Lambda.Services.Census;
using GenHTTP.Lambda.Services.Connectivity;
using GenHTTP.Lambda.Services.Data;
using GenHTTP.Lambda.Services.Databases;
using GenHTTP.Lambda.Services.Deployment;
using GenHTTP.Lambda.Services.Diagnostics;
using GenHTTP.Lambda.Services.Features;
using GenHTTP.Lambda.Services.Git;
using GenHTTP.Lambda.Services.Guide;
using GenHTTP.Lambda.Services.Hosting;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Services.Operator;
using GenHTTP.Lambda.Services.Optimization;
using GenHTTP.Lambda.Services.Protection;
using GenHTTP.Lambda.Services.QuietHours;
using GenHTTP.Lambda.Services.Secrets;
using GenHTTP.Lambda.Services.Settings;
using GenHTTP.Lambda.Services.SharedFiles;
using GenHTTP.Lambda.Services.Showcase;
using GenHTTP.Lambda.Services.Source;
using GenHTTP.Lambda.Services.Storage;
using GenHTTP.Lambda.Services.Telemetry;
using GenHTTP.Lambda.Services.UsageReports;
using GenHTTP.Lambda.Services.Visits;
using GenHTTP.Lambda.Services.Workspace;

using Microsoft.Extensions.DependencyInjection;

namespace GenHTTP.Lambda.Infrastructure;

/// <summary>
/// What the platform's container is made of, an area at a time (see
/// <see cref="LambdaPlatform"/>, which builds it).
/// </summary>
/// <remarks>
/// Only the classes the container makes itself are registered here. What is
/// handed in - the options, the integrations, the log, what the process has
/// once - is registered by the platform as it builds the container, so it is
/// not taken as a class from here, which <c>ServiceBoundaryTests</c> would
/// refuse.
///
/// A shared class that its own folder takes as itself is registered twice, as
/// itself and as the interface every other folder takes it by, both answered
/// with the one instance. Taking the class itself from another folder is
/// refused by <c>ServiceBoundaryTests</c>.
/// </remarks>
internal static class PlatformServices
{

    #region Functionality

    /// <summary>
    /// The platform's records, in the database the integration keeps them.
    /// </summary>
    /// <remarks>
    /// Pooled, because a context is made for nearly every call to the API;
    /// the interceptors tell the caches that something was written, and the
    /// log that something asked for the records without awaiting them.
    /// </remarks>
    internal static IServiceCollection AddRecords(this IServiceCollection services, IDatabaseProvider database)
    {
        services.AddSingleton<DatabaseChanges>();
        services.AddSingleton<SynchronousRecords>();

        services.AddPooledDbContextFactory<LambdaDbContext>((provider, builder) =>
        {
            database.ConfigureStore(builder, DatabaseStore.Platform);

            builder.AddInterceptors(provider.GetRequiredService<DatabaseChanges>(), provider.GetRequiredService<SynchronousRecords>());
        });

        return services;
    }

    /// <summary>
    /// Where and how a lambda answers: its addresses and domains, the
    /// addresses that are blocked, how often a caller may ask, and whether
    /// it may connect to other servers.
    /// </summary>
    internal static IServiceCollection AddHosting(this IServiceCollection services)
    {
        services.AddSingleton<ServerRegistry>();

        services.AddSingleton<LambdaAddresses>();
        services.AddSingleton<ILambdaAddresses>(provider => provider.GetRequiredService<LambdaAddresses>());
        services.AddSingleton<DomainRegistry>();
        services.AddSingleton<IDomainRegistry>(provider => provider.GetRequiredService<DomainRegistry>());
        services.AddSingleton<LambdaThrottle>();
        services.AddSingleton<LambdaRateLimiter>();
        services.AddSingleton<AddressBlocks>();
        services.AddSingleton<IAddressBlocks>(provider => provider.GetRequiredService<AddressBlocks>());
        services.AddSingleton<IConnectivityService, ConnectivityService>();

        return services;
    }

    /// <summary>
    /// The data of a lambda, which every version shares: its secrets, its
    /// database and its workspace.
    /// </summary>
    internal static IServiceCollection AddData(this IServiceCollection services)
    {
        services.AddSingleton<SecretVault>();
        services.AddSingleton<ISecretVault>(provider => provider.GetRequiredService<SecretVault>());
        services.AddSingleton<DatabaseVault>();
        services.AddSingleton<IDatabaseVault>(provider => provider.GetRequiredService<DatabaseVault>());
        services.AddSingleton<WorkspaceVault>();
        services.AddSingleton<IWorkspaceVault>(provider => provider.GetRequiredService<WorkspaceVault>());
        services.AddSingleton<IWorkspaceService, WorkspaceService>();
        services.AddSingleton<IDataService, DataService>();
        services.AddSingleton<ISecretService, SecretService>();
        services.AddSingleton<IDatabaseService, DatabaseService>();

        return services;
    }

    /// <summary>
    /// The lambdas themselves: their versions and where they are kept, what
    /// is online, their history, and what is compiled before anybody asks.
    /// </summary>
    internal static IServiceCollection AddLambdas(this IServiceCollection services)
    {
        services.AddSingleton<ContentReads>();
        services.AddSingleton<ContentStore>();
        services.AddSingleton<StoreMigration>();
        services.AddSingleton<IStorageService, FileSystemStorageService>();
        services.AddSingleton<IDeploymentService, DeploymentService>();
        services.AddSingleton<EditorAddresses>();
        services.AddSingleton<LambdaTurns>();
        services.AddSingleton<LambdaHistory>();
        services.AddSingleton<LambdaRemoval>();
        services.AddSingleton<LambdaLifetime>();
        services.AddSingleton<LambdaDescriber>();
        services.AddSingleton<LambdaListing>();
        services.AddSingleton<ILambdaLookup, LambdaLookup>();
        services.AddSingleton<ILambdaResolution, LambdaResolver>();
        services.AddSingleton<ILambdaHosting, LambdaHosting>();
        services.AddSingleton<ILambdaBlocking, LambdaBlocking>();
        services.AddSingleton<ILambdaVersioning, LambdaVersioning>();
        services.AddSingleton<ILambdaCatalog, LambdaCatalog>();
        services.AddSingleton<VersionFactsCache>();
        services.AddSingleton<EventReader>();
        services.AddSingleton<DemoSeeder>();
        services.AddSingleton<LambdaWarmup>();

        return services;
    }

    /// <summary>
    /// Features - drafts - with their copy of the data and their preview.
    /// </summary>
    internal static IServiceCollection AddFeatures(this IServiceCollection services)
    {
        services.AddSingleton<FeatureDataCopier>();
        services.AddSingleton<FeaturePreview>();
        services.AddSingleton<FeatureMaintenance>();
        services.AddSingleton<IFeatureService, FeatureService>();

        return services;
    }

    /// <summary>
    /// What is published of a lambda: the showcase, its source, and the
    /// commits git reads it as.
    /// </summary>
    internal static IServiceCollection AddPublishing(this IServiceCollection services)
    {
        services.AddSingleton<IShowcaseService, ShowcaseService>();
        services.AddSingleton<SourceCache>();
        services.AddSingleton<StarGuard>();
        services.AddSingleton<ISourceService, SourceService>();
        services.AddSingleton<GitStore>();
        services.AddSingleton<GitHistory>();
        services.AddSingleton<GitPushes>();
        services.AddSingleton<IGitService, GitService>();

        return services;
    }

    /// <summary>
    /// What the operator decides for the installation: its switches, the
    /// limits of the tiers, the shared files, the branding and the guide.
    /// </summary>
    internal static IServiceCollection AddSettings(this IServiceCollection services)
    {
        services.AddSingleton<SettingsService>();
        services.AddSingleton<ISettingsService>(provider => provider.GetRequiredService<SettingsService>());
        services.AddSingleton<LimitsService>();
        services.AddSingleton<ILimitsService>(provider => provider.GetRequiredService<LimitsService>());
        services.AddSingleton<SharedFileStore>();
        services.AddSingleton<ISharedFiles>(provider => provider.GetRequiredService<SharedFileStore>());
        services.AddSingleton<ISharedFileService, SharedFileService>();
        services.AddSingleton<BrandingService>();
        services.AddSingleton<IBrandingService>(provider => provider.GetRequiredService<BrandingService>());
        services.AddSingleton<GuideService>();
        services.AddSingleton<IGuideService>(provider => provider.GetRequiredService<GuideService>());

        return services;
    }

    /// <summary>
    /// The build agent: who may start a run, the runs and what they did.
    /// </summary>
    internal static IServiceCollection AddAgent(this IServiceCollection services)
    {
        services.AddSingleton<AgentCredentials>();
        services.AddSingleton<AgentSettingsStore>();
        services.AddSingleton<AgentGate>();
        services.AddSingleton<BuildAllowance>();
        services.AddSingleton<UploadAllowance>();
        services.AddSingleton<AgentSignals>();
        services.AddSingleton<AgentRunRecords>();
        services.AddSingleton<AgentAttachments>();
        services.AddSingleton<AgentContext>();
        services.AddSingleton<AgentFollower>();
        services.AddSingleton<AgentOutcome>();
        services.AddSingleton<IAgentJournal, AgentJournal>();
        services.AddSingleton<IAgentService, AgentService>();

        return services;
    }

    /// <summary>
    /// What the platform measures of itself: the census of its lambdas and
    /// its storage, the readings of the server, and the usage report.
    /// </summary>
    internal static IServiceCollection AddTelemetry(this IServiceCollection services)
    {
        services.AddSingleton<LambdaTally>();
        services.AddSingleton<StorageSurvey>();
        services.AddSingleton<ICensusService, CensusService>();

        services.AddSingleton<LambdaTelemetry>();
        services.AddSingleton<ITelemetryService, TelemetryService>();

        services.AddSingleton<UsageSurvey>();
        services.AddSingleton<UsageReportSender>();
        services.AddSingleton<IUsageReportService, UsageReportService>();

        return services;
    }

    /// <summary>
    /// What is learned from the requests to the lambdas: the owners'
    /// analytics, the quiet hours, and the optimizing done in them.
    /// </summary>
    internal static IServiceCollection AddAnalytics(this IServiceCollection services)
    {
        services.AddSingleton<AnalyticsStore>();
        services.AddSingleton<IAnalyticsStore>(provider => provider.GetRequiredService<AnalyticsStore>());
        services.AddSingleton<AnalyticsQueue>();
        services.AddSingleton<DailyVisitors>();
        services.AddSingleton<VisitorClassifier>();
        services.AddSingleton<IAnalyticsService, AnalyticsService>();

        services.AddSingleton<HourlyCounts>();
        services.AddSingleton<IQuietHoursService, QuietHoursService>();

        services.AddSingleton<IOptimizationService, OptimizationService>();

        return services;
    }

    /// <summary>
    /// What the operator's panel and tools read about the installation.
    /// </summary>
    internal static IServiceCollection AddOperator(this IServiceCollection services)
    {
        services.AddSingleton<ILambdaSummaryReader, LambdaSummaryReader>();
        services.AddSingleton<IOperatorOverview, OperatorOverview>();
        services.AddSingleton<IOperatorLambdas, OperatorLambdas>();
        services.AddSingleton<IOperatorMonitoring, OperatorMonitoring>();

        return services;
    }

    /// <summary>
    /// The concerns that need nothing but services, taken from here as the
    /// chains they are part of are built (see <see cref="ServiceConcern"/>).
    /// </summary>
    /// <remarks>
    /// Singletons, because they keep nothing of a request's.
    /// </remarks>
    internal static IServiceCollection AddConcerns(this IServiceCollection services)
    {
        services.AddSingleton<CallerConcern>();
        services.AddSingleton<TelemetryConcern>();
        services.AddSingleton<QuietHoursConcern>();
        services.AddSingleton<ThrottleConcern>();
        services.AddSingleton<LambdaOutputConcern>();
        services.AddSingleton<LambdaVisitConcern>();
        services.AddSingleton<LambdaActivityConcern>();
        services.AddSingleton<AnalyticsConcern>();
        services.AddSingleton<RateLimitConcern>();
        services.AddSingleton<AgentCallerConcern>();

        return services;
    }

    /// <summary>
    /// The jobs that run beside the requests, and what runs them.
    /// </summary>
    /// <remarks>
    /// Together and in this order, which is the order the scheduler is handed
    /// them in.
    /// </remarks>
    internal static IServiceCollection AddJobs(this IServiceCollection services)
    {
        services.AddSingleton<IBackgroundJob, MaintenanceJob>();
        services.AddSingleton<IBackgroundJob, TelemetryJob>();
        services.AddSingleton<IBackgroundJob, AnalyticsJob>();
        services.AddSingleton<IBackgroundJob, AddressBlockJob>();
        services.AddSingleton<IBackgroundJob, AgentRetentionJob>();
        services.AddSingleton<IBackgroundJob, AgentFollowJob>();
        services.AddSingleton<IBackgroundJob, UsageReportJob>();
        services.AddSingleton<IBackgroundJob, StorageCensusJob>();
        services.AddSingleton<IBackgroundJob, QuietHoursJob>();
        services.AddSingleton<IBackgroundJob, OptimizationJob>();
        services.AddSingleton<BackgroundScheduler>();

        return services;
    }

    #endregion

}
