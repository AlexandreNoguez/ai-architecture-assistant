import { Injectable } from "@nestjs/common";
import { QdrantClient } from "@qdrant/js-client-rest";
import { EnvService } from "../../config/env.service";
import { toHealthError } from "../health-error";
import type { DependencyHealth, DependencyHealthCheck } from "../../../modules/health/health.types";

@Injectable()
export class QdrantHealthService implements DependencyHealthCheck {
  constructor(private readonly env: EnvService) {}

  async check(): Promise<DependencyHealth> {
    const client = new QdrantClient({
      url: this.env.qdrantUrl,
      timeout: 1500,
      checkCompatibility: false
    });

    try {
      await client.getCollections();

      return { status: "ok" };
    } catch (error: unknown) {
      return {
        status: "error",
        message: toHealthError(error)
      };
    }
  }
}
