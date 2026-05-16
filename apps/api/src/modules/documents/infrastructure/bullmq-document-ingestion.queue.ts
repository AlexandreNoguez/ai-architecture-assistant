import { Injectable, OnModuleDestroy } from "@nestjs/common";
import { Queue } from "bullmq";
import { EnvService } from "../../../shared/config/env.service";
import type {
  DocumentIngestionJobPayload,
  DocumentIngestionQueue,
  EnqueuedJob
} from "../domain/document-ingestion.queue";

@Injectable()
export class BullMqDocumentIngestionQueue implements DocumentIngestionQueue, OnModuleDestroy {
  private readonly queue: Queue<DocumentIngestionJobPayload>;

  constructor(env: EnvService) {
    this.queue = new Queue<DocumentIngestionJobPayload>(env.ingestionQueueName, {
      connection: {
        host: env.redisHost,
        port: env.redisPort
      }
    });
  }

  async enqueue(payload: DocumentIngestionJobPayload): Promise<EnqueuedJob> {
    const job = await this.queue.add("ingest-document", payload, {
      attempts: 3,
      backoff: {
        type: "exponential",
        delay: 5000
      },
      removeOnComplete: 100,
      removeOnFail: 100
    });

    return {
      id: job.id ?? payload.documentId
    };
  }

  async onModuleDestroy(): Promise<void> {
    await this.queue.close();
  }
}
