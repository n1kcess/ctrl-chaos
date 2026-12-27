"use client";

import { useSyncExternalStore } from "react";
import ChaosButton from "./components/ChaosButton";
import ChaosEffects from "./components/ChaosEffects";
import Overlay from "./components/Overlay";
import StatusPanel from "./components/StatusPanel";
import { useChaosStore } from "./store/chaos";

const subscribe = () => () => {};

export default function Home() {
  const choice = useChaosStore((state) => state.capsuleChoice);
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);

  if (!hydrated) return null;

  return (
    <main className={`flex min-h-screen flex-col items-center justify-center px-5 transition-colors duration-1000 ${choice === "red" ? "bg-[#16080d] text-red-50" : choice === "blue" ? "bg-[#eaf4ff] text-blue-950" : "bg-white text-black"}`}>
      <Overlay />

      <ChaosEffects />

      <StatusPanel />

      <ChaosButton />
    </main>
  );
}