import type { Metadata } from "next";
import { supabase, type Verdict } from "@/lib/supabase";
import LiveBoard from "@/components/LiveBoard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Live Leaderboard | Kill My Idea",
  description: "Live hackathon leaderboard. Rare survivors and the most brutal deaths, updated in real time.",
};

export default async function LeaderboardPage() {
  const [top, bottom, latest, total, dead] = await Promise.all([
    supabase.from("verdicts").select("*").order("score", { ascending: false }).order("created_at").limit(10),
    supabase.from("verdicts").select("*").order("score", { ascending: true }).order("created_at").limit(10),
    supabase.from("verdicts").select("*").order("created_at", { ascending: false }).limit(8),
    supabase.from("verdicts").select("id", { count: "exact", head: true }),
    supabase.from("verdicts").select("id", { count: "exact", head: true }).eq("status", "DEAD"),
  ]);

  return (
    <LiveBoard
      initialTop={(top.data ?? []) as Verdict[]}
      initialBottom={(bottom.data ?? []) as Verdict[]}
      initialLatest={(latest.data ?? []) as Verdict[]}
      initialTotal={total.count ?? 0}
      initialDead={dead.count ?? 0}
    />
  );
}
