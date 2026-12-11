"use client";
import { useState } from "react";
import { supabase, type Verdict } from "@/lib/supabase";
import VerdictCard from "./VerdictCard";
import ShareButton from "./ShareButton";

export default function Pitch() {
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Verdict | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = idea.trim();
    if (!text || loading) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const { data, error } = await supabase.functions.invoke("judge", { body: { idea: text } });
      if (error) {
        let msg = "Something broke. Try again.";
        try {
          const body = await (error as { context?: Response }).context?.json();
          if (body?.error) msg = body.error;
        } catch {}
        throw new Error(msg);
      }
      if (!data?.id) throw new Error("The partners mumbled. Try again.");
      setResult(data as Verdict);
      setIdea("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something broke. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="space-y-6">
      <form onSubmit={submit} className="space-y-3">
        <textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value.slice(0, 280))}
          maxLength={280}
          rows={4}
          disabled={loading}
          placeholder="Uber for walking..."
          className="w-full resize-none rounded-2xl border-2 border-neutral-700 bg-neutral-900 p-4 text-xl font-semibold placeholder:text-neutral-600 focus:border-red-500 focus:outline-none disabled:opacity-60"
        />
        <div className="flex items-center justify-between text-sm text-neutral-500">
          <span>{idea.length}/280</span>
        </div>
        <button
          type="submit"
          disabled={loading || !idea.trim()}
          className="w-full rounded-2xl bg-red-600 px-6 py-4 text-2xl font-black uppercase tracking-wider text-white transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Deliberating..." : "Pitch it"}
        </button>
      </form>

      {loading && (
        <p className="animate-pulse text-center text-xl font-bold text-neutral-400">
          The partners are deliberating...
        </p>
      )}
      {error && (
        <p className="rounded-2xl border-2 border-red-800 bg-red-950/50 p-4 text-center font-bold text-red-300">
          {error}
        </p>
      )}
      {result && (
        <div className="space-y-3">
          <VerdictCard v={result} animate />
          <ShareButton id={result.id} />
        </div>
      )}
    </section>
  );
}
