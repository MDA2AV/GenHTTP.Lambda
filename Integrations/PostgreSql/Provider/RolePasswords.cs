using System.Buffers.Text;
using System.Security.Cryptography;
using System.Text;

using Npgsql;

namespace GenHTTP.Lambda.Integrations.PostgreSql;

/// <summary>
/// The passwords of the lambdas' roles, made from the password of the user
/// the installation connects as.
/// </summary>
/// <remarks>
/// <para>
/// Every server of an installation connects with that password, so every one
/// makes the same password for a role: one server reaching a lambda's
/// records never changes the password another server's connections log in
/// with. Nothing is kept: whoever knows the installation's password may do
/// more than any role, and a role's password does not lead back to it.
/// </para>
/// <para>
/// Where the connection names no password - a password file, a certificate -
/// there is nothing every server shares, and the passwords are made anew as
/// this server starts: only one server may connect then, which the provider
/// says as it starts (<see cref="Shared"/>).
/// </para>
/// <para>
/// A password is handed to the server as its SCRAM-SHA-256 verifier, as
/// <c>psql</c>'s <c>\password</c> does, never as itself: PostgreSQL logs a
/// statement that failed, and with <c>log_statement</c> every one that makes
/// or changes a role - a password that stays the same is not to be found
/// there.
/// </para>
/// </remarks>
internal sealed class RolePasswords
{
    private const int KeySize = 32;

    private const int SaltSize = 16;

    /// <summary>
    /// What PostgreSQL itself uses (<c>scram_iterations</c>).
    /// </summary>
    private const int Iterations = 4096;

    private static readonly byte[] Purpose = "genhttp-lambda postgresql roles v1"u8.ToArray();

    private readonly byte[] _key;

    #region Initialization

    private RolePasswords(byte[] key, bool shared)
    {
        _key = key;
        Shared = shared;
    }

    /// <summary>
    /// The passwords of the roles of an installation that connects as given.
    /// </summary>
    public static RolePasswords Of(NpgsqlConnectionStringBuilder connection)
    {
        if (string.IsNullOrEmpty(connection.Password))
        {
            return new RolePasswords(RandomNumberGenerator.GetBytes(KeySize), false);
        }

        return new RolePasswords(HKDF.DeriveKey(HashAlgorithmName.SHA256, Encoding.UTF8.GetBytes(connection.Password), KeySize, info: Purpose), true);
    }

    #endregion

    #region Get-/Setters

    /// <summary>
    /// Whether every server that connects as the installation does makes the
    /// same passwords - not where the connection names no password.
    /// </summary>
    public bool Shared { get; }

    #endregion

    #region Functionality

    /// <summary>
    /// The password of a role.
    /// </summary>
    public string For(string role) => Base64Url.EncodeToString(HMACSHA256.HashData(_key, Encoding.UTF8.GetBytes(role)));

    /// <summary>
    /// What PostgreSQL keeps of a password, for a statement to set it with.
    /// </summary>
    /// <remarks>
    /// <c>SCRAM-SHA-256$iterations:salt$StoredKey:ServerKey</c> (RFC 5802, and
    /// PostgreSQL's <c>scram_build_secret</c>), which the server takes as it
    /// is, whatever <c>password_encryption</c> says, and checks a login
    /// against whichever way <c>pg_hba.conf</c> asks for it. The passwords
    /// made here are base64url, so SASLprep leaves them as they are.
    /// </remarks>
    public static string Verifier(string password)
    {
        var salt = RandomNumberGenerator.GetBytes(SaltSize);

        var salted = Rfc2898DeriveBytes.Pbkdf2(Encoding.UTF8.GetBytes(password), salt, Iterations, HashAlgorithmName.SHA256, KeySize);

        var stored = SHA256.HashData(HMACSHA256.HashData(salted, "Client Key"u8));

        var server = HMACSHA256.HashData(salted, "Server Key"u8);

        return $"SCRAM-SHA-256${Iterations}:{Convert.ToBase64String(salt)}${Convert.ToBase64String(stored)}:{Convert.ToBase64String(server)}";
    }

    #endregion

}
