"use client";

interface CapsuleSceneProps {
  onChoose: (choice: "red" | "blue") => void;
}

export default function CapsuleScene({
  onChoose,
}: CapsuleSceneProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90">
      <div className="relative flex h-[80vh] w-full max-w-4xl flex-col items-center justify-center">
        <div className="mb-16 text-center text-white">
          <p className="text-sm uppercase tracking-[0.4em] text-gray-500">
            Choose
          </p>
        </div>

        <div className="flex items-center gap-16">
          <button
            onClick={() => onChoose("red")}
            className="flex h-24 w-16 items-center justify-center rounded-full bg-red-600 shadow-[0_0_40px_rgba(220,38,38,0.6)] transition hover:scale-110"
          >
            <span className="sr-only">Red</span>
          </button>

          <button
            onClick={() => onChoose("blue")}
            className="flex h-24 w-16 items-center justify-center rounded-full bg-blue-600 shadow-[0_0_40px_rgba(37,99,235,0.6)] transition hover:scale-110"
          >
            <span className="sr-only">Blue</span>
          </button>
        </div>
      </div>
    </div>
  );
}