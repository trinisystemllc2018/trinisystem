/**
 * HELP PAGES — shared types.
 *
 * Each page targets ONE search intent (a cluster of near-identical Search Console
 * queries) so pages never cannibalise each other. `targetQueries` is the exact list
 * of queries from Search Console that the page is written to answer.
 */

export type ToolId =
  | "printer-offline-doctor"
  | "windows-11-speed-doctor"
  | "windows-11-install-checker"
  | "gps-map-update-planner"
  | "garmin-express-readiness"
  | "email-photo-resizer"
  | "gmail-photo-picker";

export type Cluster = "printer" | "windows" | "garmin" | "gmail";

export type HelpStep = {
  title: string;
  detail: string;
  /** Optional copy-paste command / path shown in a code block */
  code?: string;
  tip?: string;
};

export type HelpSection = {
  heading: string;
  body: string[];
  bullets?: string[];
};

export type HelpPage = {
  slug: string;
  cluster: Cluster;
  /** Queries (from Search Console) this page is written to rank for */
  targetQueries: string[];
  metaTitle: string; // <= 60 chars
  metaDescription: string; // <= 155 chars
  h1: string;
  /** 40–60 word direct answer — used for the answer box, featured snippets & speakable */
  tldr: string;
  intro: string;
  quickFacts: { label: string; value: string }[];
  tool?: { id: ToolId; heading: string; blurb: string; props?: Record<string, string> };
  steps: HelpStep[];
  stepsHeading: string;
  sections: HelpSection[];
  troubleshooting: { problem: string; fix: string }[];
  faqs: { q: string; a: string }[];
  related: string[]; // slugs of other help pages
  /** Official source we point to (builds trust + E-E-A-T) */
  officialLink?: { label: string; href: string };
  /** Brand names for the independent-service disclosure */
  disclosure?: "garmin" | "hp" | "microsoft" | "google" | "brother" | "general";
};

export const CLUSTER_META: Record<Cluster, { label: string; emoji: string; blurb: string }> = {
  printer: { label: "Printer fixes", emoji: "🖨️", blurb: "Offline, driver and connection problems — with a diagnostic tool." },
  windows: { label: "Windows 11", emoji: "💻", blurb: "Speed-up plan generator and install-readiness checker." },
  garmin: { label: "Garmin & GPS updates", emoji: "🗺️", blurb: "Garmin Express, watches, car GPS maps and a map-update planner." },
  gmail: { label: "Gmail & email photos", emoji: "✉️", blurb: "Attach, inline and resize photos so emails actually send." },
};

export const SITE = "https://trinisystem.vercel.app";
export const UPDATED = "2026-12-04";
