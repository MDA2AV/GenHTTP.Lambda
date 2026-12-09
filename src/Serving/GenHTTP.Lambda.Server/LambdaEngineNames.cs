namespace GenHTTP.Lambda.Server;

/// <summary>
/// What <c>LAMBDA_ENGINE</c> calls each engine, spelled out here so the
/// names an installation is configured with never follow a rename in code.
/// </summary>
public static class LambdaEngineNames
{

    public static string Name(LambdaEngine engine) => engine switch
    {
        LambdaEngine.Ioxide => "ioxide",
        LambdaEngine.Kestrel => "kestrel",
        LambdaEngine.Internal => "internal",
        _ => throw new ArgumentOutOfRangeException(nameof(engine), engine, "There is no such engine.")
    };

    /// <summary>
    /// The engine of a name, in any case.
    /// </summary>
    public static bool TryRead(string? name, out LambdaEngine engine)
    {
        foreach (var known in Enum.GetValues<LambdaEngine>())
        {
            if (string.Equals(name?.Trim(), Name(known), StringComparison.OrdinalIgnoreCase))
            {
                engine = known;
                return true;
            }
        }

        engine = default;
        return false;
    }

}
