using System.Net;
using System.Text;
using System.Text.Json.Nodes;

using GenHTTP.Lambda.Api.Model;
using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Integrations;
using GenHTTP.Lambda.Integrations.Databases;
using GenHTTP.Lambda.Services.Analytics;
using GenHTTP.Lambda.Services.Deployment.Model;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Services.Optimization;
using GenHTTP.Lambda.Tests.Infrastructure;

using GenHTTP.Testing;

using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace GenHTTP.Lambda.Tests.Integrations;

/// <summary>
/// The community edition with its data in PostgreSQL: the platform's records
/// and analytics in schemas of their own, every lambda's database a schema
/// reached under a role of its own - and lambdas written as everywhere else.
/// </summary>
/// <remarks>
/// Run where <c>LAMBDA_TEST_POSTGRES</c> names a server (see <see cref="TestDatabase"/>),
/// which CI starts beside the tests; inconclusive elsewhere.
/// </remarks>
[TestClass]
[TestCategory("PostgreSql")]
public sealed class PostgreSqlTests
{

    [TestMethod]
    public async Task ThePlatformKeepsItsRecordsAndItsAnalyticsInPostgreSql()
    {
        await using var database = await TestDatabase.CreateAsync();

        await using var fixture = await LambdaFixture.CreateCommunityAsync(LambdaFixture.WithPanel, database.Integration);

        var lambda = await fixture.CreateLambdaAsync("kept");

        Assert.AreEqual(1L, await database.QueryAsync("SELECT COUNT(*) FROM platform.lambdas WHERE public_key = 'kept'"));
        Assert.AreEqual(true, await database.QueryAsync("SELECT EXISTS (SELECT 1 FROM pg_tables WHERE schemaname = 'analytics' AND tablename = 'days')"));

        await fixture.DeployAsync(lambda.PrivateKey, "return Inline.Create().Get(() => \"counted\");");

        using (var on = await fixture.SendAsync(HttpMethod.Put, $"/api/v1/lambdas/{lambda.PrivateKey}/analytics"))
        {
            Assert.AreEqual(HttpStatusCode.OK, on.StatusCode, await on.Content.ReadAsStringAsync());
        }

        using (var visit = await fixture.GetAsync("/lambda/kept/"))
        {
            Assert.AreEqual(HttpStatusCode.OK, visit.StatusCode);
        }

        await fixture.Platform.Services.GetRequiredService<IAnalyticsService>().FlushAsync();

        Assert.AreEqual(1L, await database.QueryAsync("SELECT CAST(SUM(hits) AS bigint) FROM analytics.days"));

        await fixture.ShareAsync("Acme.woff2", new TestFont("Acme Sans", Axis: (100, 900), Italic: true).Woff2());

        var font = (await fixture.OperateAsync<SharedFilesResponse>(HttpMethod.Get, "shared")).Files.Single().Font!;

        Assert.AreEqual(("Acme Sans", 100, 900, true), (font.Family, font.From, font.To, font.Italic));

        var branding = await fixture.OperateAsync<BrandingResponse>(HttpMethod.Put, "branding/fonts", new { text = (string[])["Acme.woff2"] });

        Assert.Contains("@font-face", branding.StyleSheet!, "and what the pages are drawn with");

        using var integrations = await fixture.GetAsOperatorAsync("/api/v1/admin/integrations");

        var listed = await integrations.GetContentAsync<List<IntegrationResponse>>();

        Assert.AreEqual("PostgreSQL", listed[0].Name);
        Assert.AreEqual("GenHTTP.Lambda.Integrations.PostgreSql", listed[0].Assembly);
        Assert.IsFalse(listed.SelectMany(i => i.Details).Any(d => d.Value.Contains("Password", StringComparison.OrdinalIgnoreCase)), "never what grants access");

        var guide = await Guide.ReadAsync(fixture);

        Assert.Contains("Here: PostgreSQL", Guide.Section(guide, "database"), "what the integration adds to its section");
        Assert.IsLessThan(28_000, Encoding.UTF8.GetByteCount(guide), "within the guide's room, as on SQLite");
    }

    /// <summary>
    /// The pictures are files there too, and one an installation kept in its
    /// records before is moved out as it starts (V2 and <c>PictureMove</c>
    /// on PostgreSQL).
    /// </summary>
    [TestMethod]
    public async Task APictureKeptInTheRecordsBeforeIsMovedOutAsThePlatformStarts()
    {
        await using var database = await TestDatabase.CreateAsync();

        var directory = Path.Combine(Path.GetTempPath(), "genhttp-lambda-tests", Guid.NewGuid().ToString("n"));

        LambdaOptions Configure(LambdaOptions options) => LambdaFixture.WithPanel(options) with { DataDirectory = directory };

        byte[] png = [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, 1, 2, 3, 4];

        await using (var first = await LambdaFixture.CreateCommunityAsync(Configure, database.Integration))
        {
            var lambda = await first.CreateLambdaAsync("framed");

            await first.DeployAsync(lambda.PrivateKey);

            using var put = await first.SendAsync(HttpMethod.Put, $"/api/v1/lambdas/{lambda.PrivateKey}/showcase",
                                                  new ShowcaseRequest("Title", "Description.", Convert.ToBase64String(png)));

            Assert.AreEqual(HttpStatusCode.OK, put.StatusCode, await put.Content.ReadAsStringAsync());
        }

        Assert.AreEqual(0L, await database.QueryAsync("SELECT CAST(COALESCE(SUM(octet_length(image)), 0) AS bigint) FROM platform.showcases"), "no picture in the database");

        // as an installation from before kept it: in its row, no file
        foreach (var file in Directory.GetFiles(Path.Combine(directory, "showcase")))
        {
            File.Delete(file);
        }

        await database.QueryAsync($"UPDATE platform.showcases SET image = '\\x{Convert.ToHexString(png)}'::bytea, image_bytes = 0");

        await using var second = await LambdaFixture.CreateCommunityAsync(Configure, database.Integration);

        Assert.AreEqual(0L, await database.QueryAsync("SELECT CAST(COALESCE(SUM(octet_length(image)), 0) AS bigint) FROM platform.showcases"), "moved out of its row");
        Assert.AreEqual((long)png.Length, await database.QueryAsync("SELECT CAST(SUM(image_bytes) AS bigint) FROM platform.showcases"));

        using var image = await second.GetAsync("/api/v1/showcases/framed/image");

        Assert.AreEqual(HttpStatusCode.OK, image.StatusCode);
        CollectionAssert.AreEqual(png, await image.Content.ReadAsByteArrayAsync());
    }

    /// <summary>
    /// PostgreSQL cannot hold a schema to a size, so a lambda past its room
    /// is handed connections that only read: it keeps serving what it has,
    /// starts as before, and writes nothing more - not even a delete, which
    /// the docs say.
    /// </summary>
    [TestMethod]
    public async Task ADatabasePastItsRoomOnlyReads()
    {
        await using var database = await TestDatabase.CreateAsync();

        await using var fixture = await LambdaFixture.CreateCommunityAsync(o => o with { Sandbox = o.Sandbox with { DataBytes = 512 * 1024 } }, database.Integration);

        var lambda = await fixture.CreateLambdaAsync("full");

        await NeutralNotes.SaveAsync(fixture, lambda.PrivateKey);

        await NeutralNotes.ServedAsync(fixture, "/lambda/full/add?text=first");

        // a megabyte of what does not compress, in one connection opened while there was room
        var id = await fixture.Lambdas.GetIdAsync(lambda.PrivateKey);

        await database.QueryAsync($"""
            INSERT INTO lambda_{id}.notes (id, text, created)
            SELECT md5(n::text), string_agg(md5(n::text || m::text), ''), '2026-01-01T00:00:00Z'
            FROM generate_series(1, 512) n, generate_series(1, 64) m GROUP BY n
            """);

        // reading what the database holds measures it again
        using (var store = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}/data/database"))
        {
            Assert.AreEqual(HttpStatusCode.OK, store.StatusCode);
        }

        using (var refused = await fixture.GetAsync("/lambda/full/add?text=second"))
        {
            Assert.AreEqual(HttpStatusCode.InternalServerError, refused.StatusCode, "past its room, it writes nothing more");
        }

        Assert.AreEqual("513", await NeutralNotes.ServedAsync(fixture, "/lambda/full/count"), "and reads what it has");

        await fixture.DeployAsync(lambda.PrivateKey);

        Assert.AreEqual("513", await NeutralNotes.ServedAsync(fixture, "/lambda/full/count"), "a migration that has nothing to write starts as before");
    }

    [TestMethod]
    public async Task ALambdaKeepsItsRecordsInASchemaOfItsOwnWithTheSameCode()
    {
        await using var database = await TestDatabase.CreateAsync();

        await using var fixture = await LambdaFixture.CreateCommunityAsync(database: database.Integration);

        var lambda = await fixture.CreateLambdaAsync("notes");

        await NeutralNotes.SaveAsync(fixture, lambda.PrivateKey);

        Assert.AreEqual("1", await NeutralNotes.ServedAsync(fixture, "/lambda/notes/add?text=milk"));
        Assert.AreEqual("1", await NeutralNotes.ServedAsync(fixture, "/lambda/notes/add?text=bread"));

        Assert.AreEqual("milk,bread", await NeutralNotes.ServedAsync(fixture, "/lambda/notes/notes"));
        Assert.AreEqual("bread", await NeutralNotes.ServedAsync(fixture, "/lambda/notes/done"), "names folded to lower case, flags as booleans");

        var id = await fixture.Lambdas.GetIdAsync(lambda.PrivateKey);

        Assert.AreEqual(2L, await database.QueryAsync($"SELECT COUNT(*) FROM lambda_{id}.notes"));

        using var tables = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}/database");

        var described = await tables.GetContentAsync<DatabaseResponse>();

        Assert.IsTrue(described.Tables.Any(t => t is { Name: "notes", Rows: 2 }), "the owner reads it as on any other database");
        Assert.IsTrue(described.Tables.Any(t => t.Migrations), "the table Evolve keeps of what it applied");
        Assert.IsTrue(described.UsedBytes > 0);

        using var rows = await fixture.GetAsync($"/api/v1/lambdas/{lambda.PrivateKey}/database/tables/notes?order=created&descending=false");

        var page = (JsonObject)JsonNode.Parse(await rows.Content.ReadAsStringAsync())!;

        Assert.AreEqual("milk", page["rows"]![0]![1]!.GetValue<string>());
        Assert.IsTrue(page["rows"]![0]![3]!.GetValue<bool>(), "a boolean travels as one");
    }

    [TestMethod]
    public async Task ALambdaReachesNothingButItsOwnSchema()
    {
        await using var database = await TestDatabase.CreateAsync();

        await using var fixture = await LambdaFixture.CreateCommunityAsync(database: database.Integration);

        var other = await fixture.CreateLambdaAsync("other");

        await NeutralNotes.SaveAsync(fixture, other.PrivateKey);

        await NeutralNotes.ServedAsync(fixture, "/lambda/other/add?text=private");

        var id = await fixture.Lambdas.GetIdAsync(other.PrivateKey);

        var prying = await fixture.CreateLambdaAsync("prying");

        using (var on = await fixture.SendAsync(HttpMethod.Put, $"/api/v1/lambdas/{prying.PrivateKey}/data/database"))
        {
            Assert.AreEqual(HttpStatusCode.OK, on.StatusCode);
        }

        await fixture.DeployAsync(prying.PrivateKey, $$"""
            string Run(string sql)
            {
                try
                {
                    using var connection = Database.GetConnection();
                    using var command = connection.CreateCommand();

                    command.CommandText = sql;

                    return Convert.ToString(command.ExecuteScalar());
                }
                catch (DbException e)
                {
                    return "refused: " + e.Message;
                }
            }

            return Inline.Create()
                         .Get("platform", () => Run("SELECT private_key FROM platform.lambdas LIMIT 1"))
                         .Get("other", () => Run("SELECT text FROM lambda_{{id}}.notes LIMIT 1"))
                         .Get("role", () => Run("SET ROLE postgres; SELECT 1"))
                         .Get("schema", () => Run("CREATE SCHEMA mine"));
            """);

        foreach (var path in new[] { "platform", "other", "role", "schema" })
        {
            var answer = await NeutralNotes.ServedAsync(fixture, $"/lambda/prying/{path}");

            Assert.StartsWith("refused:", answer, path);
        }
    }

    /// <summary>
    /// Several servers may keep one installation in one PostgreSQL database:
    /// each makes a lambda's role the same password, from the installation's,
    /// so one reaching a lambda's records locks no other out of them - and
    /// none has to change the role's password for it.
    /// </summary>
    [TestMethod]
    public async Task EveryServerOfAnInstallationReachesTheRecordsOfALambda()
    {
        await using var database = await TestDatabase.CreateAsync();

        if (!await database.ChecksPasswordsAsync())
        {
            Assert.Inconclusive("The server lets any password in from here (trust in pg_hba.conf), so nothing could lock a server out: give the address scram-sha-256.");
        }

        await using var first = await LambdaFixture.CreateCommunityAsync(database: database.Integration);

        var lambda = await first.CreateLambdaAsync("shared");

        await NeutralNotes.SaveAsync(first, lambda.PrivateKey);

        await NeutralNotes.ServedAsync(first, "/lambda/shared/add?text=milk");

        var id = (await first.Lambdas.GetIdAsync(lambda.PrivateKey))!.Value;

        // a second server of the installation, started beside the first
        await using var second = await LambdaFixture.CreateCommunityAsync(database: database.Integration);

        await AssertNotesReadAsync(second, lambda.PrivateKey, "the second server reaches the records the first wrote");

        // the owner looking into the records logs in anew, rather than taking
        // a connection a pool kept from before
        await AssertNotesReadAsync(first, lambda.PrivateKey, "and the first is not locked out by it");

        Assert.AreEqual(0, await PasswordsSetAsync(first, id), "neither server had to change the role's password");
        Assert.AreEqual(0, await PasswordsSetAsync(second, id), "neither server had to change the role's password");

        await ARoleGivenAnotherPasswordIsGivenItsOwnAsync(first, second, database, lambda.PrivateKey, id);

        await ServersMeetingALambdaAtOnceMakeItsRoleOnceAsync(database);
    }

    /// <summary>
    /// A role that has another password - one a release before made anew as
    /// it started - is given the installation's as it is first refused, once,
    /// by whichever server it was refused to.
    /// </summary>
    private static async Task ARoleGivenAnotherPasswordIsGivenItsOwnAsync(LambdaFixture first, LambdaFixture second, TestDatabase database, string key, long id)
    {
        await database.QueryAsync($"ALTER ROLE \"{database.RolePrefix}_{id}\" PASSWORD 'made-anew-as-a-server-started'");

        await AssertNotesReadAsync(first, key, "refused once, the role is given its password again");

        Assert.AreEqual(1, await PasswordsSetAsync(first, id), "by the server it was refused to");

        await AssertNotesReadAsync(second, key, "the password the other server makes too");

        Assert.AreEqual(0, await PasswordsSetAsync(second, id), "which finds nothing to change");

        // a lambda's first request after the upgrade, which comes through the
        // pool of a server that just started
        await database.QueryAsync($"ALTER ROLE \"{database.RolePrefix}_{id}\" PASSWORD 'made-anew-as-a-server-started'");

        await using var started = await ServerAsync(database);

        await using var connection = await started.ConnectAsync(new DataScope(id), long.MaxValue);

        await using var count = connection.CreateCommand();

        count.CommandText = "SELECT COUNT(*) FROM notes";

        Assert.AreEqual(1L, await count.ExecuteScalarAsync(), "the lambda's own connections are given the password as well");
    }

    /// <summary>
    /// Servers that meet a lambda whose role is missing at the same moment -
    /// roles belong to the server, so a database restored onto another has
    /// none - make it once between them, and every one connects.
    /// </summary>
    private static async Task ServersMeetingALambdaAtOnceMakeItsRoleOnceAsync(TestDatabase database)
    {
        await using var one = await ServerAsync(database);
        await using var other = await ServerAsync(database);

        long[] lambdas = [.. Enumerable.Range(1, 8).Select(i => 1_000_000L + i)];

        await Task.WhenAll(lambdas.SelectMany(lambda => new[] { one, other }.Select(async server =>
        {
            await using var connection = await server.ConnectAsync(new DataScope(lambda), long.MaxValue);
        })));

        Assert.AreEqual(8L, await database.QueryAsync($"SELECT COUNT(*) FROM pg_roles WHERE rolname LIKE '{database.RolePrefix}\\_100000_'"), "a role each");
    }

    [TestMethod]
    public async Task ADraftWorksOnACopyOfTheRecords()
    {
        await using var database = await TestDatabase.CreateAsync();

        await using var fixture = await LambdaFixture.CreateCommunityAsync(database: database.Integration);

        var lambda = await fixture.CreateLambdaAsync("drafted");

        await NeutralNotes.SaveAsync(fixture, lambda.PrivateKey);

        await NeutralNotes.ServedAsync(fixture, "/lambda/drafted/add?text=milk");

        using var created = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/features", new CreateFeatureRequest("More notes"));

        Assert.AreEqual(HttpStatusCode.Created, created.StatusCode, await created.Content.ReadAsStringAsync());

        var feature = await created.GetContentAsync<FeatureResponse>();

        using (var started = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/features/{feature.Key}/preview/start"))
        {
            Assert.AreEqual(HttpStatusCode.OK, started.StatusCode, await started.Content.ReadAsStringAsync());
        }

        await NeutralNotes.ServedAsync(fixture, $"/features/{feature.Key}/add?text=tried");

        Assert.AreEqual("milk,tried", await NeutralNotes.ServedAsync(fixture, $"/features/{feature.Key}/notes"));
        Assert.AreEqual("milk", await NeutralNotes.ServedAsync(fixture, "/lambda/drafted/notes"), "the lambda's own records are as they were");

        using (var deleted = await fixture.SendAsync(HttpMethod.Delete, $"/api/v1/lambdas/{lambda.PrivateKey}/features/{feature.Key}"))
        {
            Assert.IsTrue(deleted.IsSuccessStatusCode, await deleted.Content.ReadAsStringAsync());
        }

        var id = await fixture.Lambdas.GetIdAsync(lambda.PrivateKey);

        Assert.AreEqual(0L, await database.QueryAsync($"SELECT COUNT(*) FROM pg_namespace WHERE nspname LIKE 'lambda\\_{id}\\_feature\\_%'"), "the copy goes with its draft");
    }

    /// <summary>
    /// What PostgreSQL has and a lambda may use beyond plain SQL - a serial,
    /// an identity, a key between tables, a view - comes along into a draft's
    /// copy, its sequences where they were.
    /// </summary>
    [TestMethod]
    public async Task ADraftsCopyKeepsSequencesKeysAndViews()
    {
        await using var database = await TestDatabase.CreateAsync();

        await using var fixture = await LambdaFixture.CreateCommunityAsync(database: database.Integration);

        var lambda = await fixture.CreateLambdaAsync("shapes");

        using (var on = await fixture.SendAsync(HttpMethod.Put, $"/api/v1/lambdas/{lambda.PrivateKey}/data/database"))
        {
            Assert.AreEqual(HttpStatusCode.OK, on.StatusCode);
        }

        const string code = """
            using (var connection = Database.GetConnection())
            {
                new Evolve(connection) { Locations = [Resources.Root + "migrations"], IsEraseDisabled = true }.Migrate();
            }

            string Run(string sql)
            {
                using var connection = Database.GetConnection();
                using var command = connection.CreateCommand();

                command.CommandText = sql;

                return Convert.ToString(command.ExecuteScalar());
            }

            return Inline.Create()
                         .Get("add", () => Run("INSERT INTO groups (label) VALUES ('g') RETURNING id"))
                         .Get("item", (int group) => Run($"INSERT INTO items (grp) VALUES ({group}) RETURNING id"))
                         .Get("labels", () => Run("SELECT COUNT(*) FROM labels"));
            """;

        const string migration = """
            CREATE TABLE groups (id SERIAL PRIMARY KEY, label TEXT NOT NULL);
            CREATE TABLE items (id INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, grp INTEGER NOT NULL REFERENCES groups (id) ON DELETE CASCADE);
            CREATE VIEW labels AS SELECT label FROM groups;
            """;

        using (var saved = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/versions?deploy=true", new VersionRequest(
               [
                   new LambdaFile(LambdaSource.EntryName, code),
                   new LambdaFile("resources/migrations/V1__Shapes.sql", migration)
               ])))
        {
            var version = await saved.GetContentAsync<SavedVersionResponse>();

            Assert.IsTrue(version.Deployment!.Success, string.Join(" | ", version.Deployment.Diagnostics.Select(d => d.Message)));
        }

        Assert.AreEqual("1", await NeutralNotes.ServedAsync(fixture, "/lambda/shapes/add"));
        Assert.AreEqual("1", await NeutralNotes.ServedAsync(fixture, "/lambda/shapes/item?group=1"));

        using var created = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/features", new CreateFeatureRequest("Shapes"));

        var feature = await created.GetContentAsync<FeatureResponse>();

        using (var started = await fixture.SendAsync(HttpMethod.Post, $"/api/v1/lambdas/{lambda.PrivateKey}/features/{feature.Key}/preview/start"))
        {
            Assert.AreEqual(HttpStatusCode.OK, started.StatusCode, await started.Content.ReadAsStringAsync());
        }

        Assert.AreEqual("2", await NeutralNotes.ServedAsync(fixture, $"/features/{feature.Key}/add"), "the serial goes on where it was");
        Assert.AreEqual("2", await NeutralNotes.ServedAsync(fixture, $"/features/{feature.Key}/item?group=2"), "and the identity");
        Assert.AreEqual("2", await NeutralNotes.ServedAsync(fixture, $"/features/{feature.Key}/labels"), "the view reads the copy");

        using var orphan = await fixture.GetAsync($"/features/{feature.Key}/item?group=99");

        Assert.AreEqual(HttpStatusCode.InternalServerError, orphan.StatusCode, "the key between the tables came along");

        Assert.AreEqual("1", await NeutralNotes.ServedAsync(fixture, "/lambda/shapes/labels"));
    }

    [TestMethod]
    public async Task SwitchingTheDatabaseOffOrDeletingTheLambdaDropsItsSchemaAndRole()
    {
        await using var database = await TestDatabase.CreateAsync();

        await using var fixture = await LambdaFixture.CreateCommunityAsync(database: database.Integration);

        var lambda = await fixture.CreateLambdaAsync("dropped");

        await NeutralNotes.SaveAsync(fixture, lambda.PrivateKey);

        var id = await fixture.Lambdas.GetIdAsync(lambda.PrivateKey);

        Assert.AreEqual(1L, await database.QueryAsync($"SELECT COUNT(*) FROM pg_namespace WHERE nspname = 'lambda_{id}'"));

        using (var off = await fixture.SendAsync(HttpMethod.Delete, $"/api/v1/lambdas/{lambda.PrivateKey}/data/database"))
        {
            Assert.AreEqual(HttpStatusCode.OK, off.StatusCode, await off.Content.ReadAsStringAsync());
        }

        Assert.AreEqual(0L, await database.QueryAsync($"SELECT COUNT(*) FROM pg_namespace WHERE nspname = 'lambda_{id}'"));

        await NeutralNotes.SaveAsync(fixture, lambda.PrivateKey);

        using (var deleted = await fixture.SendAsync(HttpMethod.Delete, $"/api/v1/lambdas/{lambda.PrivateKey}"))
        {
            Assert.IsTrue(deleted.IsSuccessStatusCode, await deleted.Content.ReadAsStringAsync());
        }

        Assert.AreEqual(0L, await database.QueryAsync($"SELECT COUNT(*) FROM pg_namespace WHERE nspname = 'lambda_{id}'"));
        Assert.AreEqual(0L, await database.QueryAsync($"SELECT COUNT(*) FROM pg_roles WHERE rolname = '{database.RolePrefix}_{id}'"));
    }

    /// <summary>
    /// The demos teach what an agent writes everywhere, so they run here as
    /// they are, and so does a copy of one.
    /// </summary>
    [TestMethod]
    public async Task EveryDemoRunsOnPostgreSql()
    {
        await using var database = await TestDatabase.CreateAsync();

        await using var fixture = await LambdaFixture.CreateCommunityAsync(database: database.Integration);

        await fixture.SeedDemosAsync();

        foreach (var demo in DemoCatalog.All)
        {
            var lambda = await fixture.Catalog.GetAsync(demo.Key);

            Assert.IsNotNull(lambda?.ActiveVersion, $"{demo.Id} went online");

            using var home = await fixture.GetAsync($"/lambda/{demo.Key}/");

            Assert.AreEqual(HttpStatusCode.OK, home.StatusCode, demo.Id);
        }

        using var listed = await fixture.GetAsync("/lambda/demo-crud/tasks/");

        Assert.AreEqual(HttpStatusCode.OK, listed.StatusCode, await listed.Content.ReadAsStringAsync());

        var copy = await fixture.CreateLambdaAsync("tasks", "demo-crud");

        await fixture.DeployAsync(copy.PrivateKey);

        using var tasks = await fixture.GetAsync("/lambda/tasks/tasks/?search=MILK");

        Assert.AreEqual(HttpStatusCode.OK, tasks.StatusCode, await tasks.Content.ReadAsStringAsync());
    }

    /// <summary>
    /// Keeping a database in shape is vacuuming and analyzing its tables
    /// there: the platform's as the user the installation connects as, a
    /// lambda's as the role that owns them - which may, whoever else may not.
    /// </summary>
    [TestMethod]
    public async Task TheDatabasesAreVacuumedAndAnalyzed()
    {
        await using var database = await TestDatabase.CreateAsync();

        await using var fixture = await LambdaFixture.CreateCommunityAsync(LambdaFixture.WithPanel, database.Integration);

        var lambda = await fixture.CreateLambdaAsync("tended");

        await NeutralNotes.SaveAsync(fixture, lambda.PrivateKey);

        await NeutralNotes.ServedAsync(fixture, "/lambda/tended/add?text=first");

        await fixture.Catalog.RunMaintenanceAsync(DateTime.UtcNow);

        var optimization = fixture.Platform.Services.GetRequiredService<IOptimizationService>();

        // in the hours used while the quiet hours are not known yet
        var quiet = TimeZoneInfo.ConvertTimeToUtc(DateTime.Now.Date.AddDays(1).AddHours(4), TimeZoneInfo.Local);

        await optimization.RunAsync(quiet);

        var platform = (await optimization.OverviewAsync(quiet)).Platform;

        Assert.IsNotNull(platform);
        Assert.IsNull(platform.Failure, platform.Failure);
        Assert.IsTrue(platform.Steps.Any(s => s.StartsWith("records: VACUUM (ANALYZE, SKIP_LOCKED) of ")), string.Join(" | ", platform.Steps));
        Assert.IsTrue(platform.Steps.Any(s => s.StartsWith("analytics: VACUUM (ANALYZE, SKIP_LOCKED) of ")), string.Join(" | ", platform.Steps));

        var id = (await fixture.Lambdas.GetIdAsync(lambda.PrivateKey))!.Value;

        var own = await optimization.OfLambdaAsync(id);

        Assert.IsNotNull(own);
        Assert.IsNull(own.Failure, own.Failure);
        Assert.IsEmpty(own.Skipped, "no table it was not allowed to vacuum: " + string.Join(" | ", own.Skipped));
        Assert.IsTrue(own.Steps.Any(s => s.StartsWith("VACUUM (ANALYZE, SKIP_LOCKED) of ")), string.Join(" | ", own.Steps));
        Assert.IsGreaterThan(0L, own.After, "measured as its schema");

        Assert.AreEqual("1", await NeutralNotes.ServedAsync(fixture, "/lambda/tended/count"), "and it holds what it held");
    }

    /// <summary>
    /// The owner looks into the records of the notes, over a connection
    /// opened for it - a login, unlike a request the lambda serves from its pool.
    /// </summary>
    private static async Task AssertNotesReadAsync(LambdaFixture fixture, string key, string message)
    {
        using var read = await fixture.GetAsync($"/api/v1/lambdas/{key}/database");

        Assert.AreEqual(HttpStatusCode.OK, read.StatusCode, $"{message}: {await read.Content.ReadAsStringAsync()}");

        var described = await read.GetContentAsync<DatabaseResponse>();

        Assert.IsTrue(described.Tables.Any(t => t is { Name: "notes", Rows: 1 }), message);
    }

    /// <summary>
    /// How often a server gave the role of a lambda its password again, as
    /// its log says.
    /// </summary>
    private static async Task<int> PasswordsSetAsync(LambdaFixture fixture, long id)
        => (await fixture.LogAsync(LogLevel.Information)).Count(l => l.Text.StartsWith($"Set the password of the role of lambda #{id},", StringComparison.Ordinal));

    /// <summary>
    /// The database of another server of the installation, as it starts.
    /// </summary>
    private static async Task<IDatabaseProvider> ServerAsync(TestDatabase database)
    {
        var provider = database.Integration.Build(new IntegrationContext(Path.GetTempPath(), NullLoggerFactory.Instance));

        await provider.PrepareAsync();

        return provider;
    }

}
