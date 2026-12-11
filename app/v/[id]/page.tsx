import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase, type Verdict } from "@/lib/supabase";
import VerdictCard from "@/components/VerdictCard";
import ShareButton from "@/components/ShareButton";

export const dynamic = "force-dynamic";

const UUID = /^[0-9a-f-]{36}$/i;

async function getVerdict(id: string): Promise<Verdict | null> {
  if (!UUID.test(id)) return null;
  const { data } = await supabase.from("verdicts").select("*").eq("id", id).maybeSingle();
  return (data as Verdict) ?? null;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const v = await getVerdict(id);
  if (!v) return { title: "Kill My Idea" };
  const title = `${v.status === "DEAD" ? "RIP" : "FUNDED"} ${v.score}/100: "${v.idea}" | Kill My Idea`;
  const description = v.roasts.map((r) => `${r.vc_name}: ${r.roast}`).join(" ");
  const image = { url: `/api/og?id=${v.id}`, width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    openGraph: { title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export default async function VerdictPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const v = await getVerdict(id);
  if (!v) notFound();
  return (
    <main className="mx-auto max-w-[720px] space-y-6 px-5 py-10">
      <Link href="/" className="text-2xl font-black uppercase tracking-tight">
        Kill My <span className="text-dead">Idea</span>
      </Link>
      <VerdictCard v={v} animate />
      <ShareButton id={v.id} />
      <Link
        href="/"
        className="block w-full rounded-2xl bg-dead px-6 py-4 text-center text-xl font-black uppercase tracking-wider hover:brightness-110"
      >
        Pitch your own idea
      </Link>
    </main>
  );
}
