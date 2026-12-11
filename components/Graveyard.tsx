"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase, type Verdict } from "@/lib/supabase";

function ago(ts: string) {
  const s = Math.max(0, Math.floor((Date.now() - new Date(ts).getTime()) / 1000));
  if (s < 60) return `${s}s ago`;
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
}

export default function Graveyard({ initial }: { initial: Verdict[] }) {
  const [rows, setRows] = useState<Verdict[]>(initial);
  const [fresh, setFresh] = useState<Set<string>>(new Set());

  useEffect(() => {
    const channel = supabase
      .channel("graveyard")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "verdicts" }, (payload) => {
        const v = payload.new as Verdict;
        setRows((prev) => (prev.some((p) => p.id === v.id) ? prev : [v, ...prev].slice(0, 30)));
        setFresh((prev) => new Set(prev).add(v.id));
      })
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const [, tick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => tick((n) => n + 1), 10000);
    return () => clearInterval(t);
  }, []);

  return (
    <section>
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="text-3xl font-black tracking-tight sm:text-4xl">The Graveyard</h2>
        <span className="flex items-center gap-2 rounded-full border border-dead/40 bg-dead/10 px-3 py-1 text-xs font-black tracking-widest text-dead">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-dead opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-dead" />
          </span>
          LIVE
        </span>
      </div>
      <ul className="space-y-2">
        {rows.map((v) => {
          const dead = v.status === "DEAD";
          return (
            <li key={v.id} className={`rounded-2xl ${fresh.has(v.id) ? "slide-in" : ""}`}>
              <Link
                href={`/v/${v.id}`}
                className="flex min-h-14 items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] px-4 py-3 transition hover:border-white/25 hover:bg-white/[0.06]"
              >
                <span className="text-2xl" aria-hidden>{dead ? "🪦" : "💰"}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold">{v.idea}</p>
                  <p className="text-xs font-semibold text-ink/40">{ago(v.created_at)}</p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-base font-black tabular-nums ${
                    dead ? "bg-dead/15 text-dead" : "bg-funded/15 text-funded"
                  }`}
                >
                  {v.score}
                </span>
              </Link>
            </li>
          );
        })}
        {rows.length === 0 && <li className="text-ink/40">No bodies yet.</li>}
      </ul>
    </section>
  );
}
