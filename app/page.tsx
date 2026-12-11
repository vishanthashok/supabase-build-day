import { supabase, type Verdict } from "@/lib/supabase";
import Pitch from "@/components/Pitch";
import Graveyard from "@/components/Graveyard";
import Leaderboard from "@/components/Leaderboard";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [latest, top, bottom] = await Promise.all([
    supabase.from("verdicts").select("*").order("created_at", { ascending: false }).limit(30),
    supabase.from("verdicts").select("*").order("score", { ascending: false }).order("created_at").limit(5),
    supabase.from("verdicts").select("*").order("score", { ascending: true }).order("created_at").limit(5),
  ]);

  return (
    <main className="mx-auto max-w-2xl space-y-14 px-4 py-10 sm:py-16">
      <header className="space-y-3 text-center">
        <h1 className="text-6xl font-black uppercase leading-none tracking-tight sm:text-8xl">
          Kill My <span className="text-red-600">Idea</span>
        </h1>
        <p className="text-lg font-semibold text-neutral-400 sm:text-xl">
          Paste your startup idea. Three AI VCs decide if it lives or dies.
        </p>
      </header>
      <Pitch />
      <Leaderboard top={(top.data ?? []) as Verdict[]} bottom={(bottom.data ?? []) as Verdict[]} />
      <Graveyard initial={(latest.data ?? []) as Verdict[]} />
      <footer className="pb-6 text-center text-sm text-neutral-600">Built with Supabase. No feelings were spared.</footer>
    </main>
  );
}
