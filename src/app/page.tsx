"use client";

import { useSyncExternalStore } from "react";
import ChaosButton from "./components/ChaosButton";
import ChaosEffects from "./components/ChaosEffects";
import Overlay from "./components/Overlay";
import StatusPanel from "./components/StatusPanel";

const subscribe = () => () => {};

export default function Home() {
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);

  if (!hydrated) return null;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white text-black">
      <Overlay />

      <ChaosEffects />

      <StatusPanel />

      <ChaosButton />
    </main>
  );
}