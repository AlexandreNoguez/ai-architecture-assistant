# AI Architecture Assistant - Architecture Plan

## Vision

AI Architecture Assistant is a local-first application for analyzing software projects using RAG, multi-agent workflows, and evaluation harnesses.

## Main Capabilities

- Upload technical documentation and source-code files.
- Index documents using embeddings.
- Ask technical questions with source-based answers.
- Run specialized architecture, backend, frontend, DevOps, security, and testing agents.
- Evaluate RAG and agent responses using automated test suites.
- Run locally with Docker Compose.
- Later run locally on Kubernetes with k3d.

## Architectural Decision

Use a modular monolith with separated workers.

The API handles synchronous requests and delegates heavy operations to queues.

Workers handle expensive and long-running tasks.

## Core Components

- Web app
- API
- Ingestion worker
- Agent worker
- Evaluation worker
- PostgreSQL
- Redis
- Qdrant
- MinIO
- Ollama
- Observability stack

## Scaling Strategy

- API scales horizontally.
- Workers scale independently.
- Queue absorbs traffic spikes.
- Vector search is separated from transactional data.
- File storage is separated from database storage.
- Kubernetes local environment will use HPA for API and KEDA for workers.
