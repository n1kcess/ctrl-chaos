"use client";

import { useOverlayStore } from "../store/overlay";
import { useChaosStore } from "../store/chaos";

export default function Overlay() {
  const text = useOverlayStore((state) => state.text);
  const choice = useChaosStore((state) => state.capsuleChoice);

  if (!text) return null;

  const colors = choice === "red"
    ? "bg-[#16080d]/95 text-red-50"
    : choice === "blue"
      ? "bg-blue-950/95 text-blue-50"
      : "bg-white/90 text-black";

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center px-6 text-center backdrop-blur-sm ${colors}`}>
      <p className="max-w-3xl animate-pulse text-2xl font-bold tracking-widest sm:text-3xl">
        {text}
      </p>
    </div>
  );
}
