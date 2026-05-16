import { Module } from "@nestjs/common";
import { HealthController } from "./health.controller";
import { HealthService } from "./health.service";
import { MinioHealthService } from "../../shared/infra/minio/minio-health.service";
import { OllamaHealthService } from "../../shared/infra/ollama/ollama-health.service";
import { PostgresHealthService } from "../../shared/infra/postgres/postgres-health.service";
import { QdrantHealthService } from "../../shared/infra/qdrant/qdrant-health.service";
import { RedisHealthService } from "../../shared/infra/redis/redis-health.service";

@Module({
  controllers: [HealthController],
  providers: [
    HealthService,
    PostgresHealthService,
    RedisHealthService,
    QdrantHealthService,
    MinioHealthService,
    OllamaHealthService
  ]
})
export class HealthModule {}
