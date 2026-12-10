# syntax=docker/dockerfile:1

# The enterprise sample as an image of its own, for docker compose up beside
# PostgreSQL (see docker-compose.yml) - a sample, never published: an
# organization builds its own from it. Kept plain on purpose: the editions'
# images (Hosts/*/Dockerfile) show what a hardened one takes.
#
# Built from the root of the repository:
#   docker build -f docs/samples/enterprise/Dockerfile .

# the bundles of the pages: the kit and each component's frontend
FROM node:26-trixie-slim AS frontend

WORKDIR /repo/Frontend

COPY Frontend/ ./

RUN npm ci && npm run build -w @genhttp-lambda/editor -w @genhttp-lambda/admin -w @genhttp-lambda/sources -w @genhttp-lambda/landing

# the server, with the bundles beside it
FROM mcr.microsoft.com/dotnet/sdk:11.0 AS backend

WORKDIR /repo

COPY global.json Directory.Build.props Directory.Packages.props ./
COPY Resources/ Resources/
COPY Testing/Analyzers/ Testing/Analyzers/
COPY API/ API/
COPY Integrations/ Integrations/
COPY Platform/ Platform/
COPY docs/samples/enterprise/ docs/samples/enterprise/
COPY --from=frontend /repo/Platform/Editing/bundle Platform/Editing/bundle
COPY --from=frontend /repo/Platform/Administration/bundle Platform/Administration/bundle
COPY --from=frontend /repo/Platform/Sources/bundle Platform/Sources/bundle
COPY --from=frontend /repo/Platform/Landing/bundle Platform/Landing/bundle

RUN dotnet publish docs/samples/enterprise/GenHTTP.Lambda.Enterprise.csproj -c Release -o /app

FROM mcr.microsoft.com/dotnet/aspnet:11.0

# where the code of the apps, their files and the key of their secrets are kept
RUN mkdir /data && chown app:app /data

USER app

WORKDIR /app

COPY --from=backend /app ./

VOLUME ["/data"]

EXPOSE 8080

ENTRYPOINT ["./GenHTTP.Lambda.Enterprise"]
