import { supabase, type Verdict } from "@/lib/supabase";
import Pitch from "@/components/Pitch";
import Graveyard from "@/components/Graveyard";
import Leaderboard from "@/components/Leaderboard";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [latest, top, bottom] = await Promise.all([
    supabase.from("verdicts").select("*").order("created_at", { ascending: false }).limit(30),
    supabase
      .from("verdicts")
      .select("*")
      .eq("status", "SURVIVED")
      .gte("score", 70)
      .order("score", { ascending: false })
      .order("created_at")
      .limit(5),
    supabase.from("verdicts").select("*").order("score", { ascending: true }).order("created_at").limit(5),
  ]);

  return (
    <main className="mx-auto max-w-[720px] space-y-16 px-5 py-12 sm:py-20">
      <header className="space-y-3 text-center">
        <h1 className="text-[3.25rem] font-black uppercase leading-[0.9] tracking-tighter sm:text-8xl">
          <span aria-hidden>💀 </span>Kill My <span className="text-dead">Idea</span>
        </h1>
        <p className="text-lg font-semibold text-ink/60 sm:text-xl">
          Paste your startup idea. Three AI VCs decide if it lives or dies.
        </p>
      </header>
      <Pitch />
      <Leaderboard top={(top.data ?? []) as Verdict[]} bottom={(bottom.data ?? []) as Verdict[]} />
      <Graveyard initial={(latest.data ?? []) as Verdict[]} />
      <footer className="space-y-2 pb-6 text-center text-sm text-ink/30">
        <a href="/leaderboard" className="inline-flex min-h-11 items-center font-bold text-ink/60 underline underline-offset-4 hover:text-ink">Live hackathon leaderboard →</a>
        <p>Built with Supabase. No feelings were spared.</p>
      </footer>
    </main>
  );
}
