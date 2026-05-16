# First Milestone - Local Foundation

## Objective

Create the local development foundation for AI Architecture Assistant.

This milestone is only about project setup, infrastructure, health checks, and local execution.

## Out of Scope

Do not implement:

- RAG
- document upload
- embeddings
- vector search
- multi-agent flows
- evaluation harness
- Kubernetes
- authentication
- production deployment

## Required Services

- web
- api
- ingestion-worker
- agent-worker
- evaluation-worker
- postgres
- redis
- qdrant
- minio
- ollama

## Expected Result

The developer must be able to run the whole stack locally with Docker Compose.

## Acceptance Criteria

- The repository uses pnpm workspaces.
- The API is built with NestJS.
- The frontend is built with React, Vite, and Material UI.
- Worker apps are created and boot successfully.
- Docker Compose starts all services.
- API exposes `/health`.
- API can check connectivity with:
  - PostgreSQL
  - Redis
  - Qdrant
  - MinIO
  - Ollama
- No cloud provider is required.
