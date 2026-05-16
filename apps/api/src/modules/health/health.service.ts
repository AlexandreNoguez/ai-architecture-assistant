import { Injectable } from "@nestjs/common";
import { MinioHealthService } from "../../shared/infra/minio/minio-health.service";
import { OllamaHealthService } from "../../shared/infra/ollama/ollama-health.service";
import { PostgresHealthService } from "../../shared/infra/postgres/postgres-health.service";
import { QdrantHealthService } from "../../shared/infra/qdrant/qdrant-health.service";
import { RedisHealthService } from "../../shared/infra/redis/redis-health.service";
import type { DependencyHealth, HealthResponse } from "./health.types";

@Injectable()
export class HealthService {
  constructor(
    private readonly postgres: PostgresHealthService,
    private readonly redis: RedisHealthService,
    private readonly qdrant: QdrantHealthService,
    private readonly minio: MinioHealthService,
    private readonly ollama: OllamaHealthService
  ) {}

  async getHealth(): Promise<HealthResponse> {
    const dependencyChecks = {
      postgres: this.postgres.check(),
      redis: this.redis.check(),
      qdrant: this.qdrant.check(),
      minio: this.minio.check(),
      ollama: this.ollama.check()
    };

    const entries = await Promise.all(
      Object.entries(dependencyChecks).map(async ([name, check]) => {
        const result = await check;
        return [name, this.formatDependency(result)] as const;
      })
    );

    const dependencies = Object.fromEntries(entries);
    const hasError = entries.some(([, value]) => typeof value !== "string" && value.status === "error");

    return {
      status: hasError ? "error" : "ok",
      service: "api",
      dependencies
    };
  }

  private formatDependency(result: DependencyHealth): "ok" | DependencyHealth {
    if (result.status === "ok") {
      return "ok";
    }

    return result;
  }
}
