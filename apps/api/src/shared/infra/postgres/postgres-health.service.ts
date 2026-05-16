import { Injectable } from "@nestjs/common";
import { Client } from "pg";
import { EnvService } from "../../config/env.service";
import { toHealthError } from "../health-error";
import type { DependencyHealth, DependencyHealthCheck } from "../../../modules/health/health.types";

@Injectable()
export class PostgresHealthService implements DependencyHealthCheck {
  constructor(private readonly env: EnvService) {}

  async check(): Promise<DependencyHealth> {
    const client = new Client({
      connectionString: this.env.databaseUrl,
      connectionTimeoutMillis: 1500
    });

    try {
      await client.connect();
      await client.query("SELECT 1");

      return { status: "ok" };
    } catch (error: unknown) {
      return {
        status: "error",
        message: toHealthError(error)
      };
    } finally {
      await client.end().catch(() => undefined);
    }
  }
}
