import { Injectable } from "@nestjs/common";
import { z } from "zod";

const workerEnvSchema = z.object({
  REDIS_HOST: z.string().min(1),
  REDIS_PORT: z.coerce.number().int().positive().default(6379)
});

type WorkerEnv = z.infer<typeof workerEnvSchema>;

@Injectable()
export class WorkerEnvService {
  private readonly config: WorkerEnv;

  constructor() {
    const parsed = workerEnvSchema.safeParse(process.env);

    if (!parsed.success) {
      const errors = parsed.error.issues
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join("; ");

      throw new Error(`Invalid evaluation-worker environment: ${errors}`);
    }

    this.config = parsed.data;
  }

  get redisHost(): string {
    return this.config.REDIS_HOST;
  }

  get redisPort(): number {
    return this.config.REDIS_PORT;
  }
}
