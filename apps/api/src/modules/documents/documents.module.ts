import { Module } from "@nestjs/common";
import { ProjectsModule } from "../projects/projects.module";
import { ListProjectDocumentsUseCase } from "./application/list-project-documents.use-case";
import { UploadDocumentUseCase } from "./application/upload-document.use-case";
import { DOCUMENT_INGESTION_QUEUE } from "./domain/document-ingestion.queue";
import { DOCUMENT_REPOSITORY } from "./domain/document.repository";
import { OBJECT_STORAGE } from "./domain/object-storage.port";
import { BullMqDocumentIngestionQueue } from "./infrastructure/bullmq-document-ingestion.queue";
import { MinioObjectStorageService } from "./infrastructure/minio-object-storage.service";
import { PrismaDocumentRepository } from "./infrastructure/prisma-document.repository";
import { DocumentsController } from "./presentation/documents.controller";

@Module({
  imports: [ProjectsModule],
  controllers: [DocumentsController],
  providers: [
    ListProjectDocumentsUseCase,
    UploadDocumentUseCase,
    PrismaDocumentRepository,
    MinioObjectStorageService,
    BullMqDocumentIngestionQueue,
    {
      provide: DOCUMENT_REPOSITORY,
      useExisting: PrismaDocumentRepository
    },
    {
      provide: OBJECT_STORAGE,
      useExisting: MinioObjectStorageService
    },
    {
      provide: DOCUMENT_INGESTION_QUEUE,
      useExisting: BullMqDocumentIngestionQueue
    }
  ]
})
export class DocumentsModule {}
