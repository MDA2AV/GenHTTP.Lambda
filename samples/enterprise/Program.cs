using GenHTTP.Lambda;
using GenHTTP.Lambda.Administration;
using GenHTTP.Lambda.Api;
using GenHTTP.Lambda.Community;
using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Editing;
using GenHTTP.Lambda.Execution;
using GenHTTP.Lambda.Integrations.PostgreSql;
using GenHTTP.Lambda.Mcp;
using GenHTTP.Lambda.Server;
using GenHTTP.Lambda.Services.Hosting;
using GenHTTP.Lambda.Sources;

using GenHTTP.Modules.Layouting;

// An installation of an organization's own: nothing is read from the
// environment, since whoever builds this knows what they run on - the values
// below are theirs to change, and the integrations theirs to choose. As it is,
// it runs in the image of docker-compose.yml, beside its PostgreSQL server.

// the organization's PostgreSQL server: its records, its analytics and a schema per app
const string Database = "Host=postgres;Database=lambda;Username=lambda;Password=change-me";

await using var platform = await LambdaPlatform.Create()
                                               .Options(new LambdaOptions
                                               {
                                                   PublicUrl = "http://localhost:8080",
                                                   Addressing = LambdaAddressing.Paths,
                                                   DataDirectory = "/data",
                                                   AdminToken = "change-me",
                                                   Branding = true,
                                                   Profile = InstallationProfile.Enterprise
                                               })
                                               .Database(PostgreSqlDatabase.Create(Database))
                                               .BuildAsync();

var site = Layout.Create()
                 .Add(PlatformRoutes.Api, RestApi.Create(platform))
                 .Add(PlatformRoutes.Mcp, McpServer.Create(platform))
                 .Add(PlatformRoutes.Editor, Editor.Create(platform))
                 .Add(PlatformRoutes.Admin, AdminPanel.Create(platform).Add(OperatorMcp.Create(platform)))
                 .Add(SourcePages.Create(platform))
                 .Add(LandingPage.Create(platform));

return await LambdaServer.Create(platform)
                         .Settings(new ServerSettings { Port = 8080 })
                         .Handler(Runner.Create(platform).Site(site))
                         .RunAsync();
