import { create } from "zustand";

interface AppState {
  apiBaseUrl: string;
  lastHealthCheckAt?: string;
  setLastHealthCheckAt: (value: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000",
  lastHealthCheckAt: undefined,
  setLastHealthCheckAt: (value: string) => set({ lastHealthCheckAt: value })
}));
