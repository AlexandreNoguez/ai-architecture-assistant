# AI Architecture Assistant

AI Architecture Assistant é uma aplicação local-first para estudar e implementar RAG, workflows multiagente e harnesses de avaliação para análise de projetos de software.

Neste momento o projeto está no Milestone 1: fundação local. O objetivo é subir a base do monorepo, aplicações mínimas, workers, Docker Compose, validação de ambiente e health checks de infraestrutura. RAG, upload de documentos, agentes e avaliações ainda não foram implementados.

## Stack

- Frontend: React, Vite, TypeScript, Material UI, Zustand e TanStack Query
- Backend: NestJS, TypeScript, PostgreSQL e Prisma
- Workers: NestJS
- Filas: Redis, futuramente com BullMQ
- Vector database: Qdrant
- Object storage: MinIO
- LLM e embeddings locais: Ollama
- Monorepo: pnpm workspaces
- Infra local: Docker Compose

## Requisitos Locais

- Node.js 22 ou superior
- pnpm
- Docker
- Docker Compose

## Como Rodar Localmente

Instale as dependências:

```bash
pnpm install
```

Suba o ambiente completo:

```bash
docker compose -f infra/docker/docker-compose.yml up --build
```

Teste o health check da API:

```bash
curl http://localhost:3000/health
```

## URLs Locais

- Web: http://localhost:5173
- API: http://localhost:3000
- MinIO Console: http://localhost:9001
- Qdrant: http://localhost:6333
- Ollama: http://localhost:11434

Credenciais locais do MinIO:

- Usuário: `minio`
- Senha: `minio123`

## Modelos Ollama

Depois que o container do Ollama estiver rodando, baixe os modelos sugeridos:

```bash
docker exec -it aia-ollama ollama pull llama3.2
docker exec -it aia-ollama ollama pull embeddinggemma
```

## Milestone Atual

Milestone 1 - Local Foundation:

- monorepo com pnpm workspaces
- API NestJS com `/health`
- frontend React/Vite/MUI
- workers NestJS básicos
- Docker Compose com Postgres, Redis, Qdrant, MinIO e Ollama
- validação de variáveis de ambiente
- health checks de conectividade da API

## Próximos Milestones

- Milestone 2: criação de projetos, upload de documentos, armazenamento no MinIO, metadados no Postgres e enfileiramento no Redis
- Milestone 3: worker de ingestão com parsing, chunking, embeddings no Ollama e persistência vetorial no Qdrant
- Milestone 4: chat RAG básico
- Milestone 5: harness de avaliação com Promptfoo
- Milestone 6: análise multiagente
- Milestone 7: observabilidade
- Milestone 8: Kubernetes local com k3d, HPA e KEDA

## Limites Intencionais

Esta etapa não implementa RAG, embeddings, agentes, upload de documentos, autenticação, Kubernetes ou deploy de produção. A base foi preparada para esses temas sem antecipar complexidade.
