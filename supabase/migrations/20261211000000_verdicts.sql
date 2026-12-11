create table public.verdicts (
  id uuid primary key default gen_random_uuid(),
  idea text not null check (char_length(idea) between 1 and 280),
  score int not null check (score between 0 and 100),
  status text not null check (status in ('DEAD','SURVIVED')),
  roasts jsonb not null,
  created_at timestamptz not null default now()
);
create index verdicts_created_at_idx on public.verdicts (created_at desc);
create index verdicts_score_idx on public.verdicts (score);

-- Public can read. Nobody but the service role (edge function) can write.
alter table public.verdicts enable row level security;
create policy "public read verdicts" on public.verdicts for select to anon, authenticated using (true);

alter publication supabase_realtime add table public.verdicts;
