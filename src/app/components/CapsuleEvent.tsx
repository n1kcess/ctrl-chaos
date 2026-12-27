"use client";

import CapsuleScene from "./CapsuleScene";
import { useChaosStore } from "../store/chaos";

export default function CapsuleEvent() {
  const chooseCapsule = useChaosStore((state) => state.chooseCapsule);
  return <CapsuleScene onChoose={chooseCapsule} />;
}
