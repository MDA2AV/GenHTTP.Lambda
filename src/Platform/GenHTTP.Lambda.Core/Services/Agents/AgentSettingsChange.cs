using GenHTTP.Lambda.Integrations.Agents;

namespace GenHTTP.Lambda.Services.Agents;

/// <summary>
/// What a caller changes of the agent's settings: what is left out stays as
/// it is.
/// </summary>
/// <param name="Access">Who may choose a value, as <c>open</c>, <c>password</c> or <c>off</c>, by option and value name</param>
/// <param name="Defaults">What each option takes where nobody chose, by option name</param>
/// <param name="Limits">What a run may take, replacing what was set: nothing of either for the agent's default, zero for no limit</param>
/// <param name="GuardedLimits">The same, for a run behind the password</param>
public sealed record AgentSettingsChange(bool? Builds = null, bool? Changes = null,
                                         IReadOnlyDictionary<string, IReadOnlyDictionary<string, string>>? Access = null,
                                         IReadOnlyDictionary<string, string>? Defaults = null,
                                         LimitSetting? Limits = null, LimitSetting? GuardedLimits = null)
{

    /// <summary>Whether it changes anything of the given option.</summary>
    public bool Touches(string option) => (Access?.ContainsKey(option) ?? false) || (Defaults?.ContainsKey(option) ?? false);

    /// <summary>
    /// Normalizes the legacy <c>models</c>/<c>model</c>/<c>efforts</c>/<c>effort</c>
    /// fields together with per-option overrides into an <see cref="AgentSettingsChange"/>.
    /// </summary>
    /// <remarks>
    /// Shared by the REST API and the operator's MCP endpoint so both apply the
    /// same rules: a model or effort not named in the legacy lists is offered
    /// to nobody, and per-option entries merge on top of them.
    /// </remarks>
    public static AgentSettingsChange From(AgentCapabilities? capabilities, bool? builds = null, bool? changes = null,
                                           IEnumerable<(string Name, IEnumerable<(string Value, string Access)>? Values, string? Default)>? options = null,
                                           IEnumerable<(string Value, string Access)>? models = null, string? model = null,
                                           IEnumerable<string>? efforts = null, string? effort = null,
                                           LimitSetting? limits = null, LimitSetting? guardedLimits = null)
    {
        var access = new Dictionary<string, IReadOnlyDictionary<string, string>>(StringComparer.Ordinal);
        var defaults = new Dictionary<string, string>(StringComparer.Ordinal);

        void Everything(string option, IEnumerable<(string Value, string Access)> named)
        {
            var given = named.ToDictionary(n => n.Value.Trim().ToLowerInvariant(), n => n.Access, StringComparer.Ordinal);

            // as it meant before: what is not named is offered to nobody
            foreach (var value in capabilities?.Option(option)?.Values ?? [])
            {
                given.TryAdd(value.Name, "off");
            }

            access[option] = given;
        }

        if (models != null)
        {
            Everything("model", models);
        }

        if (efforts != null)
        {
            Everything("effort", efforts.Select(e => (e, "open")));
        }

        if (model != null)
        {
            defaults["model"] = model.Trim().ToLowerInvariant();
        }

        if (effort != null)
        {
            defaults["effort"] = effort.Trim().ToLowerInvariant();
        }

        foreach (var option in options ?? [])
        {
            var name = option.Name.Trim().ToLowerInvariant();

            if (option.Values != null)
            {
                var merged = access.TryGetValue(name, out var already)
                    ? new Dictionary<string, string>(already, StringComparer.Ordinal)
                    : new Dictionary<string, string>(StringComparer.Ordinal);

                foreach (var value in option.Values)
                {
                    merged[value.Value.Trim().ToLowerInvariant()] = value.Access;
                }

                access[name] = merged;
            }

            if (option.Default != null)
            {
                defaults[name] = option.Default.Trim().ToLowerInvariant();
            }
        }

        return new AgentSettingsChange(builds, changes, access.Count > 0 ? access : null, defaults.Count > 0 ? defaults : null, limits, guardedLimits);
    }

}
