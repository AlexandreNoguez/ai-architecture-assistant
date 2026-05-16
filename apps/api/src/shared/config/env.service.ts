import { Inject, Injectable } from "@nestjs/common";
import { ENV_CONFIG } from "./env.constants";
import type { EnvConfig } from "./env.schema";

@Injectable()
export class EnvService {
  constructor(@Inject(ENV_CONFIG) private readonly config: EnvConfig) {}

  get nodeEnv(): EnvConfig["NODE_ENV"] {
    return this.config.NODE_ENV;
  }

  get port(): number {
    return this.config.PORT;
  }

  get databaseUrl(): string {
    return this.config.DATABASE_URL;
  }

  get redisHost(): string {
    return this.config.REDIS_HOST;
  }

  get redisPort(): number {
    return this.config.REDIS_PORT;
  }

  get qdrantUrl(): string {
    return this.config.QDRANT_URL;
  }

  get ollamaBaseUrl(): string {
    return this.config.OLLAMA_BASE_URL;
  }

  get minioEndpoint(): string {
    return this.config.MINIO_ENDPOINT;
  }

  get minioPort(): number {
    return this.config.MINIO_PORT;
  }

  get minioAccessKey(): string {
    return this.config.MINIO_ACCESS_KEY;
  }

  get minioSecretKey(): string {
    return this.config.MINIO_SECRET_KEY;
  }

  get minioBucket(): string {
    return this.config.MINIO_BUCKET;
  }

  get minioUseSsl(): boolean {
    return this.config.MINIO_USE_SSL;
  }

  get ingestionQueueName(): string {
    return this.config.INGESTION_QUEUE_NAME;
  }
}
