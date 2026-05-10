"use client";

import { useEffect } from "react";

type DotKey = "close" | "minimize" | "maximize";

const content: Record<
  DotKey,
  { accent: string; title: string; message: string; quote: string; author: string }
> = {
  close: {
    accent: "#FF5F57",
    title: "Closing the tab?",
    message:
      "A bold move, but I am never out of the game.",
    quote:
      "My unmatched perspicacity coupled with my sheer indefatigability makes me a feared opponent in any realm of human endeavor.",
    author: "Emory Tate",
  },
  minimize: {
    accent: "#FFBD2E",
    title: "Going somewhere?",
    message:
      "But keep in mind — what's in front of you is so much more important than what's behind you. I'll be here when you're ready.",
    quote:
      "The windshield is bigger than the rearview mirror for a reason.",
    author: "Jelly Roll",
  },
  maximize: {
    accent: "#28C840",
    title: "Good instinct.",
    message:
      "Maximising? That's the move of someone who sees potential others miss. I don't just write code, I wire the circuits too. Give me a chance. I promise you won't have to explain this hire to anyone.",
    quote: "Everybody wants to know what I would do if I didn't win. I guess we'll never know.",
    author: "Kanye West",
  },
};

export default function DotModal({
  dotKey,
  onClose,
}: {
  dotKey: DotKey | null;
  onClose: () => void;
}) {
  // Close on Escape key
  useEffect(() => {
    if (!dotKey) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [dotKey, onClose]);

  if (!dotKey) return null;

  const { accent, title, message, quote, author } = content[dotKey];

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Card — stop propagation so clicking inside doesn't close */}
      <div
        className="relative w-full max-w-md bg-[#111111] rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Coloured top accent bar */}
        <div className="h-1 w-full" style={{ backgroundColor: accent }} />

        <div className="p-8">
          {/* Dot indicator */}
          <span
            className="inline-block w-3 h-3 rounded-full mb-5"
            style={{ backgroundColor: accent }}
          />

          {/* Title */}
          <h2 className="text-white text-xl font-bold mb-3">{title}</h2>

          {/* Personal message */}
          <p className="text-[#9ca3af] text-sm leading-relaxed mb-6">{message}</p>

          {/* Quote block */}
          <blockquote className="border-l-2 pl-4" style={{ borderColor: accent }}>
            <p className="text-[#ededed] text-sm italic leading-relaxed mb-1">
              &ldquo;{quote}&rdquo;
            </p>
            <cite className="text-xs font-mono not-italic" style={{ color: accent }}>
              — {author}
            </cite>
          </blockquote>

          {/* Dismiss button */}
          <button
            onClick={onClose}
            className="mt-8 w-full py-2.5 rounded-lg text-sm font-semibold text-black transition-colors"
            style={{ backgroundColor: accent }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
