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

ARG CLAUDE_VERSION=2.1.329

RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates curl gnupg \
 && install -m 0755 -d /etc/apt/keyrings \
 && curl -fsSL https://download.docker.com/linux/debian/gpg -o /etc/apt/keyrings/docker.asc \
 && chmod a+r /etc/apt/keyrings/docker.asc \
 && echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/debian $(. /etc/os-release && echo $VERSION_CODENAME) stable" > /etc/apt/sources.list.d/docker.list \
 && apt-get update \
 && apt-get install -y --no-install-recommends docker-ce-cli \
 && apt-get purge -y gnupg \
 && apt-get autoremove -y \
 && rm -rf /var/lib/apt/lists/*

# the CLI's install script puts its native binary in place, and npm runs only
# the scripts it was told to - it warns today and refuses once it is strict -
# so this one is allowed by name and version, and nothing else is
RUN npm install -g --allow-scripts=@anthropic-ai/claude-code@${CLAUDE_VERSION} @anthropic-ai/claude-code@${CLAUDE_VERSION} \
 && npm cache clean --force

# nothing here runs as root
RUN useradd --create-home --uid 1002 builder

# the version is said in the runner's health, which the panel shows
ENV CLAUDE_CONFIG_DIR=/home/builder/.claude \
    AGENT_CLI_VERSION=${CLAUDE_VERSION} \
    HOME=/home/builder \
    XDG_RUNTIME_DIR=/home/builder/run \
    NODE_ENV=production

RUN mkdir -p /home/builder/.claude /home/builder/run /home/builder/jobs \
 && chown -R builder:builder /home/builder

COPY --chown=builder:builder builder.mjs /app/builder.mjs
COPY --chown=builder:builder config.mjs /app/config.mjs
COPY --chown=builder:builder prompts.mjs /app/prompts.mjs
COPY --chown=builder:builder stream.mjs /app/stream.mjs
COPY --chown=builder:builder settle.mjs /app/settle.mjs
COPY --chown=builder:builder docker.mjs /app/docker.mjs
COPY --chown=builder:builder server.mjs /app/server.mjs
# what the builds run on: Anthropic's API or another, its credential, its
# models and their prices (ANTHROPIC_BASE_URL, AGENT_MODELS and the like)
COPY --chown=builder:builder provider.mjs /app/provider.mjs
# the installations the runner builds for (AGENT_HOSTS), and the order its
# jobs run in (AGENT_CONCURRENCY)
COPY --chown=builder:builder hosts.mjs /app/hosts.mjs
COPY --chown=builder:builder lanes.mjs /app/lanes.mjs
COPY --chown=builder:builder proxy.mjs /app/proxy.mjs
# the page fetch the proxy serves, and the rule of which sites a build may
# read, which the runner and the fetch both take from sites.mjs - the fetch
# being its tools (fetch.mjs), the door they are called through (mcp.mjs),
# which addresses it reads (addresses.mjs), its requests (requests.mjs) and
# what a page comes back as (pages.mjs)
COPY --chown=builder:builder fetch.mjs /app/fetch.mjs
COPY --chown=builder:builder mcp.mjs /app/mcp.mjs
COPY --chown=builder:builder addresses.mjs /app/addresses.mjs
COPY --chown=builder:builder requests.mjs /app/requests.mjs
COPY --chown=builder:builder pages.mjs /app/pages.mjs
COPY --chown=builder:builder sites.mjs /app/sites.mjs
# what a build is told about the room it is in; the runner writes it into each
# container's working directory so the CLI picks it up as project context
COPY --chown=builder:builder AGENTS.md /app/AGENTS.md

USER builder
WORKDIR /home/builder

EXPOSE 8401

CMD ["node", "/app/builder.mjs"]
