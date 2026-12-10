using GenHTTP.Lambda.Integrations.PostgreSql;

namespace GenHTTP.Lambda.Tests.Integrations;

/// <summary>
/// What a host may configure of PostgreSQL in code, checked without a server.
/// </summary>
[TestClass]
public sealed class PostgreSqlBuilderTests
{

    [TestMethod]
    public void ARolePrefixMustBeANameOnItsOwn()
    {
        Assert.ThrowsExactly<ArgumentException>(() => PostgreSqlDatabase.Create("Host=db;Database=lambda").RolePrefix("Robert'); DROP ROLE x; --"));
    }

}
