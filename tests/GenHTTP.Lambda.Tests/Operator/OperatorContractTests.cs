using System.Net;

using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Integrations.Agents;
using GenHTTP.Lambda.Services.Agents;
using GenHTTP.Lambda.Services.Blocking;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Services.Meta.Model;
using GenHTTP.Lambda.Services.Source;

namespace GenHTTP.Lambda.Tests.Operator;

/// <summary>
/// Unit tests for shared operator wire mappers, query parsing, caller range
/// calculation and agent settings normalization lifted into Core.
/// </summary>
[TestClass]
public sealed class OperatorContractTests
{

    [TestMethod]
    public void AgentWebScopeNamesMapsEveryScopeExplicitly()
    {
        Assert.AreEqual("none", AgentWebScopeNames.Name(AgentWebScope.None));
        Assert.AreEqual("named", AgentWebScopeNames.Name(AgentWebScope.NamedSites));
        Assert.AreEqual("any", AgentWebScopeNames.Name(AgentWebScope.Any));
    }

    [TestMethod]
    public void LicenseKindNamesMapsEveryKindExplicitly()
    {
        Assert.AreEqual("Permissive", LicenseKindNames.Name(LicenseKind.Permissive));
        Assert.AreEqual("Copyleft", LicenseKindNames.Name(LicenseKind.Copyleft));
        Assert.AreEqual("PublicDomain", LicenseKindNames.Name(LicenseKind.PublicDomain));
    }

    [TestMethod]
    public void LambdaQueryParserParsesCommaAndListFeaturesAndRefusesUnknownValues()
    {
        var fromCsv = LambdaQueryParser.Parse("shop", "Premium", "ONLINE", "Database, secrets", "Simple", 7, "Changed", true);

        Assert.AreEqual("shop", fromCsv.Search);
        Assert.AreEqual(LambdaTier.Production, fromCsv.Tier);
        Assert.AreEqual(LambdaState.Online, fromCsv.State);
        CollectionAssert.AreEqual(new[] { LambdaFeature.Database, LambdaFeature.Secrets }, fromCsv.Uses!.ToArray());
        Assert.AreEqual(EditorView.Simple, fromCsv.View);
        Assert.AreEqual(TimeSpan.FromDays(7), fromCsv.CreatedWithin);
        Assert.AreEqual(LambdaOrder.Changed, fromCsv.Order);
        Assert.IsTrue(fromCsv.Demos);

        var fromList = LambdaQueryParser.Parse("  ", null, null, ["domain", "drafts"], null, 0, null, false);

        Assert.IsNull(fromList.Search);
        Assert.IsNull(fromList.Tier);
        Assert.IsNull(fromList.State);
        CollectionAssert.AreEqual(new[] { LambdaFeature.Domain, LambdaFeature.Drafts }, fromList.Uses!.ToArray());
        Assert.IsNull(fromList.View);
        Assert.IsNull(fromList.CreatedWithin);
        Assert.AreEqual(LambdaOrder.Newest, fromList.Order);
        Assert.IsFalse(fromList.Demos);

        Assert.ThrowsExactly<LambdaException>(() => LambdaQueryParser.Parse(null, null, "sleeping", (string?)null, null, null, null, false));
        Assert.ThrowsExactly<LambdaException>(() => LambdaQueryParser.Parse(null, null, null, "database,magic", null, null, null, false));
        Assert.ThrowsExactly<LambdaException>(() => LambdaQueryParser.Parse(null, null, null, (string?)null, "compact", null, null, false));
        Assert.ThrowsExactly<LambdaException>(() => LambdaQueryParser.Parse(null, null, null, (string?)null, null, null, "price", false));
    }

    [TestMethod]
    public void AgentSettingsChangeFromNormalizesLegacyFieldsAndMergesOptions()
    {
        var capabilities = new AgentCapabilities(
            new AgentDisclosure("Test", "Vendor", []),
            [
                new AgentOption("model", "Model", [new AgentOptionValue("opus", "Opus"), new AgentOptionValue("sonnet", "Sonnet"), new AgentOptionValue("haiku", "Haiku")], "opus"),
                new AgentOption("effort", "Effort", [new AgentOptionValue("low", "Low"), new AgentOptionValue("high", "High")], "high")
            ],
            null,
            false,
            AgentWebAccess.None,
            false,
            false,
            new AgentLimitSupport(true, true, new AgentLimits(null, null)));

        var change = AgentSettingsChange.From(
            capabilities,
            builds: false,
            changes: true,
            options: [("MODEL", [("haiku", "password")], "sonnet")],
            models: [(" OPUS ", "open")],
            model: "opus",
            efforts: ["HIGH"],
            effort: " HIGH ",
            limits: new LimitSetting(60, 10),
            guardedLimits: new LimitSetting(0, 0));

        Assert.IsFalse(change.Builds);
        Assert.IsTrue(change.Changes);

        Assert.AreEqual("open", change.Access!["model"]["opus"]);
        Assert.AreEqual("off", change.Access["model"]["sonnet"], "unmentioned legacy model defaults to off");
        Assert.AreEqual("password", change.Access["model"]["haiku"], "explicit option overrides legacy off");

        Assert.AreEqual("open", change.Access["effort"]["high"]);
        Assert.AreEqual("off", change.Access["effort"]["low"], "unmentioned legacy effort defaults to off");

        Assert.AreEqual("sonnet", change.Defaults!["model"], "explicit option default wins over legacy model");
        Assert.AreEqual("high", change.Defaults["effort"]);

        Assert.AreEqual(new LimitSetting(60, 10), change.Limits);
        Assert.AreEqual(new LimitSetting(0, 0), change.GuardedLimits);
    }

    [TestMethod]
    public void NetworkAddressCallerRangeMasksOwnNetworksAndUsesIpv6Prefix()
    {
        IPNetwork[] own = [IPNetwork.Parse("10.0.0.0/8"), IPNetwork.Parse("127.0.0.0/8")];

        Assert.IsNull(NetworkAddress.CallerRange((IPAddress?)null, own));
        Assert.IsNull(NetworkAddress.CallerRange(IPAddress.Parse("10.1.2.3"), own));
        Assert.IsNull(NetworkAddress.CallerRange(IPAddress.Loopback, own));
        Assert.AreEqual("203.0.113.7", NetworkAddress.CallerRange(IPAddress.Parse("203.0.113.7"), own));
        Assert.AreEqual("2001:db8:abcd:12::/64", NetworkAddress.CallerRange(IPAddress.Parse("2001:db8:abcd:12::42"), own));
    }

}
