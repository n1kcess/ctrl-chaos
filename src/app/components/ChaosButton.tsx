"use client";

import { useChaosStore } from "../store/chaos";
import { useDialogueStore } from "../store/dialogue";

export default function ChaosButton() {
  const { click, capsuleChoice } = useChaosStore();

  return (
    <button
      id="chaos-button"
      onClick={() => {
        click();
        useDialogueStore.getState().setRandomMessage(useChaosStore.getState().clicks, capsuleChoice);
      }}
      className={`rounded-lg border px-8 py-4 text-xl transition-all duration-200 ${capsuleChoice === "red" ? "border-red-300 text-red-100 hover:bg-red-100 hover:text-red-950" : capsuleChoice === "blue" ? "border-blue-700 text-blue-950 hover:bg-blue-900 hover:text-white" : "border-black hover:bg-black hover:text-white"}`}
    >
      {"DON'T CLICK"}
    </button>
  );
}