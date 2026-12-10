namespace GenHTTP.Lambda.Configuration;

/// <summary>
/// What <c>LAMBDA_ADDRESSING</c> calls each way of addressing the lambdas,
/// spelled out here so the names an installation is configured with never
/// follow a rename in code.
/// </summary>
public static class LambdaAddressingNames
{

    public static string Name(LambdaAddressing addressing) => addressing switch
    {
        LambdaAddressing.Subdomains => "subdomains",
        LambdaAddressing.Paths => "paths",
        _ => throw new ArgumentOutOfRangeException(nameof(addressing), addressing, "There is no such way of addressing the lambdas.")
    };

    /// <summary>
    /// The addressing of a name, in any case.
    /// </summary>
    public static bool TryRead(string? name, out LambdaAddressing addressing)
    {
        foreach (var known in Enum.GetValues<LambdaAddressing>())
        {
            if (string.Equals(name?.Trim(), Name(known), StringComparison.OrdinalIgnoreCase))
            {
                addressing = known;
                return true;
            }
        }

        addressing = default;
        return false;
    }

}
