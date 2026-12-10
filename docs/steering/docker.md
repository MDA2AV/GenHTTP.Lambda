# Docker images, backups and releases

Read whole before changing a Dockerfile (`Hosts/*/Dockerfile`, `deploy/claude-code`), `deploy/cloud`, the health check (`HealthProbe`) or `.github/workflows/release.yml`. Part of the steering: the rules of [CLAUDE.md](../../CLAUDE.md) hold here too, and so do its marks - **(owner)** decided by the owner, not changed without asking; **(open)** chosen with the owner, open to change.

- **Docker**: a Dockerfile per host (`Hosts/<host>/Dockerfile`, built from the
  root). **The community image runs on GenHTTP's internal engine (owner)**:
  io_uring is blocked by container runtimes' default seccomp profile. **Both
  host images are chiseled (owner)** (`aspnet:11.0-resolute-chiseled-extra`):
  no shell, so the health check is the host's own binary (`--health`,
  `HealthProbe`), and what a shell would make is made in a stage before; the
  user stays uid and gid 1001 (the volumes and certificates of installations
  from before), `/app` belongs to root. The
  cloud's operations are in `deploy/cloud`, so the root holds nothing only
  genhttp.dev needs. **Backed up nightly to a Nextcloud with restic (open)**
  (`deploy/cloud/backup.sh`), encrypted before it leaves, while the server
  runs: databases by SQLite's online backup, never copied as files and never
  by stopping the server; `secrets.key` and the repository's password kept
  apart from both. `.github/workflows/release.yml` publishes `genhttp/lambda`
  and `genhttp/lambda-agent` (amd64, arm64) to Docker Hub and all composable
  `GenHTTP.Lambda.*` NuGet packages (using NuGet Trusted Publishing via
  `NuGet/login@v1` under the `production` environment) on a `v*` tag or by hand
  only. The agent's image is Claude Code's (`deploy/claude-code`;
  `docker/claude-code` until 0.14, `docker/agent` until 0.13): another agent
  system gets a folder of its own, and another provider for Claude Code is
  configuration of this one, never an image. Image names are what installations
  pull, so they stay when a folder moves.
