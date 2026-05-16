# AI Architecture Assistant - Agent Instructions

## Project Goal

Build a local-first AI Architecture Assistant focused on RAG, multi-agent analysis, and evaluation harnesses.

The application must run 100% locally using Docker Compose in the first phase. No cloud dependency should be required for the MVP.

## Main Stack

- Frontend: React + Vite + Material UI
- Backend: NestJS + TypeScript
- Package manager: pnpm workspaces
- Database: PostgreSQL
- ORM: Prisma
- Queue: Redis + BullMQ
- Vector database: Qdrant
- Object storage: MinIO
- Local LLM and embeddings: Ollama
- Observability: OpenTelemetry, Prometheus, Grafana, Loki, Tempo or Jaeger
- Evaluation harness: Promptfoo
- Future local Kubernetes: k3d, HPA, KEDA

## Architecture Style

Use modular monolith principles with separated workers.

The API must stay stateless and should not execute heavy tasks during HTTP requests.

Heavy operations must be delegated to queues and workers, including:

- document parsing
- chunking
- embedding generation
- agent execution
- evaluation runs
- report generation

## Repository Structure

Use this structure:

apps/
  web/
  api/
  ingestion-worker/
  agent-worker/
  evaluation-worker/

packages/
  shared/
  ai-core/
  rag-core/
  agent-core/
  evaluation-core/
  observability/

infra/
  docker/
  k8s/

docs/
  architecture/
  development/

evals/
  promptfoo/

## Coding Rules

- Use TypeScript.
- Code examples and code comments must be written in English.
- Documentation for the user may be written in Portuguese.
- Prefer explicit types.
- Avoid business logic inside controllers.
- Use use cases for application logic.
- Keep infrastructure implementations behind interfaces.
- Do not hardcode provider-specific LLM logic inside use cases.
- Create abstractions for LLM, embeddings, vector store, object storage, and queue.
- Validate environment variables during application startup.
- Add health checks for each service.
- Do not introduce cloud services in the local MVP.

## First Milestone Rule

For the first implementation milestone, do not implement the full RAG flow yet.

Only create:

- monorepo setup
- Docker Compose
- base NestJS API
- base React app
- base worker apps
- shared packages
- environment validation
- health check endpoints
- infrastructure service connections

## Acceptance Criteria for Milestone 1

- `pnpm install` works.
- `docker compose -f infra/docker/docker-compose.yml up --build` starts all required services.
- API responds at `/health`.
- Web app opens locally.
- Postgres is reachable from API.
- Redis is reachable from API.
- Qdrant is reachable from API.
- MinIO is reachable from API.
- Ollama is reachable from API.
- Workers start without processing jobs yet.
- No cloud dependency is required.
