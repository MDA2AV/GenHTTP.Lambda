# Two things are built from this image, and the difference between them is the
# whole of the security story.
#
#   the runner    long lived, runs builder.mjs, holds the docker socket, and
#                 never executes a line the model wrote
#   a build       one per request, started by the runner, runs nothing but the
#                 CLI, holds no socket, and is thrown away when it ends
#
# It used to be one container doing both. That meant a prompt from a stranger
# ran in the same filesystem as the thing orchestrating it, sharing /tmp, the
# configuration directory and whatever the last build left behind - and it is
# why the socket could not be given to it. Split, the socket goes to the half
# that only ever runs code from this repository.
#
# The CLI version is pinned deliberately. The tool allowlist is enforced by
# the CLI, but a handful of built-in tools are available whatever the
# allowlist says - messaging other sessions on the machine was one of them -
# so builds load no built-in tool at all (--tools "") and name them in a
# denylist as well, and a denylist is only correct for the version it was
# written against. Upgrading means re-running verify-tools.sh and reading
# what it prints before changing this number.
#
# 2.1.329 is the first pinned that knows Fable 5.2, Sonnet 5.5 and Haiku 5.5:
# a version that does not know a model may ask for it with settings the
# model refuses.
FROM node:26-trixie-slim

# Each step below changes for a reason of its own and is a layer of its own,
# ordered from what changes least to what changes most, so that a new CLI or a
# change to the runner is all an installation pulls again.

# the system's certificates, for whatever reads them rather than the ones Node
# and the CLI bring along (a provider behind a certificate of its own); the
# user nothing here runs as, and the folders the CLI writes to
RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates \
 && rm -rf /var/lib/apt/lists/* \
 && useradd --create-home --uid 1002 builder \
 && mkdir -p /home/builder/.claude /home/builder/run /home/builder/jobs \
 && chown -R builder:builder /home/builder

# the runner starts and stops the builds with the Docker CLI, which it talks
# to the socket with - the static binary of Docker's own image, for the
# architecture the image is made for: no package source, key or tool to fetch
# them with is left behind
COPY --link --from=docker:cli /usr/local/bin/docker /usr/local/bin/docker

ARG CLAUDE_VERSION=2.1.329

# the CLI's install script puts its native binary in place, and npm runs only
# the scripts it was told to - it warns today and refuses once it is strict -
# so this one is allowed by name and version, and nothing else is; what npm
# leaves in /tmp is no part of the image
RUN npm install -g --allow-scripts=@anthropic-ai/claude-code@${CLAUDE_VERSION} @anthropic-ai/claude-code@${CLAUDE_VERSION} \
 && npm cache clean --force \
 && rm -rf /tmp/*

# the version is said in the runner's health, which the panel shows
ENV CLAUDE_CONFIG_DIR=/home/builder/.claude \
    AGENT_CLI_VERSION=${CLAUDE_VERSION} \
    HOME=/home/builder \
    XDG_RUNTIME_DIR=/home/builder/run \
    NODE_ENV=production

# The runner and the proxy, in one layer and named one by one - the tests and
# verify-tools.sh beside them are not shipped (image.test.mjs holds every
# module to being named). Owned by root: the runner reads them and never
# writes them, and a build, which runs as the same user, cannot change them.
COPY builder.mjs config.mjs prompts.mjs stream.mjs settle.mjs docker.mjs server.mjs \
# what the builds run on: Anthropic's API or another, its credential, its
# models and their prices (ANTHROPIC_BASE_URL, AGENT_MODELS and the like)
     provider.mjs \
# the installations the runner builds for (AGENT_HOSTS), and the order its
# jobs run in (AGENT_CONCURRENCY)
     hosts.mjs lanes.mjs proxy.mjs \
# the page fetch the proxy serves, and the rule of which sites a build may
# read, which the runner and the fetch both take from sites.mjs - the fetch
# being its tools (fetch.mjs), the door they are called through (mcp.mjs),
# which addresses it reads (addresses.mjs), its requests (requests.mjs) and
# what a page comes back as (pages.mjs)
     fetch.mjs mcp.mjs addresses.mjs requests.mjs pages.mjs sites.mjs \
# what a build is told about the room it is in; the runner writes it into each
# container's working directory so the CLI picks it up as project context
     AGENTS.md \
     /app/

USER builder
WORKDIR /home/builder

EXPOSE 8401

CMD ["node", "/app/builder.mjs"]
