"use client";

import CapsuleScene from "./CapsuleScene";
import { useChaosStore } from "../store/chaos";
import { useDialogueStore } from "../store/dialogue";
import { story } from "../lib/story";

export default function CapsuleEvent() {
  const chooseCapsule = useChaosStore((state) => state.chooseCapsule);
  return <CapsuleScene onChoose={(choice) => {
    chooseCapsule(choice);
    useDialogueStore.getState().setMessage(story[choice].introduction);
  }} />;
}
