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
