namespace GenHTTP.Lambda.Services.Source;

/// <summary>
/// What a license kind is called wherever it leaves the platform - the API
/// and the MCP endpoint.
/// </summary>
/// <remarks>
/// Spelled out rather than taken from the enum, so a rename in the code does
/// not rename what callers read.
/// </remarks>
public static class LicenseKindNames
{

    public static string Name(LicenseKind kind) => kind switch
    {
        LicenseKind.Permissive => "Permissive",
        LicenseKind.Copyleft => "Copyleft",
        LicenseKind.PublicDomain => "PublicDomain",
        _ => throw new ArgumentOutOfRangeException(nameof(kind), kind, "There is no such kind of license.")
    };

}
