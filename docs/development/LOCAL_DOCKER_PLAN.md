# Local Docker Plan

## Goal

Run the full application stack locally without cloud dependencies.

## Services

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

## Local URLs

- Web: http://localhost:5173
- API: http://localhost:3000
- MinIO Console: http://localhost:9001
- Qdrant: http://localhost:6333
- Ollama: http://localhost:11434

## Environment Rules

Inside Docker Compose, services must communicate using service names, not localhost.

Examples:

- PostgreSQL host: postgres
- Redis host: redis
- Qdrant URL: http://qdrant:6333
- Ollama URL: http://ollama:11434
- MinIO endpoint: minio

## First Models

Use Ollama locally.

Suggested models:

- llama3.2 for generation
- embeddinggemma for embeddings

## Important Rule

The first milestone must only validate infrastructure and application bootstrapping.
