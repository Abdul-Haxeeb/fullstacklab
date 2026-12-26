# Lab 13 — Docker and CI/CD

Lab 13 packages the Bait-ul-Nafees React and NestJS application into a Docker image and runs it with PostgreSQL through Docker Compose.

## Run locally with Docker

```bash
docker compose up -d --build
```

Open `http://localhost:3000`. The `app` container serves the React frontend and NestJS API. The `database` container stores PostgreSQL data in the `postgres-data` named volume.

Stop the application with:

```bash
docker compose down
```

Remove the local database volume only when you want a fresh database:

```bash
docker compose down --volumes
```

## Pipeline

The workflow in `.github/workflows/lab13-ci-cd.yml` has two jobs.

1. CI installs dependencies, builds the frontend and backend, validates Compose, starts both containers and smoke-tests the application URL.
2. CD runs after CI succeeds on `main`, builds the production image and publishes it to GitHub Container Registry with a commit SHA tag and the `latest` tag.

The image can be deployed on a server with Docker using:

```bash
export APP_IMAGE=ghcr.io/abdul-haxeeb/bait-ul-nafees-lab13:latest
docker compose pull app
docker compose up -d
```

The PostgreSQL password should be supplied through the server environment. It is not stored in GitHub or in the repository.

## Architecture

```text
Browser → React frontend → NestJS API → PostgreSQL
                 │
                 └── Docker image published by GitHub Actions
```
