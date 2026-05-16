import { Injectable } from "@nestjs/common";
import { EnvService } from "../../config/env.service";
import { toHealthError } from "../health-error";
import type { DependencyHealth, DependencyHealthCheck } from "../../../modules/health/health.types";

@Injectable()
export class OllamaHealthService implements DependencyHealthCheck {
  constructor(private readonly env: EnvService) {}

  async check(): Promise<DependencyHealth> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 1500);

    try {
      const response = await fetch(`${this.env.ollamaBaseUrl}/api/tags`, {
        signal: controller.signal
      });

      if (!response.ok) {
        return {
          status: "error",
          message: `Ollama returned HTTP ${response.status}`
        };
      }

      return { status: "ok" };
    } catch (error: unknown) {
      return {
        status: "error",
        message: toHealthError(error)
      };
    } finally {
      clearTimeout(timeout);
    }
  }
}
