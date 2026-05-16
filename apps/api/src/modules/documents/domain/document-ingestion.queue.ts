export interface DocumentIngestionJobPayload {
  documentId: string;
  projectId: string;
  storageBucket: string;
  storageKey: string;
}

export interface EnqueuedJob {
  id: string;
}

export interface DocumentIngestionQueue {
  enqueue(payload: DocumentIngestionJobPayload): Promise<EnqueuedJob>;
}

export const DOCUMENT_INGESTION_QUEUE = Symbol("DOCUMENT_INGESTION_QUEUE");
