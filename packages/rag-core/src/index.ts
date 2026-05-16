export interface VectorStore {
  healthCheck(): Promise<void>;
}

export interface ObjectStorage {
  healthCheck(): Promise<void>;
}
