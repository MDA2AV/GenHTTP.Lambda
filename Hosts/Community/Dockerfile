# syntax=docker/dockerfile:1

# The community edition, published as genhttp/lambda: every component, with the
# lambdas below /lambda/ on the one address the installation is run at (or at
# subdomains, given LAMBDA_HOSTING_URL), and a front page of its own. See
# docs/samples/community for how to run it.
#
# Built from the root of the repository:
#   docker build -f Hosts/Community/Dockerfile .

# The bundles of the components with pages, from the npm workspace in
# Frontend/: the kit they share, and each component's own frontend. Built where
# the image is built, whatever it is for - a bundle is the same on every machine.
FROM --platform=$BUILDPLATFORM node:26-trixie-slim AS frontend

WORKDIR /repo/Frontend

COPY Frontend/package.json Frontend/package-lock.json Frontend/tsconfig.base.json ./
COPY Frontend/Kit/package.json Kit/
COPY Frontend/Editing/package.json Editing/
COPY Frontend/Administration/package.json Administration/
COPY Frontend/Sources/package.json Sources/
COPY Frontend/Cloud/package.json Cloud/
COPY Frontend/Landing/package.json Landing/

RUN npm ci

COPY Frontend/Kit/ Kit/
COPY Frontend/Editing/ Editing/
COPY Frontend/Administration/ Administration/
COPY Frontend/Sources/ Sources/
COPY Frontend/Landing/ Landing/

RUN npm run build -w @genhttp-lambda/editor -w @genhttp-lambda/admin -w @genhttp-lambda/sources -w @genhttp-lambda/landing

# The server, published as a framework dependent application on the machine
# the image is built on, for the architecture it is made for - never portable:
# the server is started by its own executable, which runs on one architecture
# only, and a portable build carries the native libraries (SQLite's, Ioxide's)
# of thirty platforms, half of its size. Nothing is compiled for the target,
# so nothing is emulated.
FROM --platform=$BUILDPLATFORM mcr.microsoft.com/dotnet/sdk:11.0 AS backend

ARG TARGETARCH

WORKDIR /repo

COPY global.json Directory.Build.props Directory.Packages.props ./
COPY Resources/ Resources/
# the repository's own rules, which every project is compiled with
COPY Testing/Analyzers/GenHTTP.Lambda.Analyzers.csproj Testing/Analyzers/
COPY API/GenHTTP.Lambda.Api.csproj API/
COPY Integrations/Sqlite/GenHTTP.Lambda.Integrations.Sqlite.csproj Integrations/Sqlite/
COPY Integrations/Local/GenHTTP.Lambda.Integrations.Local.csproj Integrations/Local/
COPY Integrations/ClaudeCode/GenHTTP.Lambda.Integrations.ClaudeCode.csproj Integrations/ClaudeCode/
COPY Platform/Core/GenHTTP.Lambda.Core.csproj Platform/Core/
COPY Platform/Web/GenHTTP.Lambda.Web.csproj Platform/Web/
COPY Platform/Execution/GenHTTP.Lambda.Execution.csproj Platform/Execution/
COPY Platform/Rest/GenHTTP.Lambda.Rest.csproj Platform/Rest/
COPY Platform/Mcp/GenHTTP.Lambda.Mcp.csproj Platform/Mcp/
COPY Platform/Server/GenHTTP.Lambda.Server.csproj Platform/Server/
COPY Platform/Editing/GenHTTP.Lambda.Editing.csproj Platform/Editing/
COPY Platform/Administration/GenHTTP.Lambda.Administration.csproj Platform/Administration/
COPY Platform/Sources/GenHTTP.Lambda.Sources.csproj Platform/Sources/
COPY Platform/Landing/GenHTTP.Lambda.Landing.csproj Platform/Landing/
COPY Hosts/Community/GenHTTP.Lambda.Community.csproj Hosts/Community/

RUN dotnet restore Hosts/Community/GenHTTP.Lambda.Community.csproj -a $TARGETARCH

COPY Testing/Analyzers/ Testing/Analyzers/
COPY API/ API/
COPY Integrations/Sqlite/ Integrations/Sqlite/
COPY Integrations/Local/ Integrations/Local/
COPY Integrations/ClaudeCode/ Integrations/ClaudeCode/
COPY Platform/ Platform/
COPY Hosts/Community/ Hosts/Community/
COPY --from=frontend /repo/Platform/Editing/bundle Platform/Editing/bundle
COPY --from=frontend /repo/Platform/Administration/bundle Platform/Administration/bundle
COPY --from=frontend /repo/Platform/Sources/bundle Platform/Sources/bundle
COPY --from=frontend /repo/Platform/Landing/bundle Platform/Landing/bundle

# The .NET 11 async runtime is on by default; this is the way to build without
# it, which is the first thing to try when something asynchronous misbehaves.
ARG RUNTIME_ASYNC=true

# The version of the release (the workflow passes it), which the server reports
# as its own; without, it is the one in Directory.Build.props.
ARG VERSION=

# Roslyn's messages in English only: its translations (13 languages, 6 MB)
# are read only where the UI culture is set to one of them, which neither the
# server nor the image does - and the errors it reports are read by agents.
RUN dotnet publish Hosts/Community/GenHTTP.Lambda.Community.csproj --no-restore -c Release -a $TARGETARCH --no-self-contained -o /app \
    -p:RuntimeAsync=$RUNTIME_ASYNC -p:SatelliteResourceLanguages=en ${VERSION:+-p:Version=$VERSION}

# The runtime the server ships on, chiseled: no shell, no package manager,
# nothing but what .NET needs to run - with ICU and the time zones (-extra),
# for the languages the pages speak and the clocks the platform reads. Named
# here so that the next stage makes its files for it.
FROM mcr.microsoft.com/dotnet/aspnet:11.0-resolute-chiseled-extra AS runtime

# Everything the image adds to the runtime, laid out as it will be and owned
# as it will be, so that it goes in as one layer - with a shell, which the
# runtime has none of: the user the server runs as - uid and gid 1001, whom
# the volumes of installations from before belong to, and the group
# certificates are made readable for - its home, the folder of the data, and
# the server.
FROM --platform=$BUILDPLATFORM mcr.microsoft.com/dotnet/sdk:11.0 AS rootfs

COPY --from=runtime /etc/passwd /etc/group /rootfs/etc/

# the server, owned by root: it reads what is here and never writes beside
# itself, so the user it runs as cannot change it either
COPY --from=backend /app /rootfs/app

# the database, the stored code and the workspaces of the lambdas - and
# dumps/, where the runtime writes a dump if the process dies (see
# deploy/cloud/docker-compose.yml): createdump will not make the folder itself, and a
# volume only takes it from the image when the volume is new
# the home directory is not decoration: .NET keeps the certificate store it
# builds TLS chains from underneath it, and a server that cannot read the
# issuers of its own certificate cannot send them
RUN echo "lambda:x:1001:1001::/home/lambda:/usr/sbin/nologin" >> /rootfs/etc/passwd \
 && echo "lambda:x:1001:" >> /rootfs/etc/group \
 && mkdir -p /rootfs/data/dumps /rootfs/home/lambda \
 && chown -R 1001:1001 /rootfs/data /rootfs/home/lambda

# What is actually shipped. The ASP.NET Core framework is required because
# GenHTTP.Full ships the Kestrel engine next to the ioxide one; lambdas are
# compiled with Roslyn at runtime and reference the assemblies found here.
FROM runtime

# GenHTTP's internal engine rather than the (faster) io_uring one: container
# runtimes block io_uring in their default seccomp profile, and a platform that
# runs code written by strangers is the last place to hand out a weaker one.
# Set LAMBDA_ENGINE=ioxide where io_uring is available and allowed, or kestrel
# for ASP.NET Core's.
#
# No LAMBDA_PUBLIC_URL: an installation that names its address answers at that
# name only, so one reached by its IP address before it was set would answer
# nothing. Without it every name is the platform's, and the addresses it hands
# out read localhost until the operator says where it is reached.
ENV HOME=/home/lambda \
    LAMBDA_PORT=8080 \
    LAMBDA_DATA_DIRECTORY=/data \
    LAMBDA_ENGINE=internal \
    DOTNET_gcServer=1

# one layer, copied once: changing an owner after copying writes every file it
# touches into a layer of its own, the size of the application again
COPY --link --from=rootfs /rootfs/ /

WORKDIR /app

USER lambda

VOLUME ["/data"]

EXPOSE 8080 8443

# no shell to ask with: the server's own binary asks the server, and any
# answer below a server error is healthy - a redirect where TLS is set up, a
# 401 where a host puts the platform behind a login
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s \
    CMD ["/app/GenHTTP.Lambda.Community", "--health"]

# set LAMBDA_PUBLIC_URL to where the installation is reached, and
# LAMBDA_ADMIN_TOKEN to use the panel at /admin
ENTRYPOINT ["./GenHTTP.Lambda.Community"]
