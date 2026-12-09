namespace GenHTTP.Lambda.Services.Deployment.Compilation;

/// <summary>
/// The class a lambda reads its secrets through, generated into it as
/// <c>Secret</c>.
/// </summary>
internal static class SecretScaffold
{

    /// <summary>
    /// The secrets of the lambda, as its code reads them:
    /// <c>await Secret.ReadAsync("STRIPE_KEY")</c>, or <c>Secret.Read("STRIPE_KEY")</c>
    /// as code written before does.
    /// </summary>
    /// <remarks>
    /// The values are not compiled in. The class holds functions the
    /// platform hands it once the lambda is loaded, which read the current
    /// value on every call - so a secret changed in the editor is what the
    /// next request reads, and no value ends up in an assembly on the disk.
    /// The fields are private: code of the lambda that names them does not
    /// compile, and reaching them any other way needs reflection, which the
    /// guard refuses. The plain calls are the awaited ones through the
    /// platform's bridge, which waits for nothing where the secrets
    /// integration answers at once.
    ///
    /// Exists answers false while secrets are switched off rather than
    /// throwing, so code that works with and without a value works in either
    /// case; Read throws with what to do, which is what the log then says.
    /// </remarks>
    internal static readonly string Code = $$"""
        internal sealed class {{SourceBuilder.SecretType}}
        {
            private static global::System.Func<string, bool, string> {{SourceBuilder.SecretSource}} = null;

            private static global::System.Func<string, bool, global::System.Threading.CancellationToken, global::System.Threading.Tasks.ValueTask<string>> {{SourceBuilder.AsyncSource}} = null;

            /// <summary>
            /// The value of a secret. Throws, saying how to set it, when there
            /// is none of that name.
            /// </summary>
            public global::System.Threading.Tasks.ValueTask<string> ReadAsync(string name, global::System.Threading.CancellationToken cancellation = default)
                => AsyncSource()(name, true, cancellation);

            /// <summary>Whether a secret of that name is set.</summary>
            public async global::System.Threading.Tasks.ValueTask<bool> ExistsAsync(string name, global::System.Threading.CancellationToken cancellation = default)
                => await AsyncSource()(name, false, cancellation) != null;

            /// <summary>
            /// The value of a secret, read with a plain call - prefer ReadAsync, which
            /// waits for nothing where the secrets are kept elsewhere. Throws,
            /// saying how to set it, when there is none of that name.
            /// </summary>
            public string Read(string name) => Source()(name, true);

            /// <summary>Whether a secret of that name is set, asked with a plain call - prefer ExistsAsync.</summary>
            public bool Exists(string name) => Source()(name, false) != null;

            private static global::System.Func<string, bool, string> Source()
                => {{SourceBuilder.SecretSource}} ?? throw new global::System.InvalidOperationException("The secrets of this lambda are not available here.");

            private static global::System.Func<string, bool, global::System.Threading.CancellationToken, global::System.Threading.Tasks.ValueTask<string>> AsyncSource()
                => {{SourceBuilder.AsyncSource}} ?? throw new global::System.InvalidOperationException("The secrets of this lambda are not available here.");
        }
        """;

}
