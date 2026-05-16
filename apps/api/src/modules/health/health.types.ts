export type DependencyState = "ok" | "error";

export interface DependencyHealth {
  status: DependencyState;
  message?: string;
}

export interface DependencyHealthCheck {
  check(): Promise<DependencyHealth>;
}

export interface HealthResponse {
  status: DependencyState;
  service: "api";
  dependencies: Record<string, DependencyState | DependencyHealth>;
}
