using System.Globalization;

using GenHTTP.Api.Infrastructure;

using GenHTTP.Lambda.Configuration;

namespace GenHTTP.Lambda.Server;

/// <summary>
/// Reads the variables of the environment, and notes every one set to
/// something it cannot read.
/// </summary>
/// <remarks>
/// A value nobody can read - a word where a number belongs, an engine nobody
/// knows - is read as if it were not set, which is what an installation
/// started with before anything was said about it, and is noted so the
/// installation says so as it starts (<see cref="LambdaSettings.Report"/>):
/// a typo is found rather than quietly ignored, and an installation that
/// started before still starts. A port is the exception: a number beyond
/// what a port can be is refused, since it was read as another port before.
///
/// Empty is not set. Numbers are read the same wherever the server runs,
/// never in the language of the machine.
/// </remarks>
internal sealed class EnvironmentReader
{
    private readonly List<LambdaSettings.IgnoredValue> _ignored = [];

    /// <summary>
    /// The variables set to something that could not be read, in the order
    /// they were read.
    /// </summary>
    internal IReadOnlyList<LambdaSettings.IgnoredValue> Ignored => _ignored;

    internal string? Optional(string key)
    {
        var value = Environment.GetEnvironmentVariable(key);

        return string.IsNullOrWhiteSpace(value) ? null : value.Trim();
    }

    internal string String(string key, string fallback) => Optional(key) ?? fallback;

    internal int Int(string key, int fallback) => OptionalInt(key) ?? fallback;

    /// <summary>
    /// A whole number where one is set, and nothing where none is or it
    /// cannot be read.
    /// </summary>
    internal int? OptionalInt(string key)
        => Read(key, "a whole number", (string value, out int read) => int.TryParse(value, NumberStyles.Integer, CultureInfo.InvariantCulture, out read));

    internal long Long(string key, long fallback)
        => Read(key, "a whole number", (string value, out long read) => long.TryParse(value, NumberStyles.Integer, CultureInfo.InvariantCulture, out read)) ?? fallback;

    internal bool Bool(string key, bool fallback)
        => Read<bool>(key, "true or false", bool.TryParse) ?? fallback;

    /// <summary>
    /// A number of hours, which may have a fraction: <c>0.25</c>.
    /// </summary>
    internal TimeSpan Hours(string key, TimeSpan fallback)
        => Read(key, "a number of hours, such as 0.25", (string value, out double read) => double.TryParse(value, NumberStyles.Float, CultureInfo.InvariantCulture, out read))
               is { } hours ? TimeSpan.FromHours(hours) : fallback;

    /// <summary>
    /// A port, from 0 to 65535.
    /// </summary>
    /// <exception cref="InvalidOperationException">A number that is no port</exception>
    internal ushort Port(string key, ushort fallback)
    {
        if (OptionalInt(key) is not { } port)
        {
            return fallback;
        }

        if (port is < ushort.MinValue or > ushort.MaxValue)
        {
            throw new InvalidOperationException($"{key}: '{Optional(key)}' is not a port, which is a number from 0 to 65535.");
        }

        return (ushort)port;
    }

    internal LambdaEngine Engine(string key, LambdaEngine fallback)
        => Read<LambdaEngine>(key, $"one of {string.Join(", ", Enum.GetValues<LambdaEngine>().Select(LambdaEngineNames.Name))}", LambdaEngineNames.TryRead) ?? fallback;

    internal LambdaAddressing? Addressing(string key)
        => Read<LambdaAddressing>(key, $"one of {string.Join(", ", Enum.GetValues<LambdaAddressing>().Select(LambdaAddressingNames.Name))}", LambdaAddressingNames.TryRead);

    internal HttpProtocols Protocols(string key, HttpProtocols fallback)
        => Read<HttpProtocols>(key, $"one of {string.Join(", ", HttpProtocolNames.Names)}", HttpProtocolNames.TryRead) ?? fallback;

    private delegate bool Parser<T>(string value, out T read);

    /// <summary>
    /// What a variable is set to, where it is set to something that can be
    /// read - and nothing otherwise, noting why where it is set at all.
    /// </summary>
    private T? Read<T>(string key, string expected, Parser<T> parse) where T : struct
    {
        if (Optional(key) is not { } value)
        {
            return null;
        }

        if (parse(value, out var read))
        {
            return read;
        }

        _ignored.Add(new LambdaSettings.IgnoredValue(key, value, expected));

        return null;
    }

}
