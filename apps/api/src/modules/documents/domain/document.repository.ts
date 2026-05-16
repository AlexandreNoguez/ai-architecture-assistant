import type { Document } from "./document.entity";

export interface CreateDocumentInput {
  id: string;
  projectId: string;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  storageBucket: string;
  storageKey: string;
  status: "UPLOADED" | "QUEUED";
  ingestionJobId?: string;
}

export interface DocumentRepository {
  create(input: CreateDocumentInput): Promise<Document>;
  listByProject(projectId: string): Promise<Document[]>;
  updateIngestionJobId(documentId: string, ingestionJobId: string): Promise<Document>;
}

export const DOCUMENT_REPOSITORY = Symbol("DOCUMENT_REPOSITORY");
