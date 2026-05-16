import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../shared/database/prisma.service";
import type { Document } from "../domain/document.entity";
import type { CreateDocumentInput, DocumentRepository } from "../domain/document.repository";

@Injectable()
export class PrismaDocumentRepository implements DocumentRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(input: CreateDocumentInput): Promise<Document> {
    return this.prisma.document.create({
      data: {
        id: input.id,
        projectId: input.projectId,
        originalName: input.originalName,
        mimeType: input.mimeType,
        sizeBytes: input.sizeBytes,
        storageBucket: input.storageBucket,
        storageKey: input.storageKey,
        status: input.status,
        ingestionJobId: input.ingestionJobId
      }
    });
  }

  async listByProject(projectId: string): Promise<Document[]> {
    return this.prisma.document.findMany({
      where: { projectId },
      orderBy: {
        createdAt: "desc"
      }
    });
  }

  async updateIngestionJobId(documentId: string, ingestionJobId: string): Promise<Document> {
    return this.prisma.document.update({
      where: { id: documentId },
      data: {
        ingestionJobId,
        status: "QUEUED"
      }
    });
  }
}
