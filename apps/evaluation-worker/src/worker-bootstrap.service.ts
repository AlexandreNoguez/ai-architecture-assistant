import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import Redis from "ioredis";
import { WorkerEnvService } from "./worker-env.service";

@Injectable()
export class WorkerBootstrapService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(WorkerBootstrapService.name);
  private redis?: Redis;

  constructor(private readonly env: WorkerEnvService) {}

  async onModuleInit(): Promise<void> {
    this.redis = new Redis({
      host: this.env.redisHost,
      port: this.env.redisPort,
      connectTimeout: 1500,
      maxRetriesPerRequest: 1,
      retryStrategy: () => null
    });

    await this.redis.ping();

    this.logger.log("evaluation-worker connected to Redis");
    this.logger.log("evaluation-worker started");
  }

  async onModuleDestroy(): Promise<void> {
    this.redis?.disconnect();
  }
}
