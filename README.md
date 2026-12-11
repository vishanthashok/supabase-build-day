# Kill My Idea

Paste a startup idea. Three AI VCs roast it and score it. Below 70 it dies. Every verdict lands live in The Graveyard.

Stack: Next.js App Router, TypeScript, Tailwind, Supabase (Postgres + RLS, Edge Functions, Realtime).

- `supabase/migrations`: verdicts table, RLS (public select, no public insert), Realtime, seed data
- `supabase/functions/judge`: validates the idea, calls Claude with a forced tool call for JSON, inserts with the service role key
- Edge Function secret needed: `ANTHROPIC_API_KEY`
