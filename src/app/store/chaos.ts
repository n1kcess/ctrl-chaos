import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CONFIG } from "../lib/config";
import type { CapsuleChoice } from "../lib/story";

interface ChaosState {
  stability: number;
  clicks: number;
  resetVersion: number;
  capsuleChoice: CapsuleChoice | null;
  seenStoryEvents: number[];

  click: () => void;
  chooseCapsule: (choice: CapsuleChoice) => void;
  markStoryEvent: (at: number) => void;
  reset: () => void;
}

export const useChaosStore = create<ChaosState>()(
  persist(
    (set) => ({
      stability: CONFIG.INITIAL_STABILITY,
      clicks: 0,
      resetVersion: 0,
      capsuleChoice: null,
      seenStoryEvents: [],

      click: () =>
        set((state) => {
          const clicks = state.clicks + 1;
          const stabilityLoss = state.capsuleChoice === "red"
            ? 2
            : state.capsuleChoice === "blue" && clicks % 2 !== 0 ? 0 : 1;
          return { clicks, stability: Math.max(0, state.stability - stabilityLoss) };
        }),

      chooseCapsule: (choice) => set({ capsuleChoice: choice, seenStoryEvents: [] }),
      markStoryEvent: (at) => set((state) => ({
        seenStoryEvents: state.seenStoryEvents.includes(at) ? state.seenStoryEvents : [...state.seenStoryEvents, at],
      })),

      reset: () =>
        set((state) => ({
          stability: CONFIG.INITIAL_STABILITY,
          clicks: 0,
          resetVersion: state.resetVersion + 1,
          capsuleChoice: null,
          seenStoryEvents: [],
        })),
    }),
    {
      name: "chaos-save",
    }
  )
);