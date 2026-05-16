# Checklist de Desenvolvimento

Este checklist acompanha a evolução do AI Architecture Assistant por milestones.

Legenda:

- `[x]` concluído
- `[ ]` pendente
- `Em andamento` indica o foco atual

## Milestone 1 - Local Foundation

Status: Concluído

- [x] Criar monorepo com pnpm workspaces.
- [x] Criar aplicação web com React, Vite, TypeScript e Material UI.
- [x] Criar API base com NestJS.
- [x] Criar workers base com NestJS.
- [x] Criar pacotes compartilhados iniciais.
- [x] Criar Docker Compose local.
- [x] Adicionar Postgres, Redis, Qdrant, MinIO e Ollama.
- [x] Validar variáveis de ambiente no startup da API.
- [x] Expor `GET /health`.
- [x] Verificar conectividade da API com serviços de infraestrutura.
- [x] Garantir que workers iniciem sem processar jobs.

## Milestone 2 - Document Upload

Status: Concluído

- [x] Modelar projetos no banco de dados.
- [x] Modelar documentos no banco de dados.
- [x] Criar endpoint para criação de projetos.
- [x] Criar endpoint para listar projetos.
- [x] Criar endpoint para upload de documentos por projeto.
- [x] Salvar arquivos no MinIO.
- [x] Salvar metadados dos documentos no Postgres.
- [x] Enfileirar job de ingestão no Redis.
- [x] Atualizar frontend com criação de projeto e upload simples.
- [x] Atualizar documentação de uso local.
- [x] Validar build do monorepo.

## Milestone 3 - Ingestion Worker

Status: Pendente

- [ ] Implementar processamento real da fila de ingestão.
- [ ] Ler arquivos do MinIO.
- [ ] Implementar parsing inicial de documentos.
- [ ] Implementar chunking.
- [ ] Gerar embeddings com Ollama.
- [ ] Persistir vetores no Qdrant.
- [ ] Atualizar status dos documentos no Postgres.

## Milestone 4 - Basic RAG Chat

Status: Pendente

- [ ] Criar endpoint de perguntas.
- [ ] Gerar embedding da pergunta.
- [ ] Buscar contexto no Qdrant.
- [ ] Montar prompt com fontes.
- [ ] Gerar resposta usando Ollama.
- [ ] Retornar resposta com referências.

## Milestone 5 - Evaluation Harness

Status: Pendente

- [ ] Adicionar configuração do Promptfoo.
- [ ] Criar datasets iniciais.
- [ ] Criar assertions automatizadas.
- [ ] Executar avaliações locais.
- [ ] Gerar relatórios de avaliação.

## Milestone 6 - Multi-Agent Analysis

Status: Pendente

- [ ] Criar contratos de agentes.
- [ ] Implementar agente de arquitetura.
- [ ] Implementar agente backend.
- [ ] Implementar agente frontend.
- [ ] Implementar agente DevOps.
- [ ] Implementar agente de segurança.
- [ ] Implementar agente de testes.
- [ ] Gerar relatórios técnicos estruturados.

## Milestone 7 - Observability

Status: Pendente

- [ ] Adicionar OpenTelemetry.
- [ ] Adicionar métricas.
- [ ] Adicionar traces.
- [ ] Adicionar logs estruturados.
- [ ] Adicionar Prometheus.
- [ ] Adicionar Grafana.
- [ ] Adicionar Loki.
- [ ] Adicionar Tempo ou Jaeger.

## Milestone 8 - Local Kubernetes

Status: Pendente

- [ ] Criar ambiente k3d.
- [ ] Criar manifests Kubernetes.
- [ ] Configurar HPA para API.
- [ ] Configurar KEDA para workers.
- [ ] Adicionar testes de carga locais.
- [ ] Validar escalabilidade local.
