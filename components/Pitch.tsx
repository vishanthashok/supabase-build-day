"use client";
import { useEffect, useState } from "react";
import { supabase, type Verdict } from "@/lib/supabase";
import VerdictCard from "./VerdictCard";
import ShareButton from "./ShareButton";
import Deliberating from "./Deliberating";

const EXAMPLES = [
  "Uber for walking",
  "LinkedIn but for dogs",
  "AI that writes your apology texts",
  "Airbnb for your couch, by the hour",
  "A smart fridge that judges your snacks",
  "Tinder for roommates who hate each other",
];

export default function Pitch() {
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Verdict | null>(null);
  const [ph, setPh] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setPh((i) => (i + 1) % EXAMPLES.length), 3000);
    return () => clearInterval(t);
  }, []);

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

  function again() {
    setResult(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const near = idea.length > 250;

  return (
    <section className="space-y-6">
      {!result && (
        <form onSubmit={submit} className="space-y-3">
          <div className="relative">
            <textarea
              value={idea}
              onChange={(e) => setIdea(e.target.value.slice(0, 280))}
              maxLength={280}
              rows={4}
              disabled={loading}
              aria-label="Your startup idea"
              placeholder={`${EXAMPLES[ph]}...`}
              className="block w-full resize-none rounded-3xl border border-white/10 bg-white/[0.04] p-5 pb-10 text-lg font-semibold leading-snug text-ink transition placeholder:text-ink/30 focus:border-dead/70 focus:outline-none focus:shadow-[0_0_0_4px_rgba(255,59,48,0.15),0_0_40px_rgba(255,59,48,0.25)] disabled:opacity-50 sm:text-xl"
            />
            <span
              className={`pointer-events-none absolute bottom-3 right-5 text-sm font-semibold tabular-nums ${
                near ? "text-dead" : "text-ink/40"
              }`}
            >
              {idea.length}/280
            </span>
          </div>
          <button
            type="submit"
            disabled={loading || !idea.trim()}
            className="shake-hover min-h-14 w-full rounded-3xl bg-dead px-6 py-4 text-2xl font-black uppercase tracking-wide text-white shadow-[0_10px_40px_rgba(255,59,48,0.35)] transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
          >
            {loading ? "Deliberating..." : "Pitch it"}
          </button>
        </form>
      )}

      {loading && <Deliberating />}
      {error && (
        <p role="alert" className="fade-up rounded-3xl border border-dead/40 bg-dead/10 p-4 text-center font-bold text-dead">
          {error}
        </p>
      )}
      {result && (
        <div className="space-y-3">
          <VerdictCard v={result} animate />
          <div className="grid gap-3 sm:grid-cols-2">
            <ShareButton id={result.id} />
            <button
              onClick={again}
              className="min-h-14 w-full rounded-3xl bg-dead px-6 py-3 text-lg font-black uppercase tracking-wide text-white transition hover:brightness-110"
            >
              Pitch another
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
