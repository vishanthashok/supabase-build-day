"use client";
import { useEffect, useState } from "react";

const LINES = [
  "The partners are deliberating...",
  "Checking your TAM...",
  "Your Mom is reading it...",
  "The Crypto Bro is minting a token...",
  "Running the numbers. Twice...",
  "Drafting the rejection email...",
];
const VCS = ["🧑‍💼", "🪙", "👩"];

export default function Deliberating() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % LINES.length), 1800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="fade-up flex flex-col items-center gap-5 py-8" aria-live="polite">
      <div className="flex gap-4">
        {VCS.map((e, n) => (
          <span
            key={e}
            className="vc-pulse flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-3xl"
            style={{ animationDelay: `${n * 0.4}s` }}
          >
            {e}
          </span>
        ))}
      </div>
      <p key={i} className="fade-up text-center text-lg font-bold text-ink/70">
        {LINES[i]}
      </p>
    </div>
  );
}
