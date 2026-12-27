import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CONFIG } from "../lib/config";

interface ChaosState {
  stability: number;
  clicks: number;
  resetVersion: number;
  capsuleChoice: "red" | "blue" | null;

  click: () => void;
  chooseCapsule: (choice: "red" | "blue") => void;
  reset: () => void;
}

export const useChaosStore = create<ChaosState>()(
  persist(
    (set) => ({
      stability: CONFIG.INITIAL_STABILITY,
      clicks: 0,
      resetVersion: 0,
      capsuleChoice: null,

      click: () =>
        set((state) => ({
          clicks: state.clicks + 1,
          stability: Math.max(0, state.stability - 1),
        })),

      chooseCapsule: (choice) => set({ capsuleChoice: choice }),

      reset: () =>
        set((state) => ({
          stability: CONFIG.INITIAL_STABILITY,
          clicks: 0,
          resetVersion: state.resetVersion + 1,
          capsuleChoice: null,
        })),
    }),
    {
      name: "chaos-save",
    }
  )
);