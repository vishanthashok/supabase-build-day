import Link from "next/link";
import type { Verdict } from "@/lib/supabase";

function Col({ title, rows, good }: { title: string; rows: Verdict[]; good: boolean }) {
  return (
    <div className="min-w-0 rounded-3xl border border-white/[0.07] bg-white/[0.03] p-5">
      <h3 className={`mb-3 text-base font-black uppercase tracking-wider ${good ? "text-funded" : "text-dead"}`}>
        {title}
      </h3>
      <ol className="space-y-1">
        {rows.map((v, i) => (
          <li key={v.id} className="min-w-0">
            <Link href={`/v/${v.id}`} className="flex min-h-11 min-w-0 items-center gap-3 rounded-xl px-2 hover:bg-white/5">
              <span className="w-5 shrink-0 text-sm font-black text-ink/30 tabular-nums">{i + 1}</span>
              <span className="min-w-0 flex-1 truncate font-semibold" title={v.idea}>{v.idea}</span>
              <span className={`shrink-0 font-black tabular-nums ${good ? "text-funded" : "text-dead"}`}>{v.score}</span>
            </Link>
          </li>
        ))}
        {rows.length === 0 && <li className="px-2 text-ink/40">{good ? "No survivors yet." : "No deaths yet."}</li>}
      </ol>
    </div>
  );
}

export default function Leaderboard({ top, bottom }: { top: Verdict[]; bottom: Verdict[] }) {
  return (
    <section>
      <h2 className="mb-5 text-3xl font-black tracking-tight sm:text-4xl">Leaderboard</h2>
      <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
        <Col title="Rare Survivors 💰" rows={top} good />
        <Col title="Most Brutal Deaths 🪦" rows={bottom} good={false} />
      </div>
    </section>
  );
}
