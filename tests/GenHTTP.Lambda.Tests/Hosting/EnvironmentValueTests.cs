using GenHTTP.Api.Infrastructure;

using GenHTTP.Lambda.Configuration;
using GenHTTP.Lambda.Integrations;
using GenHTTP.Lambda.Integrations.Local;
using GenHTTP.Lambda.Integrations.Logging;
using GenHTTP.Lambda.Server;
using GenHTTP.Lambda.Services.Logging;

using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;

namespace GenHTTP.Lambda.Tests.Hosting;

/// <summary>
/// What becomes of a variable set to something the installation cannot read:
/// read as if it were not set, as it was before, and said as the installation
/// starts - or refused, where it would be read as another port.
/// </summary>
/// <remarks>
/// The environment belongs to the whole process, so these change it alone,
/// after the others, and put back what was there.
/// </remarks>
[TestClass]
[DoNotParallelize]
public sealed class EnvironmentValueTests
{
    private static readonly string[] Variables =
    [
        "LAMBDA_PORT", "LAMBDA_TLS_PORT", "LAMBDA_DEVELOPMENT", "LAMBDA_LOG_GEO", "LAMBDA_MAX_CONCURRENCY", "LAMBDA_SOURCE_CACHE_BYTES",
        "LAMBDA_MAINTENANCE_INTERVAL_HOURS", "LAMBDA_ADDRESSING", "LAMBDA_HTTP_PROTOCOLS"
    ];

    private readonly Dictionary<string, string?> _before = [];

    [TestInitialize]
    public void Remember()
    {
        foreach (var variable in Variables)
        {
            _before[variable] = Environment.GetEnvironmentVariable(variable);
            Environment.SetEnvironmentVariable(variable, null);
        }
    }

    [TestCleanup]
    public void Restore()
    {
        foreach (var (variable, value) in _before)
        {
            Environment.SetEnvironmentVariable(variable, value);
        }
    }

    [TestMethod]
    public async Task AValueNobodyCanReadIsReadAsIfUnsetAndSaidAsTheInstallationStarts()
    {
        var unset = LambdaSettings.FromEnvironment(LambdaAddressing.Paths);

        Assert.IsFalse(unset.Ignored.Any(i => Variables.Contains(i.Variable)), "nothing set, nothing to say");

        var rows = new (string Variable, string Value, Func<LambdaSettings, object> Read)[]
        {
            ("LAMBDA_PORT", "http", s => s.Platform.Port),
            ("LAMBDA_DEVELOPMENT", "1", s => s.Platform.Development),
            ("LAMBDA_LOG_GEO", "yes", s => s.Platform.Geo),
            ("LAMBDA_MAX_CONCURRENCY", "lots", s => s.Platform.MaxConcurrency),
            ("LAMBDA_SOURCE_CACHE_BYTES", "2GB", s => s.Platform.SourceCacheBytes),
            ("LAMBDA_MAINTENANCE_INTERVAL_HOURS", "0,5", s => s.Platform.MaintenanceInterval),
            ("LAMBDA_ADDRESSING", "domains", s => s.Platform.Addressing),
            ("LAMBDA_HTTP_PROTOCOLS", "h2", s => s.Server.Protocols)
        };

        foreach (var (variable, value, _) in rows)
        {
            Environment.SetEnvironmentVariable(variable, value);
        }

        var log = new LogService(LocalLog.Create().Console(false).Build(new IntegrationContext(Path.GetTempPath(), NullLoggerFactory.Instance)));

        LambdaSettings misread;

        using (var loggers = PlatformLogging.CreateLoggers(new LambdaOptions(), log))
        {
            misread = LambdaSettings.FromEnvironment(LambdaAddressing.Paths);

            misread.Report(loggers.CreateLogger("Test"));
        }

        var said = (await log.ReadAsync(new LogQuery(0, LogLevel.Warning, 100))).Lines.Select(l => l.Text).ToList();

        foreach (var (variable, value, read) in rows)
        {
            Assert.AreEqual(read(unset), read(misread), $"{variable}={value} is read as if it were not set");

            Assert.IsTrue(misread.Ignored.Any(i => i.Variable == variable && i.Value == value), $"{variable}={value} is noted");

            Assert.IsTrue(said.Any(l => l.StartsWith($"Ignored {variable}: '{value}' is not ", StringComparison.Ordinal)),
                          $"{variable}={value} is said as the installation starts:\n{string.Join("\n", said)}");
        }

        Assert.IsTrue(said.Any(l => l.Contains("'h2' is not one of Http1, Http2, Http3, Http1AndHttp2", StringComparison.Ordinal)), "saying what it would have to be");

        // what can be read is read, in any case, and the same wherever the server runs
        Environment.SetEnvironmentVariable("LAMBDA_PORT", " 8081 ");
        Environment.SetEnvironmentVariable("LAMBDA_DEVELOPMENT", "True");
        Environment.SetEnvironmentVariable("LAMBDA_LOG_GEO", "false");
        Environment.SetEnvironmentVariable("LAMBDA_MAX_CONCURRENCY", "8");
        Environment.SetEnvironmentVariable("LAMBDA_SOURCE_CACHE_BYTES", "4294967296");
        Environment.SetEnvironmentVariable("LAMBDA_MAINTENANCE_INTERVAL_HOURS", "0.5");
        Environment.SetEnvironmentVariable("LAMBDA_ADDRESSING", "Subdomains");
        Environment.SetEnvironmentVariable("LAMBDA_HTTP_PROTOCOLS", "http1andhttp2");

        var understood = LambdaSettings.FromEnvironment(LambdaAddressing.Paths);

        Assert.IsFalse(understood.Ignored.Any(i => Variables.Contains(i.Variable)), string.Join(", ", understood.Ignored));

        Assert.AreEqual(8081, understood.Platform.Port);
        Assert.IsTrue(understood.Platform.Development);
        Assert.IsFalse(understood.Platform.Geo);
        Assert.AreEqual(8, understood.Platform.MaxConcurrency);
        Assert.AreEqual(4294967296L, understood.Platform.SourceCacheBytes);
        Assert.AreEqual(TimeSpan.FromMinutes(30), understood.Platform.MaintenanceInterval);
        Assert.AreEqual(LambdaAddressing.Subdomains, understood.Platform.Addressing, "over what the host says");
        Assert.AreEqual(HttpProtocols.Http1AndHttp2, understood.Server.Protocols);
    }

    [TestMethod]
    public void APortThatWouldBeAnotherPortStopsTheInstallation()
    {
        foreach (var (variable, value) in new[] { ("LAMBDA_PORT", "70000"), ("LAMBDA_PORT", "-1"), ("LAMBDA_TLS_PORT", "65536") })
        {
            Environment.SetEnvironmentVariable(variable, value);

            // read as a number before, it was some other port
            var refused = Assert.ThrowsExactly<InvalidOperationException>(() => LambdaSettings.FromEnvironment(LambdaAddressing.Paths), $"{variable}={value}");

            Assert.Contains(variable, refused.Message, "naming the variable");
            Assert.Contains("65535", refused.Message, "and what a port may be");

            Environment.SetEnvironmentVariable(variable, null);
        }

        Environment.SetEnvironmentVariable("LAMBDA_PORT", "0");
        Environment.SetEnvironmentVariable("LAMBDA_TLS_PORT", "65535");

        var settings = LambdaSettings.FromEnvironment(LambdaAddressing.Paths);

        Assert.AreEqual(0, settings.Platform.Port, "the bounds are ports themselves");
        Assert.AreEqual(65535, settings.Server.SecurePort);
    }

}
