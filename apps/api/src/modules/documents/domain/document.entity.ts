export type DocumentStatus = "UPLOADED" | "QUEUED" | "INGESTING" | "INDEXED" | "FAILED";

export interface Document {
  id: string;
  projectId: string;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  storageBucket: string;
  storageKey: string;
  status: DocumentStatus;
  ingestionJobId: string | null;
  createdAt: Date;
  updatedAt: Date;
}
