"use client";
import { useState } from "react";

export default function ShareButton({ id }: { id: string }) {
  const [copied, setCopied] = useState(false);
  async function share() {
    const url = `${window.location.origin}/v/${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link:", url);
    }
  }
  return (
    <button
      onClick={share}
      className="w-full rounded-2xl border-2 border-white px-6 py-3 text-lg font-black uppercase tracking-wider hover:bg-white hover:text-black"
    >
      {copied ? "Link copied" : "Share verdict"}
    </button>
  );
}
