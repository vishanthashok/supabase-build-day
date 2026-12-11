import { createClient } from "@supabase/supabase-js";

export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://jtogfdbxdoasecuejslw.supabase.co";
export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp0b2dmZGJ4ZG9hc2VjdWVqc2x3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU0NTYwNDEsImV4cCI6MjExMTAzMjA0MX0.mnjOFtuqgiCcnKIRym0Cy1R_a7UoCm16TjoW4PfctsY";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export type Roast = { vc_name: string; roast: string; score: number };
export type Verdict = {
  id: string;
  idea: string;
  score: number;
  status: "DEAD" | "SURVIVED";
  roasts: Roast[];
  created_at: string;
};

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
