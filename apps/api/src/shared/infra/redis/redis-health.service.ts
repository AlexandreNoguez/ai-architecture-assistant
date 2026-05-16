import { Injectable } from "@nestjs/common";
import Redis from "ioredis";
import { EnvService } from "../../config/env.service";
import { toHealthError } from "../health-error";
import type { DependencyHealth, DependencyHealthCheck } from "../../../modules/health/health.types";

@Injectable()
export class RedisHealthService implements DependencyHealthCheck {
  constructor(private readonly env: EnvService) {}

  async check(): Promise<DependencyHealth> {
    const redis = new Redis({
      host: this.env.redisHost,
      port: this.env.redisPort,
      connectTimeout: 1500,
      lazyConnect: true,
      maxRetriesPerRequest: 1,
      retryStrategy: () => null
    });
    redis.on("error", () => undefined);

    try {
      await redis.connect();
      await redis.ping();

      return { status: "ok" };
    } catch (error: unknown) {
      return {
        status: "error",
        message: toHealthError(error)
      };
    } finally {
      redis.disconnect();
    }
  }
}
