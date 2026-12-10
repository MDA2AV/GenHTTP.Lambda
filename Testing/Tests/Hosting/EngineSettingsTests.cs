using GenHTTP.Lambda.Server;

namespace GenHTTP.Lambda.Tests.Hosting;

/// <summary>
/// Which engine an installation is served on, as its environment says: the
/// one that runs anywhere unless the operator names another.
/// </summary>
/// <remarks>
/// The environment belongs to the whole process, so these change it alone,
/// after the others, and put back what was there.
/// </remarks>
[TestClass]
[DoNotParallelize]
public sealed class EngineSettingsTests
{
    private string? _before;

    [TestInitialize]
    public void Remember()
    {
        _before = Environment.GetEnvironmentVariable("LAMBDA_ENGINE");
        Environment.SetEnvironmentVariable("LAMBDA_ENGINE", null);
    }

    [TestCleanup]
    public void Restore() => Environment.SetEnvironmentVariable("LAMBDA_ENGINE", _before);

    [TestMethod]
    public void WithoutBeingToldTheServerRunsOnTheInternalEngine()
    {
        Assert.AreEqual(LambdaEngine.Internal, LambdaSettings.FromEnvironment().Server.Engine);
    }

    [TestMethod]
    public void AnEngineNobodyKnowsFallsBackToTheInternalEngineAndIsSaid()
    {
        // a number was read as the engine of that place in the enum before:
        // a name is what the variable takes
        foreach (var unknown in new[] { "io-uring", "0" })
        {
            Environment.SetEnvironmentVariable("LAMBDA_ENGINE", unknown);

            var settings = LambdaSettings.FromEnvironment();

            Assert.AreEqual(LambdaEngine.Internal, settings.Server.Engine, unknown);

            var ignored = settings.Ignored.SingleOrDefault(i => i.Variable == "LAMBDA_ENGINE");

            Assert.IsNotNull(ignored, $"{unknown} is said as the installation starts");
            Assert.AreEqual(unknown, ignored.Value);
            Assert.AreEqual("one of ioxide, kestrel, internal", ignored.Expected, "naming the engines there are");
        }
    }

    [TestMethod]
    public void IoxideIsUsedWhereItIsNamed()
    {
        Environment.SetEnvironmentVariable("LAMBDA_ENGINE", "ioxide");

        Assert.AreEqual(LambdaEngine.Ioxide, LambdaSettings.FromEnvironment().Server.Engine);

        Environment.SetEnvironmentVariable("LAMBDA_ENGINE", "Kestrel");

        Assert.AreEqual(LambdaEngine.Kestrel, LambdaSettings.FromEnvironment().Server.Engine, "in any case");
    }

}
