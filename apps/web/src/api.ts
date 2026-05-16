export type DependencyState = "ok" | "error";

export interface DependencyHealth {
  status: DependencyState;
  message?: string;
}

export interface HealthResponse {
  status: DependencyState;
  service: string;
  dependencies: Record<string, DependencyState | DependencyHealth>;
}

export interface Project {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface DocumentMetadata {
  id: string;
  projectId: string;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  storageBucket: string;
  storageKey: string;
  status: "UPLOADED" | "QUEUED" | "INGESTING" | "INDEXED" | "FAILED";
  ingestionJobId: string | null;
  createdAt: string;
  updatedAt: string;
}

export async function fetchApiHealth(apiBaseUrl: string): Promise<HealthResponse> {
  const response = await fetch(`${apiBaseUrl}/health`);

  if (!response.ok) {
    throw new Error(`API returned HTTP ${response.status}`);
  }

  return response.json() as Promise<HealthResponse>;
}

export async function listProjects(apiBaseUrl: string): Promise<Project[]> {
  const response = await fetch(`${apiBaseUrl}/projects`);

  if (!response.ok) {
    throw new Error(`API returned HTTP ${response.status}`);
  }

  return response.json() as Promise<Project[]>;
}

export async function createProject(
  apiBaseUrl: string,
  input: { name: string; description?: string }
): Promise<Project> {
  const response = await fetch(`${apiBaseUrl}/projects`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(input)
  });

  if (!response.ok) {
    throw new Error(`API returned HTTP ${response.status}`);
  }

  return response.json() as Promise<Project>;
}

export async function listProjectDocuments(
  apiBaseUrl: string,
  projectId: string
): Promise<DocumentMetadata[]> {
  const response = await fetch(`${apiBaseUrl}/projects/${projectId}/documents`);

  if (!response.ok) {
    throw new Error(`API returned HTTP ${response.status}`);
  }

  return response.json() as Promise<DocumentMetadata[]>;
}

export async function uploadProjectDocument(
  apiBaseUrl: string,
  projectId: string,
  file: File
): Promise<DocumentMetadata> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${apiBaseUrl}/projects/${projectId}/documents`, {
    method: "POST",
    body: formData
  });

  if (!response.ok) {
    throw new Error(`API returned HTTP ${response.status}`);
  }

  return response.json() as Promise<DocumentMetadata>;
}
