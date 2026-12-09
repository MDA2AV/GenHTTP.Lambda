# syntax=docker/dockerfile:1

# The enterprise sample as an image of its own, for docker compose up beside
# PostgreSQL (see docker-compose.yml) - a sample, never published: an
# organization builds its own from it. Kept plain on purpose: the editions'
# images (src/Hosts/*/Dockerfile) show what a hardened one takes.
#
# Built from the root of the repository:
#   docker build -f samples/enterprise/Dockerfile .

# the bundles of the pages: the kit and each component's frontend
FROM node:26-trixie-slim AS frontend

WORKDIR /repo

COPY package.json package-lock.json tsconfig.base.json ./
COPY src/ src/

RUN npm ci && npm run build -w @genhttp-lambda/editor -w @genhttp-lambda/admin -w @genhttp-lambda/sources -w @genhttp-lambda/community

# the server, with the bundles beside it
FROM mcr.microsoft.com/dotnet/sdk:11.0 AS backend

WORKDIR /repo

COPY global.json Directory.Build.props Directory.Packages.props ./
COPY analyzers/ analyzers/
COPY src/ src/
COPY samples/enterprise/ samples/enterprise/
COPY --from=frontend /repo/src/Applications/GenHTTP.Lambda.Editing/bundle src/Applications/GenHTTP.Lambda.Editing/bundle
COPY --from=frontend /repo/src/Applications/GenHTTP.Lambda.Administration/bundle src/Applications/GenHTTP.Lambda.Administration/bundle
COPY --from=frontend /repo/src/Applications/GenHTTP.Lambda.Sources/bundle src/Applications/GenHTTP.Lambda.Sources/bundle
COPY --from=frontend /repo/src/Hosts/GenHTTP.Lambda.Community/bundle src/Hosts/GenHTTP.Lambda.Community/bundle

RUN dotnet publish samples/enterprise/GenHTTP.Lambda.Enterprise.csproj -c Release -o /app

FROM mcr.microsoft.com/dotnet/aspnet:11.0

# where the code of the apps, their files and the key of their secrets are kept
RUN mkdir /data && chown app:app /data

USER app

WORKDIR /app

COPY --from=backend /app ./

VOLUME ["/data"]

EXPOSE 8080

ENTRYPOINT ["./GenHTTP.Lambda.Enterprise"]
