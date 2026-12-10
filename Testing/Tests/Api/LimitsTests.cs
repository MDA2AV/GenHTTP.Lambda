using System.Net;
using System.Text.Json;

using GenHTTP.Lambda.Rest.Model;
using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Services.Deployment.Model;
using GenHTTP.Lambda.Services.Settings;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

using Microsoft.Data.Sqlite;

namespace GenHTTP.Lambda.Tests.Api;

/// <summary>
/// The limits of the tiers, which the operator sets in the panel while the
/// server runs rather than by restarting it with other variables.
/// </summary>
[TestClass]
public sealed class LimitsTests
{
    private const string Token = LambdaFixture.OperatorToken;

    private static readonly JsonSerializerOptions Web = new(JsonSerializerDefaults.Web);

    [TestMethod]
    public async Task TheOperatorChangesTheAllowancesWhileTheServerRuns()
    {
        await using var fixture = await LambdaFixture.CreateAsync(o => LambdaFixture.WithPanel(o).WithSizes(build: 1234 * 1024) with { DeploymentLifetime = TimeSpan.FromHours(36) });

        // the configured defaults, until the operator saves them
        var limits = await ReadAsync(fixture);

        Assert.AreEqual(1234 * 1024, limits.Sandbox.BuildBytes, "what the host said is the default");
        Assert.AreEqual(fixture.Options.Production.BuildBytes, limits.Production.BuildBytes);
        Assert.AreEqual(fixture.Options.Production.DataBytes, limits.Production.DataBytes);
        Assert.AreEqual(fixture.Options.System.DataBytes, limits.System.DataBytes);
        Assert.AreEqual("Sandbox", limits.DefaultTier);
        Assert.IsTrue(limits.Production.Connectivity, "production connects by default, as the premium tier did");
        Assert.IsFalse(limits.Sandbox.Connectivity);
        Assert.AreEqual(36, limits.OfflineAfterHours);
        Assert.AreEqual(fixture.Options.RateLimit, limits.RequestsPerSecond);
        Assert.AreEqual(7, limits.Sandbox.AnalyticsDays);
        Assert.AreEqual(365, limits.Production.AnalyticsDays);
        Assert.AreEqual(365, limits.System.AnalyticsDays);

        // what is refused saves nothing of itself
        foreach (var (refused, why) in new (LimitsModel, string)[]
                 {
                     (limits with { Production = limits.Production with { BuildBytes = limits.Sandbox.BuildBytes - 1 } }, "build bytes"),
                     (limits with { Production = limits.Production with { AnalyticsDays = 400 } }, "a year is all that is kept"),
                     (limits with { RequestsPerSecond = 0 }, "a limit of zero")
                 })
        {
            using var response = await SendAsync(fixture, HttpMethod.Put, refused);

            Assert.AreEqual(HttpStatusCode.BadRequest, response.StatusCode, why);
        }

        Assert.AreEqual(limits, await ReadAsync(fixture), "and nothing of it was saved");

        using (var response = await SendAsync(fixture, HttpMethod.Put, limits with { Production = limits.Production with { BuildBytes = limits.Sandbox.BuildBytes - 1 } }))
        {
            Assert.Contains("build bytes", await response.Content.ReadAsStringAsync(), "production may not allow less than the sandbox");
        }

        // a version that fits before does not once the operator lowered the sandbox's allowance - without a restart
        var sandbox = await fixture.CreateLambdaAsync();
        var production = await fixture.CreateLambdaAsync();

        await fixture.ChangeTierAsync(production.PrivateKey, LambdaTier.Production);

        using (var before = await SaveAsync(fixture, sandbox.PrivateKey, Coding(2000)))
        {
            Assert.AreEqual(HttpStatusCode.Created, before.StatusCode, "two thousand bytes fit before");
        }

        await ChangeAsync(fixture, limits with
        {
            Sandbox = limits.Sandbox with { BuildBytes = 1024, AnalyticsDays = 30 }, OfflineAfterHours = 48, RemovedAfterHours = 24 * 10
        });

        Assert.AreEqual(30, (await ReadAsync(fixture)).Sandbox.AnalyticsDays);

        using (var refused = await SaveAsync(fixture, sandbox.PrivateKey, Coding(2000)))
        {
            Assert.AreEqual(HttpStatusCode.BadRequest, refused.StatusCode, "and not once the operator lowered it, without a restart");
            Assert.Contains("1 KB", await refused.Content.ReadAsStringAsync());
        }

        using (var unaffected = await SaveAsync(fixture, production.PrivateKey, Coding(2000)))
        {
            Assert.AreEqual(HttpStatusCode.Created, unaffected.StatusCode, "a lambda in production is held to its own tier's");
        }

        // the site says what the operator set
        using (var response = await fixture.GetAsync("/api/v1/system"))
        {
            var platform = await response.GetContentAsync<PlatformResponse>();

            Assert.AreEqual(1024, platform.BuildBytes);
            Assert.AreEqual(48, platform.DeploymentLifetimeHours);
            Assert.AreEqual(10, platform.RetentionDays);
        }

        // a lowered data limit holds from the next connection
        using (var on = await fixture.SendAsync(HttpMethod.Put, $"/api/v1/lambdas/{production.PrivateKey}/data/database"))
        {
            Assert.AreEqual(HttpStatusCode.OK, on.StatusCode);
        }

        await fixture.DeployAsync(production.PrivateKey, """
            return Inline.Create().Get(() =>
            {
                using var db = Database.GetConnection();
                using var command = db.CreateCommand();

                command.CommandText = "CREATE TABLE IF NOT EXISTS blobs (content BLOB); INSERT INTO blobs SELECT randomblob(100000) FROM (SELECT 1 UNION SELECT 2 UNION SELECT 3 UNION SELECT 4)";

                try
                {
                    command.ExecuteNonQuery();
                    return "grew";
                }
                catch (SqliteException e)
                {
                    return e.Message;
                }
            });
            """);

        Assert.AreEqual("grew", await ServedAsync(fixture, $"http://{production.PublicKey}.localhost/"));

        var current = await ReadAsync(fixture);

        await ChangeAsync(fixture, current with { Sandbox = current.Sandbox with { DataBytes = 256 * 1024 }, Production = current.Production with { DataBytes = 256 * 1024 } });

        StringAssert.Contains(await ServedAsync(fixture, $"http://{production.PublicKey}.localhost/"), "full", "the records it has are kept; it grows no further");
    }

    [TestMethod]
    public async Task TheOperatorDecidesWhereNewLambdasStartWhatTheTiersAreCalledAndWhatEveryTierMayHave()
    {
        // a host may give a tier a label of its own, as genhttp.dev did before its tiers went by their names
        await using var fixture = await LambdaFixture.CreateAsync(o => LambdaFixture.WithPanel(o) with { Sandbox = o.Sandbox with { Label = "Free" } });

        var lambda = await fixture.CreateLambdaAsync();

        Assert.AreEqual(nameof(LambdaTier.Sandbox), lambda.Tier, "the sandbox, by default");
        Assert.AreEqual("Free", lambda.TierPolicy.Label, "what the host calls the sandbox");
        Assert.AreEqual(nameof(LambdaTier.Production), lambda.TierPolicy.Above);

        var current = await ReadAsync(fixture);

        // a label is what the pages call a tier, and the API still names it by its purpose
        using (var saved = await SendAsync(fixture, HttpMethod.Put, current with { Sandbox = current.Sandbox with { Label = "  Trying " }, Production = current.Production with { Label = "Business" } }))
        {
            Assert.AreEqual(HttpStatusCode.OK, saved.StatusCode, await saved.Content.ReadAsStringAsync());
        }

        Assert.AreEqual("Trying", (await ReadAsync(fixture)).Sandbox.Label, "trimmed");

        using (var read = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}"))
        {
            var labelled = await read.GetContentAsync<LambdaResponse>();

            Assert.AreEqual(nameof(LambdaTier.Sandbox), labelled.Tier, "the identifier, never the label");
            Assert.AreEqual("Trying", labelled.TierPolicy.Label);
            Assert.AreEqual("Business", labelled.TierPolicy.AboveLabel);
        }

        using (var cleared = await SendAsync(fixture, HttpMethod.Put, (await ReadAsync(fixture)) with { Sandbox = current.Sandbox with { Label = "" } }))
        {
            Assert.AreEqual(HttpStatusCode.OK, cleared.StatusCode);
        }

        Assert.IsNull((await ReadAsync(fixture)).Sandbox.Label, "an empty label is the tier's own name again");

        using (var tooLong = await SendAsync(fixture, HttpMethod.Put, current with { Sandbox = current.Sandbox with { Label = new string('x', 25) } }))
        {
            Assert.AreEqual(HttpStatusCode.BadRequest, tooLong.StatusCode);
        }

        // new lambdas start in the tier the operator chose
        current = await ReadAsync(fixture);

        await ChangeAsync(fixture, current with { DefaultTier = "Production" });

        var created = await fixture.CreateLambdaAsync();

        Assert.AreEqual(nameof(LambdaTier.Production), created.Tier);
        Assert.IsNull(created.KeptUntil, "and is kept, as production is");

        using (var refused = await SendAsync(fixture, HttpMethod.Put, current with { DefaultTier = "System" }))
        {
            Assert.AreEqual(HttpStatusCode.BadRequest, refused.StatusCode, "a system lambda is the installation's own, which nobody starts by creating one");
        }

        // versions and features are the same for every tier
        current = await ReadAsync(fixture);

        Assert.AreEqual(fixture.Options.MaxVersions, current.Versions);
        Assert.AreEqual(fixture.Options.MaxFeatures, current.Features);

        await ChangeAsync(fixture, current with { Features = 1 });

        await fixture.DeployAsync(created.PrivateKey, "return Content.From(Resource.FromString(\"x\"));");

        using (var first = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{created.PrivateKey}/features", new CreateFeatureRequest("one")))
        {
            Assert.AreEqual(HttpStatusCode.Created, first.StatusCode, await first.Content.ReadAsStringAsync());
        }

        using var second = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{created.PrivateKey}/features", new CreateFeatureRequest("two"));

        Assert.AreEqual(HttpStatusCode.Conflict, second.StatusCode, "production has no more of them than the sandbox");
    }

    [TestMethod]
    public async Task WhatTheOperatorSavedOutlivesARestartAndWinsOverTheEnvironment()
    {
        var directory = Path.Combine(Path.GetTempPath(), "genhttp-lambda-tests", Guid.NewGuid().ToString("n"));

        await using (var first = await LambdaFixture.CreateAsync(o => LambdaFixture.WithPanel(o) with { DataDirectory = directory }))
        {
            // what a panel saved while code and assets, the workspace and the
            // database had an allowance each - under the names the migration to
            // the purpose tiers gave them; the sandbox database's left as it was
            await using var connection = new SqliteConnection($"Data Source={PlatformFiles.Records(first.Options.DataDirectory)};Pooling=false");

            await connection.OpenAsync();

            await using var command = connection.CreateCommand();

            command.CommandText = "INSERT INTO settings (key, value) VALUES ('limits.sandbox.code-characters', '1000'), ('limits.sandbox.asset-bytes', '2048'), "
                                + "('limits.sandbox.workspace-bytes', '8192'), ('limits.production.asset-bytes', '4096')";

            await command.ExecuteNonQueryAsync();
        }

        SqliteConnection.ClearAllPools();

        // the four allowances saved before are the two they became
        await using (var second = await LambdaFixture.CreateAsync(o => LambdaFixture.WithPanel(o) with { DataDirectory = directory }))
        {
            var limits = await ReadAsync(second);

            Assert.AreEqual(3048, limits.Sandbox.BuildBytes, "code and assets together, as a version may now come to");
            Assert.AreEqual(8192 + RetiredAllowances.Defaults["database-bytes"].Sandbox, limits.Sandbox.DataBytes, "the workspace and the database's default together");
            Assert.AreEqual(4096 + RetiredAllowances.Defaults["code-characters"].Production, limits.Production.BuildBytes, "and an allowance saved alone with the other's default");
            Assert.AreEqual(second.Options.Production.DataBytes, limits.Production.DataBytes, "what was never saved is the default");

            await ChangeAsync(second, limits with { Sandbox = limits.Sandbox with { BuildBytes = 4096, Label = "Free" }, BuildsPerDay = 3, Versions = 7 });

            await using var check = new SqliteConnection($"Data Source={PlatformFiles.Records(second.Options.DataDirectory)};Pooling=false");

            await check.OpenAsync();

            await using var query = check.CreateCommand();

            query.CommandText = "SELECT count(*) FROM settings WHERE key LIKE '%code-characters' OR key LIKE '%asset-bytes' OR key LIKE '%workspace-bytes' OR key LIKE '%database-bytes'";

            Assert.AreEqual(0L, (long)(await query.ExecuteScalarAsync())!, "saved once, the four are gone");
        }

        SqliteConnection.ClearAllPools();

        // what a host restarted with another default looks like
        await using var third = await LambdaFixture.CreateAsync(o => LambdaFixture.WithPanel(o).WithSizes(build: 9000) with { DataDirectory = directory });

        var kept = await ReadAsync(third);

        Assert.AreEqual(4096, kept.Sandbox.BuildBytes, "a saved limit wins over the environment");
        Assert.AreEqual("Free", kept.Sandbox.Label);
        Assert.AreEqual(3, kept.BuildsPerDay);
        Assert.AreEqual(7, kept.Versions);
    }

    #region Helpers

    private static async Task<LimitsModel> ReadAsync(LambdaFixture fixture)
    {
        using var response = await SendAsync(fixture, HttpMethod.Get);

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);

        return await response.GetContentAsync<LimitsModel>();
    }

    private static async Task ChangeAsync(LambdaFixture fixture, LimitsModel limits)
    {
        using var response = await SendAsync(fixture, HttpMethod.Put, limits);

        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode, await response.Content.ReadAsStringAsync());

        Assert.AreEqual(limits, await response.GetContentAsync<LimitsModel>());
    }

    private static async Task<HttpResponseMessage> SendAsync(LambdaFixture fixture, HttpMethod method, LimitsModel? limits = null)
    {
        using var request = fixture.Host.GetRequest("/api/v1/admin/limits", method);

        request.Headers.Add("X-Admin-Token", Token);

        if (limits != null)
        {
            request.Content = System.Net.Http.Json.JsonContent.Create(limits, options: Web);
        }

        return await fixture.Host.GetResponseAsync(request);
    }

    private static async Task<string> ServedAsync(LambdaFixture fixture, string path)
    {
        using var served = await fixture.GetAsync(path);

        var content = await served.GetContentAsync();

        Assert.AreEqual(HttpStatusCode.OK, served.StatusCode, content);

        return content;
    }

    private static LambdaFile[] Coding(int bytes)
    {
        const string code = "return Content.From(Resource.FromString(\"x\"));\n// ";

        return [new(LambdaSource.EntryName, code + new string('a', bytes - code.Length))];
    }

    private static Task<HttpResponseMessage> SaveAsync(LambdaFixture fixture, string privateKey, LambdaFile[] files)
        => fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{privateKey}/versions", new VersionRequest(files));

    #endregion

}
