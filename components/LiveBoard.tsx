"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase, type Verdict } from "@/lib/supabase";

type Props = {
  initialTop: Verdict[];
  initialBottom: Verdict[];
  initialLatest: Verdict[];
  initialTotal: number;
  initialDead: number;
};

const byScoreDesc = (a: Verdict, b: Verdict) => b.score - a.score || a.created_at.localeCompare(b.created_at);
const byScoreAsc = (a: Verdict, b: Verdict) => a.score - b.score || a.created_at.localeCompare(b.created_at);

function ago(ts: string) {
  const s = Math.max(0, Math.floor((Date.now() - new Date(ts).getTime()) / 1000));
  if (s < 60) return `${s}s ago`;
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
}

const MEDALS = ["🥇", "🥈", "🥉"];

function Rank({ rows, good, fresh }: { rows: Verdict[]; good: boolean; fresh: Set<string> }) {
  return (
    <ol className="space-y-2">
      {rows.map((v, i) => (
        <li key={v.id} className={`rounded-2xl ${fresh.has(v.id) ? "slide-in" : ""}`}>
          <Link
            href={`/v/${v.id}`}
            className={`flex min-h-14 min-w-0 items-center gap-3 rounded-2xl border px-4 py-3 ${
              i === 0
                ? good
                  ? "border-funded/60 bg-funded/10"
                  : "border-dead/60 bg-dead/10"
                : "border-white/[0.07] bg-white/[0.03]"
            }`}
          >
            <span className="w-9 shrink-0 text-center text-2xl font-black tabular-nums text-ink/40">
              {MEDALS[i] ?? i + 1}
            </span>
            <span className="min-w-0 flex-1 truncate text-lg font-bold lg:text-xl" title={v.idea}>
              {v.idea}
            </span>
            <span
              className={`shrink-0 text-3xl font-black tabular-nums lg:text-4xl ${good ? "text-funded" : "text-dead"}`}
            >
              {v.score}
            </span>
          </Link>
        </li>
      ))}
      {rows.length === 0 && <li className="px-2 text-ink/40">Nothing yet. Go pitch.</li>}
    </ol>
  );
}

export default function LiveBoard({ initialTop, initialBottom, initialLatest, initialTotal, initialDead }: Props) {
  const [top, setTop] = useState(initialTop);
  const [bottom, setBottom] = useState(initialBottom);
  const [latest, setLatest] = useState(initialLatest);
  const [total, setTotal] = useState(initialTotal);
  const [dead, setDead] = useState(initialDead);
  const [fresh, setFresh] = useState<Set<string>>(new Set());
  const [, tick] = useState(0);
  const [host, setHost] = useState("");

  useEffect(() => {
    const channel = supabase
      .channel("live-leaderboard")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "verdicts" }, (payload) => {
        const v = payload.new as Verdict;
        setLatest((p) => (p.some((x) => x.id === v.id) ? p : [v, ...p].slice(0, 8)));
        setTop((p) => (p.some((x) => x.id === v.id) ? p : [...p, v].sort(byScoreDesc).slice(0, 10)));
        setBottom((p) => (p.some((x) => x.id === v.id) ? p : [...p, v].sort(byScoreAsc).slice(0, 10)));
        setTotal((n) => n + 1);
        if (v.status === "DEAD") setDead((n) => n + 1);
        setFresh((s) => new Set(s).add(v.id));
      })
      .subscribe();
    setHost(window.location.host);
    const t = setInterval(() => tick((n) => n + 1), 5000);
    return () => {
      supabase.removeChannel(channel);
      clearInterval(t);
    };
  }, []);

  const killRate = total ? Math.round((dead / total) * 100) : 0;
  const survivors = total - dead;

  return (
    <main className="mx-auto min-h-screen max-w-[1400px] px-5 py-8 lg:px-10 lg:py-10">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link href="/" className="text-4xl font-black uppercase leading-none tracking-tighter lg:text-6xl">
            💀 Kill My <span className="text-dead">Idea</span>
          </Link>
          <p className="mt-2 text-lg font-semibold text-ink/50 lg:text-xl">Hackathon Live Leaderboard</p>
        </div>
        <span className="flex items-center gap-2 rounded-full border border-dead/40 bg-dead/10 px-4 py-2 text-sm font-black tracking-widest text-dead">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-dead opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-dead" />
          </span>
          LIVE
        </span>
      </header>

      <section className="mb-8 grid grid-cols-3 gap-3 lg:gap-5">
        {[
          { label: "Ideas pitched", value: total, cls: "text-ink" },
          { label: "Kill rate", value: `${killRate}%`, cls: "text-dead" },
          { label: "Survivors", value: survivors, cls: "text-funded" },
        ].map((s) => (
          <div key={s.label} className="rounded-3xl border border-white/[0.07] bg-white/[0.03] p-4 text-center lg:p-6">
            <div key={String(s.value)} className={`fade-up text-4xl font-black tabular-nums lg:text-7xl ${s.cls}`}>
              {s.value}
            </div>
            <div className="mt-1 text-xs font-bold uppercase tracking-wider text-ink/50 lg:text-sm">{s.label}</div>
          </div>
        ))}
      </section>

      <div className="grid gap-6 lg:grid-cols-[1fr_1fr_0.8fr]">
        <section className="min-w-0">
          <h2 className="mb-4 text-2xl font-black uppercase tracking-wide text-funded lg:text-3xl">Top Ideas 💰</h2>
          <Rank rows={top} good fresh={fresh} />
        </section>
        <section className="min-w-0">
          <h2 className="mb-4 text-2xl font-black uppercase tracking-wide text-dead lg:text-3xl">Most Brutal Deaths 🪦</h2>
          <Rank rows={bottom} good={false} fresh={fresh} />
        </section>
        <section className="min-w-0">
          <h2 className="mb-4 text-2xl font-black uppercase tracking-wide lg:text-3xl">Just In</h2>
          <ul className="space-y-2">
            {latest.map((v) => {
              const isDead = v.status === "DEAD";
              return (
                <li key={v.id} className={`rounded-2xl ${fresh.has(v.id) ? "slide-in" : ""}`}>
                  <Link
                    href={`/v/${v.id}`}
                    className="block rounded-2xl border border-white/[0.07] bg-white/[0.03] px-4 py-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="text-xl">{isDead ? "🪦" : "💰"}</span>
                      <span className="min-w-0 flex-1 truncate font-bold">{v.idea}</span>
                      <span className={`shrink-0 text-xl font-black tabular-nums ${isDead ? "text-dead" : "text-funded"}`}>
                        {v.score}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm text-ink/60 [overflow-wrap:anywhere]">
                      {v.roasts?.[0]?.roast}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-ink/30">{ago(v.created_at)}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <footer className="mt-10 text-center text-base font-bold text-ink/40 lg:text-lg">
        Pitch yours at <span className="text-ink">{host}</span>
      </footer>
    </main>
  );
}
