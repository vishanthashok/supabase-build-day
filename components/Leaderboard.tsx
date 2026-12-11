import Link from "next/link";
import type { Verdict } from "@/lib/supabase";

function Col({ title, rows, good }: { title: string; rows: Verdict[]; good: boolean }) {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-4">
      <h3 className={`mb-3 text-lg font-black uppercase tracking-wider ${good ? "text-green-400" : "text-red-500"}`}>
        {title}
      </h3>
      <ol className="space-y-2">
        {rows.map((v, i) => (
          <li key={v.id}>
            <Link href={`/v/${v.id}`} className="flex items-center gap-3 hover:underline">
              <span className="w-5 text-neutral-500">{i + 1}</span>
              <span className="min-w-0 flex-1 truncate font-semibold">{v.idea}</span>
              <span className={`font-black ${good ? "text-green-400" : "text-red-500"}`}>{v.score}</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Leaderboard({ top, bottom }: { top: Verdict[]; bottom: Verdict[] }) {
  return (
    <section>
      <h2 className="mb-4 text-3xl font-black sm:text-4xl">Leaderboard</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <Col title="Rare Survivors" rows={top} good />
        <Col title="Most Brutal Deaths" rows={bottom} good={false} />
      </div>
    </section>
  );
}
