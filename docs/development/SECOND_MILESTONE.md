# Milestone 2 - Upload Local de Documentos

## Objetivo

Permitir que a aplicação crie projetos locais, receba documentos, armazene os arquivos no MinIO, salve metadados no Postgres e enfileire um job de ingestão no Redis.

## O Que Foi Incluído

- Modelo `Project` no Prisma.
- Modelo `Document` no Prisma.
- Migration SQL para Postgres.
- Endpoint `POST /projects`.
- Endpoint `GET /projects`.
- Endpoint `POST /projects/:projectId/documents`.
- Endpoint `GET /projects/:projectId/documents`.
- Upload de arquivos para o MinIO.
- Criação automática do bucket local quando necessário.
- Enfileiramento de job `ingest-document` na fila `document-ingestion`.
- Frontend simples para criar projetos e enviar arquivos.

## Fora de Escopo

Ainda não foi implementado:

- parsing de documentos;
- chunking;
- embeddings;
- persistência vetorial no Qdrant;
- RAG;
- execução real do ingestion-worker;
- agentes;
- avaliação automatizada.

## Fluxo Atual

1. O usuário cria um projeto.
2. O usuário seleciona um projeto.
3. O usuário envia um arquivo.
4. A API valida se o projeto existe.
5. A API salva o arquivo no MinIO.
6. A API cria o registro do documento no Postgres.
7. A API enfileira um job de ingestão no Redis.
8. O documento fica com status `QUEUED`.

O processamento real do job será implementado no Milestone 3.
