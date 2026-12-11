import type { Verdict } from "@/lib/supabase";

export default function VerdictCard({ v, animate = false }: { v: Verdict; animate?: boolean }) {
  const dead = v.status === "DEAD";
  return (
    <div
      className={`${animate ? "rise" : ""} relative overflow-hidden rounded-3xl border-2 p-6 sm:p-8 ${
        dead ? "border-neutral-700 bg-neutral-900" : "border-green-500 bg-green-950/40"
      }`}
    >
      <div className="flex flex-col items-center text-center">
        {dead ? (
          <div className="mb-4 flex h-40 w-32 flex-col items-center justify-center rounded-t-full border-4 border-neutral-500 bg-neutral-800 shadow-inner">
            <span className="text-4xl font-black tracking-widest text-neutral-300">RIP</span>
            <span className="mt-1 text-2xl">💀</span>
          </div>
        ) : (
          <div className="stamp mb-4 rounded-xl border-4 border-green-400 px-6 py-2 text-4xl font-black tracking-widest text-green-400 sm:text-5xl">
            FUNDED
          </div>
        )}
        <p className="max-w-xl text-xl font-bold leading-snug sm:text-2xl">&ldquo;{v.idea}&rdquo;</p>
        <div className="mt-4 flex items-baseline gap-2">
          <span className={`text-7xl font-black sm:text-8xl ${dead ? "text-red-500" : "text-green-400"}`}>
            {v.score}
          </span>
          <span className="text-xl font-bold text-neutral-500">/100</span>
        </div>
        <span
          className={`mt-1 text-lg font-black tracking-[0.3em] ${dead ? "text-red-500" : "text-green-400"}`}
        >
          {dead ? "DEAD" : "SURVIVED"}
        </span>
      </div>
      <ul className="mt-6 space-y-3">
        {v.roasts.map((r) => (
          <li key={r.vc_name} className="rounded-2xl bg-black/50 p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-black uppercase tracking-wider text-neutral-400">{r.vc_name}</span>
              <span className={`text-lg font-black ${r.score >= 70 ? "text-green-400" : "text-red-500"}`}>
                {r.score}
              </span>
            </div>
            <p className="mt-1 text-base sm:text-lg">{r.roast}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
