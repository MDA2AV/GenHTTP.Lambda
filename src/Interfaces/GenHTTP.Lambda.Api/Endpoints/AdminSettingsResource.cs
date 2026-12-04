using GenHTTP.Api.Content.Documentation;
using GenHTTP.Api.Protocol;

using GenHTTP.Lambda.Api.Infrastructure;
using GenHTTP.Lambda.Api.Model;
using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Infrastructure;
using GenHTTP.Lambda.Services.Integrations;
using GenHTTP.Lambda.Services.Optimization;
using GenHTTP.Lambda.Services.QuietHours;
using GenHTTP.Lambda.Services.Settings;
using GenHTTP.Lambda.Services.UsageReports;

using GenHTTP.Modules.Reflection;
using GenHTTP.Modules.Webservices;

using Microsoft.Extensions.Logging;

namespace GenHTTP.Lambda.Api;

/// <summary>
/// Installation-wide settings, limits, upkeep, quiet hours, usage report and
/// integrations, for the operator.
/// </summary>
[Tag(ApiDocumentation.Administration)]
public sealed class AdminSettingsResource(ISettingsService settings, ILimitsService limits, IOptimizationService optimization,
                                          IQuietHoursService quietHours, IUsageReportService usageReports, IIntegrationService integrations,
                                          ILogger<AdminSettingsResource> logger)
{

    #region Settings

    [ResourceMethod("settings")]
    [Summary("Reads what the operator has switched on or off, and chosen")]
    [return: Summary("The settings of the installation, and the profiles it may have")]
    public SettingsResponse GetSettings() => SettingsResponse.Of(settings);

    [ResourceMethod(Method.Put, "settings")]
    [Summary("Changes the settings")]
    [Remarks("""
             What the body names; what it leaves out stays as it is. They apply at once: the switches to the next run of the
             platform's jobs, the profile to the next page served and the next `platform_guide` an agent reads. Whether the
             build agent builds and changes apps is `PUT /admin/agent`.
             """)]
    [Response(ResponseStatus.BadRequest, "The profile is not one this installation offers - `profiles` lists those, and where it lists none the host decided which it is.",
              Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
    [return: Summary("The settings, as they were saved")]
    public async ValueTask<SettingsResponse> ChangeSettings(SettingsModel body)
    {
        var current = settings.Get();

        var profile = current.Profile;

        if (body.Profile != null)
        {
            profile = InstallationProfiles.Read(body.Profile);
        }

        var saved = await settings.SaveAsync(new SiteSettings(body.OptimizeDatabases ?? current.OptimizeDatabases, profile));

        logger.SettingsChanged(saved);

        return SettingsResponse.Of(settings);
    }

    #endregion

    #region Keeping the databases in shape

    [ResourceMethod("optimization")]
    [Summary("Reads how the databases are kept in shape")]
    [Remarks("""
             Whether the platform optimizes the databases itself (`optimizeDatabases` among the settings), what the last
             optimization of its own records and analytics did, and how many lambdas' databases were optimized in the last day.
             Each database is optimized at most once a day, in its quiet hours (see `GET /admin/quiet-hours`): a lambda's in its
             own where enough was counted to tell them, else in the installation's - and only where it was visited since it was
             last optimized. Drafts' copies are not. What is done is the database's own upkeep - on SQLite `PRAGMA optimize`, a
             `VACUUM` where a good part of a file is free and the file is small enough, and a checkpoint of its journal; on
             PostgreSQL `VACUUM (ANALYZE)` of every table.
             """)]
    [return: Summary("How the databases are kept in shape")]
    public async ValueTask<OptimizationOverview> GetOptimization() => await optimization.OverviewAsync(DateTime.UtcNow);

    #endregion

    #region Quiet hours

    [ResourceMethod("quiet-hours")]
    [Summary("Reads when the installation is usually quiet")]
    [Remarks("""
             How many requests the server answers in each hour of a typical day, in UTC, and its quietest three hours - an
             indication for work that can wait, such as optimizing the databases, not a measurement. Counted in memory as requests
             are answered and written down hourly, an average in which a week ago counts half as much as today; until every hour
             of the day was counted at least once, `known` is false. A lambda's typical day is `typicalDay` of `GET /admin/lambdas/{publicKey}`.
             """)]
    [return: Summary("The installation's typical day")]
    public async ValueTask<TypicalDay> GetQuietHours() => await quietHours.OfInstallationAsync(DateTime.UtcNow);

    #endregion

    #region Usage report

    [ResourceMethod("usage-report")]
    [Summary("Reads the usage report")]
    [Remarks("""
             Whether the installation sends its usage report, where to, and the last one exactly as it was sent. Reports are sent
             once a day, the first shortly after the server starts; switching them on or off is the environment's
             (`LAMBDA_USAGE_REPORTS`), not a setting here.
             """)]
    [return: Summary("The usage report and how the last one fared")]
    public UsageReportResponse GetUsageReport()
    {
        var status = usageReports.Status;

        return new UsageReportResponse(status.Enabled, status.Endpoint, status.Attempted, status.Sent, status.Failure, status.Report);
    }

    #endregion

    #region Integrations

    [ResourceMethod("integrations")]
    [Summary("Lists what the installation keeps its data in")]
    [Remarks("""
             The database the platform keeps its records, its analytics and the lambdas' databases in, where the lambdas' files
             are kept, where their secrets are, where the log goes and - where there is one - the agent that builds apps, each
             with what it says about where, and whether it is the platform's own, which every installation has unless its host
             chooses another. Chosen by the host as it starts (`LAMBDA_DATABASE` on the community edition), not here. Never a
             password, a key or a connection string.
             """)]
    [return: Summary("The database, the files, the secrets, the log and the agent, in that order")]
    public IReadOnlyList<IntegrationResponse> GetIntegrations() => [.. integrations.List().Select(IntegrationResponse.Of)];

    #endregion

    #region Limits

    [ResourceMethod("limits")]
    [Summary("Reads what a lambda may have and do, per tier")]
    [Remarks("""
             Where the operator has not saved them yet, these are the defaults - the built in ones, or what the host of the
             installation sets. What a tier is for is fixed: the
             sandbox is taken offline once unused, production and system lambdas are kept and may answer at a domain of their
             own, and system lambdas are the installation's own. What is set here is how much each may have, whether it
             connects to other servers by default, and what it is called on the pages.
             """)]
    [return: Summary("The limits of the installation")]
    public LimitsModel GetLimits() => Describe(limits.Get());

    [ResourceMethod(Method.Put, "limits")]
    [Summary("Replaces the limits, all of them")]
    [Remarks("""
             They apply to what is checked next - a save, an upload, a write to a workspace, a connection to a database, the next
             sweep - and take nothing away that a lambda already has; nothing is built again, but where a tier's connectivity
             default changes. Every number must be greater than zero, no tier may show more days of analytics than are kept (a
             year), production must not allow less than the sandbox, a label is at most 24 characters, and a new lambda starts in
             the sandbox or in production. An empty label is the tier's own name, which the pages translate.
             """)]
    [Response(ResponseStatus.BadRequest, "A value is zero or less, more days of analytics than are kept, production would allow less than the sandbox, a label is too long, or new lambdas would start in a tier of the installation's own. Nothing was changed.",
              Type = typeof(ErrorResponse), ContentType = ApiDocumentation.Json)]
    [return: Summary("The limits, as they were saved")]
    public async ValueTask<LimitsModel> ChangeLimits(LimitsModel body)
    {
        var (saved, previous) = await limits.SaveAsync(new ProductLimits(
            TierDescription.Parse(body.DefaultTier),
            Tier(body.Sandbox),
            Tier(body.Production),
            Tier(body.System),
            body.Versions,
            body.Features,
            TimeSpan.FromHours(body.OfflineAfterHours),
            TimeSpan.FromHours(body.RemovedAfterHours),
            body.ShowcaseImageBytes,
            body.RequestsPerSecond,
            body.BuildsPerDay
        ));

        logger.LimitsChanged(previous, saved);

        return Describe(saved);
    }

    private static TierSettings Tier(TierLimitsModel model)
        => new(model.BuildBytes, model.DataBytes, model.AnalyticsDays, model.Connectivity, model.Label);

    private static TierLimitsModel Describe(TierSettings limits)
        => new(limits.BuildBytes, limits.DataBytes, limits.AnalyticsDays, limits.Connectivity, limits.Label);

    private static LimitsModel Describe(ProductLimits limits)
        => new(LambdaTierNames.Name(limits.DefaultTier), Describe(limits.Sandbox), Describe(limits.Production), Describe(limits.System), limits.Versions, limits.Features,
               (int)limits.OfflineAfter.TotalHours, (int)limits.RemovedAfter.TotalHours, limits.ShowcaseImageBytes, limits.RequestsPerSecond, limits.BuildsPerDay);

    #endregion

}
