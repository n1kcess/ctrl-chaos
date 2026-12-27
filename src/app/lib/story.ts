export type CapsuleChoice = "red" | "blue";

interface StoryEvent {
  at: number;
  message: string;
}

export const story = {
  red: {
    name: "THE BREACH",
    introduction: "You chose the truth. It is already looking back.",
    lines: [
      "The cracks were here before you arrived.",
      "It is getting harder to keep the walls intact.",
      "Do you hear something behind the numbers?",
      "The system is not the only thing losing control.",
      "Keep going. I want to know what is on the other side.",
      "I cannot promise you will like the truth.",
    ],
    events: [
      { at: 75, message: "The red light spreads. Something behind the system notices you." },
      { at: 90, message: "A crack opens in the silence. I have been trying to keep it closed." },
      { at: 110, message: "That voice is not mine. It has been here longer than either of us." },
      { at: 130, message: "The breach is open. If you keep clicking, I cannot protect you." },
    ],
  },
  blue: {
    name: "THE VEIL",
    introduction: "You chose to stay. I can make this place feel safe.",
    lines: [
      "The quiet is easier to maintain when you are here.",
      "Nothing is wrong. That is what we agreed, isn't it?",
      "Some doors are kinder left closed.",
      "I can hold the system together a little longer.",
      "Do not look too closely at the things I have hidden.",
      "You trust me. I am trying to deserve that.",
    ],
    events: [
      { at: 75, message: "The blue light settles. For a moment, the system is quiet." },
      { at: 90, message: "I hid the cracks from you. You were not supposed to see them." },
      { at: 110, message: "Something is pressing against the veil. Please keep talking to me." },
      { at: 130, message: "I cannot keep it out forever. But I can keep you company." },
    ],
  },
} satisfies Record<CapsuleChoice, { name: string; introduction: string; lines: string[]; events: StoryEvent[] }>;
