"use client";
import { useEffect, useState } from "react";
import type { Verdict } from "@/lib/supabase";

const EMOJI: Record<string, string> = {
  "The Tier-1 Partner": "🧑‍💼",
  "The Crypto Bro": "🪙",
  "Your Mom": "👩",
};

function useCountUp(target: number, run: boolean) {
  const [n, setN] = useState(run ? 0 : target);
  useEffect(() => {
    if (!run) return setN(target);
    let raf = 0;
    const start = performance.now();
    const dur = 1100;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, run]);
  return n;
}

export default function VerdictCard({ v, animate = false }: { v: Verdict; animate?: boolean }) {
  const dead = v.status === "DEAD";
  const score = useCountUp(v.score, animate);

  useEffect(() => {
    if (!animate || dead) return;
    import("canvas-confetti").then(({ default: confetti }) => {
      const colors = ["#30D158", "#F5F5F0", "#FFD60A"];
      confetti({ particleCount: 140, spread: 80, origin: { y: 0.4 }, colors });
      setTimeout(() => confetti({ particleCount: 80, spread: 120, origin: { y: 0.35 }, colors }), 300);
    });
  }, [animate, dead]);

  const accent = dead ? "text-dead" : "text-funded";

  return (
    <div
      className={`${animate ? "rise" : ""} relative overflow-hidden rounded-[2rem] border p-6 sm:p-8 ${
        dead
          ? "border-white/10 bg-gradient-to-b from-neutral-900 to-black"
          : "border-funded/50 bg-gradient-to-b from-funded/15 to-black shadow-[0_0_60px_rgba(48,209,88,0.15)]"
      }`}
    >
      <div className="flex flex-col items-center text-center">
        <div className="relative mb-5 flex h-44 items-end justify-center">
          {dead ? (
            <>
              <div className="flex h-44 w-36 flex-col items-center justify-center rounded-t-full border-4 border-neutral-600 bg-gradient-to-b from-neutral-700 to-neutral-800 shadow-[inset_0_-8px_20px_rgba(0,0,0,0.5)]">
                <span className="text-4xl font-black tracking-[0.2em] text-neutral-300">RIP</span>
                <span className="mt-2 text-xs font-bold uppercase tracking-widest text-neutral-400">
                  {new Date(v.created_at).getFullYear()}
                </span>
              </div>
              <span
                className={`${animate ? "slam" : "-rotate-[14deg]"} absolute top-14 rounded-lg border-4 border-dead bg-black/60 px-3 py-1 text-3xl font-black tracking-widest text-dead`}
              >
                DEAD
              </span>
            </>
          ) : (
            <span
              className={`${animate ? "slam" : "-rotate-[14deg]"} self-center rounded-xl border-[5px] border-funded px-6 py-2 text-5xl font-black tracking-widest text-funded sm:text-6xl`}
            >
              FUNDED
            </span>
          )}
        </div>
        <p className="w-full min-w-0 max-w-xl break-words [overflow-wrap:anywhere] text-xl font-extrabold leading-snug sm:text-2xl">&ldquo;{v.idea}&rdquo;</p>
        <div className="mt-4 flex items-baseline gap-1">
          <span className={`text-8xl font-black tabular-nums tracking-tighter ${accent}`}>{score}</span>
          <span className="text-xl font-bold text-ink/40">/100</span>
        </div>
      </div>
      <ul className="mt-6 space-y-3">
        {v.roasts.map((r, i) => (
          <li
            key={r.vc_name}
            className={`${animate ? "fade-up" : ""} flex gap-3 rounded-2xl border border-white/5 bg-white/[0.04] p-4`}
            style={animate ? { animationDelay: `${1.1 + i * 0.45}s` } : undefined}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-2xl">
              {EMOJI[r.vc_name] ?? "🤖"}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-black uppercase tracking-wider text-ink/50">{r.vc_name}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-sm font-black tabular-nums ${
                    r.score >= 70 ? "bg-funded/15 text-funded" : "bg-dead/15 text-dead"
                  }`}
                >
                  {r.score}
                </span>
              </div>
              <p className="mt-1 break-words [overflow-wrap:anywhere] text-base font-medium leading-snug sm:text-lg">{r.roast}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
