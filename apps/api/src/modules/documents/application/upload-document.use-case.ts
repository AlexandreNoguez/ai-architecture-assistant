import { BadRequestException, Inject, Injectable, NotFoundException } from "@nestjs/common";
import { randomUUID } from "node:crypto";
import {
  DOCUMENT_INGESTION_QUEUE,
  type DocumentIngestionQueue
} from "../domain/document-ingestion.queue";
import { DOCUMENT_REPOSITORY, type DocumentRepository } from "../domain/document.repository";
import { OBJECT_STORAGE, type ObjectStoragePort } from "../domain/object-storage.port";
import { PROJECT_REPOSITORY, type ProjectRepository } from "../../projects/domain/project.repository";
import { EnvService } from "../../../shared/config/env.service";
import type { Document } from "../domain/document.entity";

export interface UploadDocumentUseCaseInput {
  projectId: string;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  buffer: Buffer;
}

@Injectable()
export class UploadDocumentUseCase {
  constructor(
    @Inject(PROJECT_REPOSITORY)
    private readonly projectRepository: ProjectRepository,
    @Inject(DOCUMENT_REPOSITORY)
    private readonly documentRepository: DocumentRepository,
    @Inject(OBJECT_STORAGE)
    private readonly objectStorage: ObjectStoragePort,
    @Inject(DOCUMENT_INGESTION_QUEUE)
    private readonly ingestionQueue: DocumentIngestionQueue,
    private readonly env: EnvService
  ) {}

  async execute(input: UploadDocumentUseCaseInput): Promise<Document> {
    if (!input.buffer || input.sizeBytes <= 0) {
      throw new BadRequestException("Document file is required.");
    }

    const project = await this.projectRepository.findById(input.projectId);

    if (!project) {
      throw new NotFoundException("Project not found.");
    }

    const documentId = randomUUID();
    const storageKey = this.buildStorageKey(input.projectId, documentId, input.originalName);

    await this.objectStorage.putObject({
      bucket: this.env.minioBucket,
      key: storageKey,
      body: input.buffer,
      contentType: input.mimeType
    });

    await this.documentRepository.create({
      id: documentId,
      projectId: input.projectId,
      originalName: input.originalName,
      mimeType: input.mimeType,
      sizeBytes: input.sizeBytes,
      storageBucket: this.env.minioBucket,
      storageKey,
      status: "UPLOADED"
    });

    const job = await this.ingestionQueue.enqueue({
      documentId,
      projectId: input.projectId,
      storageBucket: this.env.minioBucket,
      storageKey
    });

    return this.documentRepository.updateIngestionJobId(documentId, job.id);
  }

  private buildStorageKey(projectId: string, documentId: string, originalName: string): string {
    const safeName = originalName.replace(/[^a-zA-Z0-9._-]/g, "_") || "document";

    return `projects/${projectId}/documents/${documentId}/${safeName}`;
  }
}
