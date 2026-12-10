using System.ComponentModel.DataAnnotations;

using GenHTTP.Api.Content.Documentation;

using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Infrastructure;
using GenHTTP.Lambda.Services.Integrations;
using GenHTTP.Lambda.Services.Optimization;
using GenHTTP.Lambda.Services.QuietHours;
using GenHTTP.Lambda.Services.Settings;
using GenHTTP.Lambda.Services.UsageReports;

using GenHTTP.Modules.Mcp;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Mcp;

/// <summary>
/// Installation-wide settings, limits, integrations, usage reports, quiet
/// hours and database optimization, for the operator.
/// </summary>
/// <remarks>
/// A change takes what it names and leaves the rest as it is - the limits too,
/// which the API replaces as a whole - since an agent asked to raise one limit
/// should not have to repeat every other.
/// </remarks>
public sealed class SettingsOperatorTools(ISettingsService settings, ILimitsService limits, IIntegrationService integrations,
                                          IUsageReportService usageReports, IQuietHoursService quietHours, IOptimizationService optimization,
                                          ILogger<SettingsOperatorTools> logger)
{

    #region Settings and limits

    [Tool("read_settings", Title = "Read the settings", ReadOnly = true, Destructive = false, Idempotent = true, OpenWorld = false)]
    [Summary("What the operator switched on or off and chose for the whole installation: whether the platform optimizes the databases in their quiet hours, and whom the installation is for (its profile) with the profiles it may have.")]
    public ValueTask<object> ReadSettings()
        => Refusing.Async(() =>
        {
            logger.LogInformation("Read settings by operator");

            return ValueTask.FromResult(Settings());
        });

    [Tool("change_settings", Title = "Change the settings", ReadOnly = false, Destructive = false, Idempotent = true, OpenWorld = false)]
    [Summary("Changes the settings of the installation; what is left out stays as it is. optimizeDatabases: whether the platform keeps the databases in shape in their quiet hours - for whoever does it themselves. profile: whom the installation is for - home (somebody and the people around them) or enterprise (an organization) - which changes the words of its pages and the guide, nothing else; only the profiles read_settings lists are taken.")]
    public ValueTask<object> ChangeSettings([Summary("Whether the databases are optimized in their quiet hours.")] bool? optimizeDatabases = null,
                                            [Summary("Whom the installation is for."), AllowedValues(null, "cloud", "home", "enterprise")] string? profile = null)
        => Refusing.Async(() => ChangeSettingsAsync(optimizeDatabases, profile));

    [Tool("read_limits", Title = "Read the limits", ReadOnly = true, Destructive = false, Idempotent = true, OpenWorld = false)]
    [Summary("What a lambda may have and do, per tier and for all of them: the room for a version and for the data in bytes, how many days of analytics it is shown, whether it connects to other servers while nothing was decided, what each tier is called, the tier new lambdas start in, how many versions and drafts a lambda keeps, after how many unused hours a sandbox lambda goes offline and is removed, the showcase picture's size, the requests a second a lambda answers, and how many builds an address may ask the build agent for a day.")]
    public ValueTask<object> ReadLimits()
        => Refusing.Async(() =>
        {
            logger.LogInformation("Read limits by operator");

            return ValueTask.FromResult(Describe(limits.Get()));
        });

    [Tool("change_limits", Title = "Change the limits", ReadOnly = false, Destructive = false, Idempotent = true, OpenWorld = false)]
    [Summary("Changes some of the limits of the installation; what is left out stays as it is. They apply from the next request on: what a lambda has beyond a lower limit is kept, stays readable and does not grow. Values that do not fit (a negative size, a sandbox removed before it goes offline) are refused and nothing is changed.")]
    public ValueTask<object> ChangeLimits([Summary("The tier new lambdas start in."), AllowedValues(null, "Sandbox", "Production", "System")] string? defaultTier = null,
                                          [Summary("How many versions a lambda keeps.")] int? versions = null,
                                          [Summary("How many drafts a lambda may have open.")] int? features = null,
                                          [Summary("After how many hours without a visit a sandbox lambda goes offline.")] int? offlineAfterHours = null,
                                          [Summary("After how many hours without a visit a sandbox lambda is removed.")] int? removedAfterHours = null,
                                          [Summary("How large a showcase picture may be, in bytes.")] int? showcaseImageBytes = null,
                                          [Summary("How many requests a second a lambda answers.")] int? requestsPerSecond = null,
                                          [Summary("How many builds and changes an address may ask the build agent for a day.")] int? buildsPerDay = null,
                                          [Summary("What changes for the sandbox.")] TierChange? sandbox = null,
                                          [Summary("What changes for production.")] TierChange? production = null,
                                          [Summary("What changes for the system tier.")] TierChange? system = null)
        => Refusing.Async(() => ChangeLimitsAsync(new LimitsChange(defaultTier, versions, features, offlineAfterHours, removedAfterHours, showcaseImageBytes,
                                                                   requestsPerSecond, buildsPerDay, sandbox, production, system)));

    #endregion

    #region What it runs on

    [Tool("list_integrations", Title = "List what the data is kept in", ReadOnly = true, Destructive = false, Idempotent = true, OpenWorld = false)]
    [Summary("What the installation keeps its data in - the database, the files and the secrets - where its log goes and which agent builds apps, in that order, each with its name, its assembly and what it says of itself. Never a password, key or connection string.")]
    public ValueTask<object> ListIntegrations()
        => Refusing.Async(() =>
        {
            logger.LogInformation("Listed integrations by operator");

            return ValueTask.FromResult<object>(new
            {
                integrations = integrations.List().Select(i => new
                {
                    kind = IntegrationKindNames.Name(i.Info.Kind),
                    name = i.Info.Name,
                    assembly = i.Assembly,
                    details = i.Info.Details.Select(d => new { d.Label, d.Value })
                })
            });
        });

    [Tool("read_usage_report", Title = "Read the usage report", ReadOnly = true, Destructive = false, Idempotent = true, OpenWorld = false)]
    [Summary("The daily usage report of the installation: whether it is sent and where to, when it was last attempted and sent, why it failed if it did, and the last report as it was sent - how the installation runs, never what it runs.")]
    public ValueTask<object> ReadUsageReport()
        => Refusing.Async(() =>
        {
            var status = usageReports.Status;

            logger.LogInformation("Read usage report by operator");

            return ValueTask.FromResult<object>(new
            {
                enabled = status.Enabled,
                endpoint = status.Endpoint,
                attempted = status.Attempted,
                sent = status.Sent,
                failure = status.Failure,
                report = status.Report
            });
        });

    [Tool("read_quiet_hours", Title = "Read when the installation is quiet", ReadOnly = true, Destructive = false, Idempotent = true, OpenWorld = false)]
    [Summary("The installation's typical day: its share of the requests in each hour (UTC), and the quietest three hours in a row, when the databases are optimized. Unknown until enough was counted.")]
    public ValueTask<object> ReadQuietHours()
        => Refusing.Async(async () =>
        {
            logger.LogInformation("Read quiet hours by operator");

            return (object)await quietHours.OfInstallationAsync(DateTime.UtcNow);
        });

    [Tool("read_optimization", Title = "Read how the databases are kept in shape", ReadOnly = true, Destructive = false, Idempotent = true, OpenWorld = false)]
    [Summary("Whether the platform optimizes the databases in their quiet hours, how the platform's own database fared the last time, how many lambdas' databases were optimized and failed, how much room it freed, and when it last ran.")]
    public ValueTask<object> ReadOptimization()
        => Refusing.Async(async () =>
        {
            logger.LogInformation("Read optimization by operator");

            return (object)await optimization.OverviewAsync(DateTime.UtcNow);
        });

    #endregion

    #region Arguments

    /// <summary>
    /// What changes about the limits of one tier; what is left out stays.
    /// </summary>
    public sealed record TierChange([Summary("The room for a version, its code and resources, in bytes.")] long? BuildBytes = null,
                                    [Summary("The room for the data, the database and the workspace together, in bytes.")] long? DataBytes = null,
                                    [Summary("How many days of analytics its lambdas are shown.")] int? AnalyticsDays = null,
                                    [Summary("Whether its lambdas connect to other servers while nothing was decided about them.")] bool? Connectivity = null,
                                    [Summary("What the tier is called on the pages; empty for the platform's own name for it."), MaxLength(40)] string? Label = null);

    /// <summary>
    /// What a change of the limits names, as the tool takes it.
    /// </summary>
    private sealed record LimitsChange(string? DefaultTier, int? Versions, int? Features, int? OfflineAfterHours, int? RemovedAfterHours,
                                       int? ShowcaseImageBytes, int? RequestsPerSecond, int? BuildsPerDay, TierChange? Sandbox, TierChange? Production,
                                       TierChange? System);

    #endregion

    #region Implementation

    private object Settings()
    {
        var current = settings.Get();

        return new
        {
            optimizeDatabases = current.OptimizeDatabases,
            profile = InstallationProfiles.NameOf(current.Profile),
            profiles = settings.Profiles.Select(InstallationProfiles.NameOf)
        };
    }

    private async ValueTask<object> ChangeSettingsAsync(bool? optimizeDatabases, string? profile)
    {
        var current = settings.Get();

        var saved = await settings.SaveAsync(new SiteSettings(optimizeDatabases ?? current.OptimizeDatabases,
                                                              profile != null ? InstallationProfiles.Read(profile) : current.Profile));

        logger.SettingsChanged(saved);

        return Settings();
    }

    private async ValueTask<object> ChangeLimitsAsync(LimitsChange change)
    {
        var current = limits.Get();

        var (saved, previous) = await limits.SaveAsync(new ProductLimits(
            change.DefaultTier != null ? LambdaTierNames.Read(change.DefaultTier) : current.DefaultTier,
            Over(current.Sandbox, change.Sandbox),
            Over(current.Production, change.Production),
            Over(current.System, change.System),
            change.Versions ?? current.Versions,
            change.Features ?? current.Features,
            change.OfflineAfterHours is { } offline ? TimeSpan.FromHours(offline) : current.OfflineAfter,
            change.RemovedAfterHours is { } removed ? TimeSpan.FromHours(removed) : current.RemovedAfter,
            change.ShowcaseImageBytes ?? current.ShowcaseImageBytes,
            change.RequestsPerSecond ?? current.RequestsPerSecond,
            change.BuildsPerDay ?? current.BuildsPerDay
        ));

        logger.LimitsChanged(previous, saved);

        return Describe(saved);
    }

    private static TierSettings Over(TierSettings current, TierChange? change)
        => change == null
         ? current
         : new TierSettings(change.BuildBytes ?? current.BuildBytes,
                            change.DataBytes ?? current.DataBytes,
                            change.AnalyticsDays ?? current.AnalyticsDays,
                            change.Connectivity ?? current.Connectivity,
                            change.Label == null ? current.Label : string.IsNullOrWhiteSpace(change.Label) ? null : change.Label.Trim());

    private static object Describe(ProductLimits limits) => new
    {
        defaultTier = LambdaTierNames.Name(limits.DefaultTier),
        sandbox = Describe(limits.Sandbox),
        production = Describe(limits.Production),
        system = Describe(limits.System),
        versions = limits.Versions,
        features = limits.Features,
        offlineAfterHours = (int)limits.OfflineAfter.TotalHours,
        removedAfterHours = (int)limits.RemovedAfter.TotalHours,
        showcaseImageBytes = limits.ShowcaseImageBytes,
        requestsPerSecond = limits.RequestsPerSecond,
        buildsPerDay = limits.BuildsPerDay
    };

    private static object Describe(TierSettings tier) => new
    {
        buildBytes = tier.BuildBytes,
        dataBytes = tier.DataBytes,
        analyticsDays = tier.AnalyticsDays,
        connectivity = tier.Connectivity,
        label = tier.Label
    };

    #endregion

}
