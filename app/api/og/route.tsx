import { ImageResponse } from "next/og";
import { SITE_URL, SUPABASE_ANON_KEY, SUPABASE_URL, type Roast, type Verdict } from "@/lib/supabase";

export const runtime = "edge";

const WIDTH = 1200;
const HEIGHT = 630;

const SITE_HOST = SITE_URL.replace(/^https?:\/\//, "").replace(/\/$/, "");

async function fetchVerdict(id: string): Promise<Verdict | null> {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/verdicts?id=eq.${encodeURIComponent(id)}&select=*&limit=1`,
    { headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` }, cache: "no-store" }
  );
  if (!res.ok) return null;
  const rows = (await res.json()) as Verdict[];
  return rows[0] ?? null;
}

function parseRoasts(raw: unknown): Roast[] {
  if (Array.isArray(raw)) return raw as Roast[];
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  return [];
}

function bestRoast(roasts: Roast[], dead: boolean): Roast | null {
  if (roasts.length === 0) return null;
  // Dead ideas: show the most brutal (lowest score). Survivors: the most enthusiastic.
  return [...roasts].sort((a, b) => (dead ? a.score - b.score : b.score - a.score))[0];
}

function truncate(text: string, max: number): string {
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}

function Tombstone() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 220,
          height: 260,
          background: "#3f3f46",
          border: "6px solid #71717a",
          borderTopLeftRadius: 110,
          borderTopRightRadius: 110,
          color: "#e4e4e7",
          fontSize: 72,
          fontWeight: 800,
          letterSpacing: 6,
        }}
      >
        RIP
      </div>
      <div style={{ display: "flex", width: 280, height: 24, background: "#27272a", borderRadius: 6 }} />
    </div>
  );
}

function FundedStamp() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "12px 28px",
        border: "10px solid #22c55e",
        borderRadius: 16,
        color: "#22c55e",
        fontSize: 60,
        fontWeight: 900,
        letterSpacing: 4,
        transform: "rotate(-12deg)",
      }}
    >
      FUNDED
    </div>
  );
}

function Fallback(message: string, host: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#09090b",
          color: "#fafafa",
          fontSize: 64,
          fontWeight: 800,
        }}
      >
        <div style={{ display: "flex" }}>Kill My Idea</div>
        <div style={{ display: "flex", fontSize: 32, color: "#a1a1aa", marginTop: 24 }}>{message}</div>
        <div style={{ display: "flex", fontSize: 24, color: "#71717a", marginTop: 48 }}>
          {`killmyidea · ${host}`}
        </div>
      </div>
    ),
    { width: WIDTH, height: HEIGHT, headers: { "Cache-Control": "no-store" } }
  );
}

export async function GET(req: Request) {
  const host = SITE_HOST;
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return Fallback("Paste your startup idea. Get roasted.", host);

  let verdict: Verdict | null = null;
  try {
    verdict = await fetchVerdict(id);
  } catch {
    verdict = null;
  }
  if (!verdict) return Fallback("Verdict not found", host);

  const dead = verdict.status !== "SURVIVED";
  const roast = bestRoast(parseRoasts(verdict.roasts), dead);
  const idea = truncate(verdict.idea ?? "", 80);
  const ideaSize = idea.length > 55 ? 40 : idea.length > 30 ? 52 : 64;
  const accent = dead ? "#ef4444" : "#22c55e";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#09090b",
          color: "#fafafa",
          padding: 56,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flex: 1 }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingRight: 40 }}>
            <div style={{ display: "flex", fontSize: 26, color: "#a1a1aa", letterSpacing: 4 }}>
              {dead ? "THIS IDEA WAS KILLED" : "THIS IDEA SURVIVED"}
            </div>
            <div
              style={{
                display: "flex",
                flexShrink: 0,
                fontSize: ideaSize,
                fontWeight: 800,
                lineHeight: 1.1,
                marginTop: 18,
              }}
            >
              {`“${idea}”`}
            </div>
            <div style={{ display: "flex", flexShrink: 0, alignItems: "baseline", marginTop: 16 }}>
              <div style={{ display: "flex", fontSize: 80, fontWeight: 900, color: accent }}>
                {String(verdict.score)}
              </div>
              <div style={{ display: "flex", fontSize: 40, color: "#71717a", marginLeft: 8 }}>/100</div>
            </div>
            {roast ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  flexShrink: 0,
                  marginTop: 16,
                  paddingLeft: 20,
                  borderLeft: `6px solid ${accent}`,
                }}
              >
                <div style={{ display: "flex", fontSize: 26, color: "#e4e4e7", lineHeight: 1.3 }}>
                  {`“${truncate(roast.roast ?? "", 100)}”`}
                </div>
                <div style={{ display: "flex", fontSize: 22, color: "#a1a1aa", marginTop: 8 }}>
                  {`— ${roast.vc_name}`}
                </div>
              </div>
            ) : null}
          </div>
          <div style={{ display: "flex", width: 320, alignItems: "center", justifyContent: "center" }}>
            {dead ? <Tombstone /> : <FundedStamp />}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "2px solid #27272a",
            paddingTop: 20,
            fontSize: 26,
            color: "#71717a",
          }}
        >
          <div style={{ display: "flex", fontWeight: 800, color: "#fafafa" }}>killmyidea</div>
          <div style={{ display: "flex" }}>{host}</div>
        </div>
      </div>
    ),
    { width: WIDTH, height: HEIGHT }
  );
}
