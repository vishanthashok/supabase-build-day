"use client";
import { useState } from "react";

export default function ShareButton({ id }: { id: string }) {
  const [toast, setToast] = useState(0);
  async function share() {
    const url = `${window.location.origin}/v/${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setToast((t) => t + 1);
    } catch {
      window.prompt("Copy this link:", url);
    }
  }
  return (
    <>
      <button
        onClick={share}
        className="min-h-14 w-full rounded-3xl border-2 border-ink/80 px-6 py-3 text-lg font-black uppercase tracking-wide transition hover:bg-ink hover:text-black"
      >
        Share verdict
      </button>
      {toast > 0 && (
        <div
          key={toast}
          role="status"
          className="toast fixed bottom-6 left-1/2 z-50 rounded-full bg-ink px-5 py-3 font-bold text-black shadow-xl"
        >
          Copied ✓ Link is on your clipboard
        </div>
      )}
    </>
  );
}
