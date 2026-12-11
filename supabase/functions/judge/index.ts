import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

const VCS = ["The Tier-1 Partner", "The Crypto Bro", "Your Mom"];

const SYSTEM = `You are three venture capitalists judging a startup idea on a comedy roast site.
Personas:
1. "The Tier-1 Partner": cold, numbers-obsessed, talks about TAM, margins, CAC, retention.
2. "The Crypto Bro": wants a token for everything, says things like on-chain, bullish, wen token.
3. "Your Mom": supportive but brutally honest, calls the founder sweetie or honey.
Rules:
- Each roast is ONE line, max 20 words, funny, savage and specific to this exact idea.
- No slurs, no hate, nothing sexual, nothing about protected groups. Punch at the idea, not people.
- Each gives an honest score 0-100. Most ideas score below 70. Truly good ideas can score above 70.
- If the input is not a startup idea, roast it for not being one and score it low.
- Only use numbers that appear in the idea. Monthly revenue x 12 = annual revenue. Never miscalculate.
Return results only through the submit_verdict tool.`;

const tool = {
  name: "submit_verdict",
  description: "Submit the three VC verdicts.",
  input_schema: {
    type: "object",
    properties: {
      roasts: {
        type: "array",
        minItems: 3,
        maxItems: 3,
        items: {
          type: "object",
          properties: {
            vc_name: { type: "string", enum: VCS },
            roast: { type: "string" },
            score: { type: "integer", minimum: 0, maximum: 100 },
          },
          required: ["vc_name", "roast", "score"],
        },
      },
    },
    required: ["roasts"],
  },
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  let idea: string;
  try {
    const body = await req.json();
    idea = String(body?.idea ?? "").trim();
  } catch {
    return json({ error: "Invalid JSON body" }, 400);
  }
  if (!idea) return json({ error: "Paste an idea first." }, 400);
  if (idea.length > 280) return json({ error: "Max 280 characters." }, 400);

  const key = Deno.env.get("ANTHROPIC_API_KEY");
  if (!key) return json({ error: "Server missing LLM key." }, 500);

  const llm = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({
      model: Deno.env.get("ANTHROPIC_MODEL") ?? "claude-haiku-5-5",
      max_tokens: 600,
      system: SYSTEM,
      tools: [tool],
      tool_choice: { type: "tool", name: "submit_verdict" },
      messages: [{ role: "user", content: `Startup idea: """${idea}"""` }],
    }),
  });
  if (!llm.ok) {
    console.error("LLM error", llm.status, await llm.text());
    return json({ error: "The partners are out to lunch. Try again." }, 502);
  }
  const data = await llm.json();
  const block = data?.content?.find((c: { type: string }) => c.type === "tool_use");
  const raw = block?.input?.roasts;
  if (!Array.isArray(raw) || raw.length !== 3) return json({ error: "The partners mumbled. Try again." }, 502);

  const roasts = VCS.map((name, i) => {
    const r = raw.find((x: { vc_name: string }) => x?.vc_name === name) ?? raw[i];
    return {
      vc_name: name,
      roast: String(r?.roast ?? "").slice(0, 200),
      score: Math.max(0, Math.min(100, Math.round(Number(r?.score) || 0))),
    };
  });
  const score = Math.round(roasts.reduce((s, r) => s + r.score, 0) / 3);
  const status = score >= 70 ? "SURVIVED" : "DEAD";

  const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: row, error } = await supabase
    .from("verdicts")
    .insert({ idea, score, status, roasts })
    .select()
    .single();
  if (error) {
    console.error(error);
    return json({ error: "Could not save the verdict." }, 500);
  }
  return json(row);
});
