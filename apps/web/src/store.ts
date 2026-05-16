import { create } from "zustand";

interface AppState {
  apiBaseUrl: string;
  lastHealthCheckAt?: string;
  selectedProjectId?: string;
  setLastHealthCheckAt: (value: string) => void;
  setSelectedProjectId: (value: string | undefined) => void;
}

export const useAppStore = create<AppState>((set) => ({
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000",
  lastHealthCheckAt: undefined,
  selectedProjectId: undefined,
  setLastHealthCheckAt: (value: string) => set({ lastHealthCheckAt: value }),
  setSelectedProjectId: (value: string | undefined) => set({ selectedProjectId: value })
}));
