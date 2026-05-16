import { Injectable } from "@nestjs/common";
import { Client } from "minio";
import { EnvService } from "../../config/env.service";
import { toHealthError } from "../health-error";
import type { DependencyHealth, DependencyHealthCheck } from "../../../modules/health/health.types";

@Injectable()
export class MinioHealthService implements DependencyHealthCheck {
  constructor(private readonly env: EnvService) {}

  async check(): Promise<DependencyHealth> {
    const client = new Client({
      endPoint: this.env.minioEndpoint,
      port: this.env.minioPort,
      useSSL: this.env.minioUseSsl,
      accessKey: this.env.minioAccessKey,
      secretKey: this.env.minioSecretKey
    });

    try {
      await client.listBuckets();

      return { status: "ok" };
    } catch (error: unknown) {
      return {
        status: "error",
        message: toHealthError(error)
      };
    }
  }
}
