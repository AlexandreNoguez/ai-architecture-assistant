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

export async function fetchApiHealth(apiBaseUrl: string): Promise<HealthResponse> {
  const response = await fetch(`${apiBaseUrl}/health`);

  if (!response.ok) {
    throw new Error(`API returned HTTP ${response.status}`);
  }

  return response.json() as Promise<HealthResponse>;
}
