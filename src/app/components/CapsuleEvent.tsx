"use client";

import { useState } from "react";
import CapsuleScene from "./CapsuleScene";

export default function CapsuleEvent() {
  const [open, setOpen] = useState(true);

  if (!open) {
    return null;
  }

  return (
    <CapsuleScene
      onChoose={(choice) => {
        console.log("Capsule choice:", choice);
        setOpen(false);
      }}
    />
  );
}