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

  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-3xl font-black sm:text-4xl">The Graveyard</h2>
        <span className="flex items-center gap-2 text-sm font-bold text-red-500">
          <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" /> LIVE
        </span>
      </div>
      <ul className="space-y-2">
        {rows.map((v) => {
          const dead = v.status === "DEAD";
          return (
            <li key={v.id} className={fresh.has(v.id) ? "slide-in" : ""}>
              <Link
                href={`/v/${v.id}`}
                className={`flex items-center gap-4 rounded-2xl border p-4 transition hover:border-white ${
                  dead ? "border-neutral-800 bg-neutral-900" : "border-green-700 bg-green-950/30"
                }`}
              >
                <span className="text-2xl">{dead ? "🪦" : "💰"}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold">{v.idea}</p>
                  <p className="truncate text-sm text-neutral-500">
                    {v.roasts?.[0]?.roast} · {ago(v.created_at)}
                  </p>
                </div>
                <span className={`text-2xl font-black ${dead ? "text-red-500" : "text-green-400"}`}>{v.score}</span>
              </Link>
            </li>
          );
        })}
        {rows.length === 0 && <li className="text-neutral-500">No bodies yet.</li>}
      </ul>
    </section>
  );
}
