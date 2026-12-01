# Secrets and databases

Read whole before changing how a lambda keeps secrets or records (`SecretVault`, `DatabaseSecrets`, `DatabaseVault`, `DatabaseBinding`, `ConnectionGuard`, `ReferenceProvider`, the code guard's database rules) or what lambdas are taught about them. Part of the steering: the rules of [CLAUDE.md](../../CLAUDE.md) hold here too, and so do its marks - **(owner)** decided by the owner, not changed without asking; **(open)** chosen with the owner, open to change.

## Secrets

- **A value is written and never read back** - not by the editor, API, MCP or
  owner. Only the lambda reads it (`Secret.ReadAsync`, `Secret.ExistsAsync`,
  plain `Read`/`Exists`). No answer, log line or note contains a value.
- Off by default. Names are environment variable names, since an export reads
  `Secret.ReadAsync("X")` from `$X`. Values are not exported.
- The platform's own integration (`DatabaseSecrets`) seals them with AES-GCM
  under a key derived from the installation's key (`LAMBDA_SECRETS_KEY` or
  `secrets.key` in the data directory - **never in the database**) and a
  per-lambda salt, the name as associated data. Backup = database + key. Do not
  describe it as isolating lambdas from each other: they share a process.
- Read at runtime through a function handed to the lambda, never compiled in;
  a changed value applies without a deploy.
- A feature gets a sealed copy; merging throws it away.
- **The agent declares the need, the human supplies the value**: agents write
  `Secret.ReadAsync("NAME")` and switch secrets on; the platform lists names
  without a value (`missing`, `optional` for `Exists`-only), and the editor
  asks the owner. The build agent may switch secrets on and list them, never
  set or delete one.

## Databases

- **One per lambda** from the database integration (a SQLite file or a
  PostgreSQL schema), reached with `await Database.GetConnectionAsync()` (an
  open, pooled `DbConnection`, one per request). Off by default; switching on
  makes it empty, off deletes it and the features' copies; either restarts the
  lambda on its next request.
- **Schema by Evolve migrations** in `resources/migrations/`, applied at start -
  never EF migrations, `EnsureCreated` or `Migrate` (the code guard refuses
  them). An applied migration is never edited.
- **Records through EF Core, awaited (owner)**: a `DbContext` of the lambda's
  own on the handed connection (`options.UseDatabase(connection)`), one per
  request, `ToListAsync`/`SaveChangesAsync` in async routes. A hint, not
  enforced.
- **A lambda names no database (owner)**: lambdas, demos and every text that
  teaches agents use a `DbConnection`, `UseDatabase`, migrations in plain SQL
  every database accepts (`TEXT`, `INTEGER`, `BIGINT`, `BOOLEAN`, `DOUBLE
  PRECISION`; keys the code makes; unquoted names), ISO 8601 text for times,
  and look for an existing row instead of catching a unique violation.
  PostgreSQL folds names to lower case (`LowerCaseNames`). Code written against
  SQLite (`SqliteConnection`, `UseSqlite`) keeps compiling where SQLite keeps
  the database (`DatabaseBinding`), nowhere else.
- **No connection of the lambda's own.** The code guard refuses making any
  `DbConnection` (checked on the compilation) and `UseSqlite` without a
  connection; a database's client library is handed to the compiler only
  where its integration names it (`ReferenceProvider`). On SQLite the handed
  connection carries an authorizer (`ConnectionGuard`) refusing `ATTACH`,
  `VACUUM INTO`, directory pragmas and lifting `max_page_count` (the quota); on
  PostgreSQL the lambda's role reaches its own schemas only. Of EF only the
  root namespace, `Metadata.Builders`, `ChangeTracking` and
  `Storage.ValueConversion` are reachable; `dynamic` is refused. Keep all of
  this when touching any of it.
- **Not encrypted - decided.** Do not bring encryption back without the owner
  asking (it means replacing the process's SQLite, and the key would sit on the
  same volume).
- **The export carries it** as `database/database.db` (SQLite); from
  PostgreSQL the export carries none and `pg_dump` of the schema takes it.
- A feature gets a copy consistent at one moment; merging throws it away.
- The editor **reads** it and never edits it: a change to records is a change
  to the app.
