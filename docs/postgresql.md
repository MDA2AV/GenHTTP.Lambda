# PostgreSQL

The two editions keep their data in SQLite files in their data directory, and
are not told otherwise. A host of an organization's own can keep every
database in one PostgreSQL database instead: the platform's own records, its
analytics, and the database of every app and every draft. The apps' files and
the platform's code stay in the data directory, and the apps' secrets stay
sealed in the platform's records - in PostgreSQL, then.

Choose it when you would rather back up, replicate and watch a PostgreSQL
server than a directory of files, or already run one. SQLite stays the simpler
choice: one container, one volume, nothing else.

[`docs/samples/enterprise`](samples/enterprise/README.md) is such a host: the
components put together as the community edition does, with
`.Database(PostgreSqlDatabase.Create(connection))` on the platform's builder
and the connection written into its code, run with `docker compose up` beside
a PostgreSQL server. Neither genhttp.dev nor the community image references
the integration.

## Choose it before you start

The database is chosen as the installation starts, and what one database holds
is not moved into another. Start a new installation on PostgreSQL rather than
switching one that has apps: an installation switched over starts empty, its
SQLite files left where they were.

The apps themselves need no change. An app reaches its database with
`Database.GetConnectionAsync()` and `options.UseDatabase(connection)`, which mean
SQLite on one installation and PostgreSQL on another, and agents are taught
to write migrations in plain SQL both accept. Code written before that, for
SQLite in particular (`SqliteConnection`, `UseSqlite`, `SqliteException`),
compiles only where SQLite keeps the database.

## The integration

```csharp
await using var platform = await LambdaPlatform.Create()
                                               .Options(options)
                                               .Database(PostgreSqlDatabase.Create("Host=db.example.com;Database=lambda;Username=lambda;Password=...;SSL Mode=Require"))
                                               .BuildAsync();
```

| Option | Default | Meaning |
|---|---|---|
| `PostgreSqlDatabase.Create(connection)` | - | how to reach the database, as [Npgsql](https://www.npgsql.org/doc/connection-string-parameters.html) reads it |
| `.RolePrefix(prefix)` | `lambda` | what the role of every app is called before its id (`lambda_42`) |
| `.PoolSize(connections)` | `10` | connections an app or a draft keeps open at most |

The data directory is still needed: it holds the code of the apps, their
files, what they serve, the logo and the pictures of the showcase, and the
installation's key for the secrets (`secrets.key`, unless
`LambdaOptions.SecretsKey` is set). Back up both the directory and the
database, and keep the key with them: without it, no secret can be read.

### What the user needs

The user in the connection string needs to:

- create schemas in the database - own it, or have `CREATE` on it;
- create, change and drop roles on the server - `CREATEROLE`.

A database made for the installation and a user that owns it and may create
roles is enough:

```sql
CREATE ROLE lambda LOGIN CREATEROLE PASSWORD '...';
CREATE DATABASE lambda OWNER lambda;
```

A superuser works too, and is what the official Docker image of PostgreSQL
makes - but the platform needs no more than the above.

## What it keeps where

| Schema | Holds | Owner |
|---|---|---|
| `platform` | the lambdas, their versions, drafts, settings and sealed secrets | the installation's user |
| `analytics` | what was counted of the visits | the installation's user |
| `lambda_{id}` | the database of one app | the installation's user; its tables the app's role |
| `lambda_{id}_feature_{draft}` | the copy a draft works on | as above |

Every app connects as a role of its own, `{prefix}_{id}`, which may use and
create in its own schemas and nothing else: it cannot read the platform's
records or another app's, nor make a schema of its own. Its schema is the only
one on its search path, so its SQL names no schema. What every role can see is
PostgreSQL's catalog - the names of schemas, tables and roles - not what they
hold.

A role's password is made from the password in the connection
and kept nowhere: every server that connects with it makes the same one, so a
second server reaching an app's database does not lock the first out of it.
PostgreSQL is sent the password's SCRAM-SHA-256 verifier, never the password,
when the role is made - and again only where a login is refused, which is how
a role an earlier release gave a password of its own gets this one. Changing
the installation's password changes every role's the same way, each as it is
first refused.

A connection that names no password - a password file, a certificate - leaves
nothing every server shares. The roles' passwords are then made anew each time
the server starts, so only one server may connect to the database; the server
says so in its log as it starts.

On PostgreSQL 14 and older, every role may create tables in the schema
`public`; the platform takes that right away from `PUBLIC` as it starts, where
its user may.

Two installations may share a server: give each a database and a role prefix
of its own (`RolePrefix`), since roles belong to the server.

## Connections

Every app and every draft has a pool of its own, of up to `PoolSize`
connections, closed after a minute unused - so the server's `max_connections`
has to cover the apps busy at the same time, plus a few for the platform. 100,
PostgreSQL's default, is enough for a handful. With many busy apps, put
PgBouncer in front of the server in session mode, or lower the pool size.

What the apps send to their databases is awaited, and so is everything the
platform asks of the integration - opening a connection, measuring a
database, copying one for a draft, the analytics - and its own records: the
lambdas, their versions and drafts, the secrets, the settings. On GenHTTP's
internal engine, the default, and on Kestrel, no thread waits while PostgreSQL answers. An app that
still calls `Database.GetConnection()`, or Entity Framework's synchronous
methods, holds one; the asynchronous forms, which agents are taught, do not.
Serving an app reads nothing from the platform's records but after a change,
so a distant server slows the editor, the panel and the API by its round
trips, never by taking threads from the apps.

The Ioxide engine (`LambdaEngine.Ioxide`) is built for a database that
answers on the thread that asks, as SQLite does. With PostgreSQL it works -
what is awaited resumes on the reactor of its core - but the internal engine
or Kestrel suit it better.

## What differs from SQLite

- **The room of an app's data** is the same allowance, its database and its
  files together. PostgreSQL cannot hold a schema to a size, so it governs
  rather than enforces: once a database is past its room, the app's next
  connections only read, and writes fail with *cannot execute … in a
  read-only transaction*. Code could switch that back. Unlike on SQLite, that
  includes deleting: an app past its room cannot delete its way back under
  it, and a migration that has to write fails as it starts. Give it more room
  - another tier, or the tier's limit in the panel - or switch its database
  off, which deletes it. Its size is measured every few seconds, so a single
  connection may write past the room before that.
- **A draft's copy** holds the tables with their indexes, constraints and
  identities, their rows, the sequences, the foreign keys between them and
  the views - not functions, triggers or types an app made itself. The guide
  says so to agents.
- **Names** fold to lower case, as PostgreSQL folds a name written without
  quotes: the column Entity Framework asks for as `Title` is the `title` a
  migration made. A property for a column of another name says so with
  `HasColumnName`.
- **An export** carries no records: an exported project keeps them in a SQLite
  file, and what PostgreSQL holds is taken with
  `pg_dump --schema=lambda_{id}`.
- **The demos** run on either: they name no database.

The panel's **Integrations** section shows which database the installation
keeps its data in, and where - never the password.
