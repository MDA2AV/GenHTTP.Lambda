namespace GenHTTP.Lambda.Services.Settings;

/// <summary>
/// The four allowances of a tier that became two - the characters of code and
/// the bytes of assets, the room of the workspace and of the database - as a
/// panel may still have them saved.
/// </summary>
/// <remarks>
/// Read only where an operator saved them before there were two, which the
/// two are then made of until they are saved again, and removed when they are
/// (see <see cref="LimitsService"/>). Not options of a host: nothing sets them
/// any more.
/// </remarks>
public static class RetiredAllowances
{

    /// <summary>
    /// The names they were saved under, after the tier.
    /// </summary>
    internal static readonly string[] Names = ["code-characters", "asset-bytes", "workspace-bytes", "database-bytes"];

    /// <summary>
    /// What they were by default, in the sandbox and in production (then the
    /// free and the premium tier) - what a value set for only one of a pair is
    /// added to.
    /// </summary>
    public static IReadOnlyDictionary<string, (long Sandbox, long Production)> Defaults { get; } = new Dictionary<string, (long, long)>
    {
        ["code-characters"] = (1024 * 1024, 10 * 1024 * 1024),
        ["asset-bytes"] = (32L * 1024 * 1024, 128L * 1024 * 1024),
        ["workspace-bytes"] = (256L * 1024 * 1024, 2048L * 1024 * 1024),
        ["database-bytes"] = (256L * 1024 * 1024, 2048L * 1024 * 1024)
    };

}
