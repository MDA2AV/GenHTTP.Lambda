# GenHTTP Lambda in an organization

A sample host, not an edition: how an organization puts the platform's
components together with the integrations it chose - here every database in
PostgreSQL - written into `Program.cs` rather than read from the environment.
Whoever builds an installation like this knows what it runs on, so nothing is
configurable: change the values in the code.

The two editions are fixed and published as images: genhttp.dev, and the
community edition (`genhttp/lambda`), which keeps everything on its own disk -
SQLite, the files, the log - with no variable to choose otherwise. This one is
the place for what they do not offer. Its image is built here and never
published: an organization builds its own from it.

## Run it

With Docker, from this folder:

```bash
docker compose up -d --build
```

The first build takes a few minutes: it builds the front ends and the server
in the image. Then open <http://localhost:8080>, and the panel at
<http://localhost:8080/admin> with the password `change-me`. The panel's
**Integrations** section shows the records, the analytics and every app's
database in PostgreSQL; the apps' code, their files and the key of their
secrets are in the volume `lambda-data`.

## Make it yours

- **The database**: the connection in `Program.cs`, as Npgsql reads it - the
  server `postgres` of `docker-compose.yml` as it is. `PostgreSqlDatabase.Create(...)`
  also takes `.RolePrefix(...)`, what the role of every app is called before
  its id (`lambda` by default), and `.PoolSize(...)`, the connections an app
  keeps open at most (10). [docs/postgresql.md](../../postgresql.md) has
  what the user needs, what is kept where and what differs from SQLite.
- **The options**: `LambdaOptions` - the address, the panel's password, the
  data directory, whom the installation is for, its terms and the defaults of
  its tiers.
- **The other integrations** - the files, the secrets, the log, the agent - go
  on the platform's builder the same way (`.Files(...)`, `.Secrets(...)`,
  `.Log(...)`, `.Agent(...)`); left out, they are the platform's own.
- **The image**: `Dockerfile` is kept plain - the runtime with a shell, the
  server as the user `app`. The editions' images
  (`Hosts/Community/Dockerfile`) show what a hardened one
  takes: a chiseled runtime, a health check, the version passed in. Outside this
  repository, replace the project references in `GenHTTP.Lambda.Enterprise.csproj`
  with `PackageReference` entries for the same `GenHTTP.Lambda.*` NuGet packages.
