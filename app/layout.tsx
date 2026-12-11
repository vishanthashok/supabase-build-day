import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", weight: ["400", "600", "800", "900"] });
import { SITE_URL } from "@/lib/supabase";

const description = "Paste your startup idea. Three AI VCs roast it and decide if it lives or dies.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Kill My Idea",
  description,
  openGraph: { title: "Kill My Idea", description, type: "website", siteName: "Kill My Idea" },
  twitter: { card: "summary", title: "Kill My Idea", description },
};

export const viewport: Viewport = { themeColor: "#0a0a0a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
