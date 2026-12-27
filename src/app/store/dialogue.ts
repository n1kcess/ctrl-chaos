import { create } from "zustand";
import { phases } from "../lib/phases";
import { random } from "../lib/random";
import { story, type CapsuleChoice } from "../lib/story";

interface DialogueState {
  current: string;
  last: string;

  setRandomMessage: (clicks: number, choice?: CapsuleChoice | null) => void;
  setMessage: (message: string) => void;
  reset: () => void;
}

export const useDialogueStore = create<DialogueState>((set, get) => ({
  current: "A very ordinary button",
  last: "",

  setRandomMessage: (clicks, choice) => {
    const phase =
      phases.find(
        (phase) =>
          clicks >= phase.min &&
          clicks <= phase.max
      ) ?? phases[0];

    const messages = choice ? story[choice].lines : phase.messages;
    let message = random(messages);

    while (
      messages.length > 1 &&
      message === get().last
    ) {
      message = random(messages);
    }

    set({
      current: message,
      last: message,
    });
  },

  setMessage: (message) =>
    set({
      current: message,
      last: message,
    }),

  reset: () =>
    set({
      current: "A very ordinary button",
      last: "",
    }),
}));