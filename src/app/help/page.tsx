import type { Metadata } from "next";
import Link from "next/link";
import { HELP_PAGES, ALL_HELP_SLUGS, CLUSTER_META, TOOL_PAGES, ALL_TOOL_SLUGS, SITE, type Cluster } from "@/lib/help";

export const metadata: Metadata = {
  title: "Quick Fixes & Free Tools — Printer, Windows, Garmin, Gmail",
  description: "Step-by-step fixes and free tools: HP printer offline, Windows 11 slow, Garmin Express and map updates, Gmail photos.",
  alternates: { canonical: `${SITE}/help` },
};

export default function HelpHub() {
  const clusters = Object.keys(CLUSTER_META) as Cluster[];
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 text-[var(--text)]">
      <h1 className="text-4xl md:text-5xl font-black mb-3">Quick Fixes &amp; Free Tools</h1>
      <p className="text-[var(--text-muted)] mb-10 max-w-2xl">Plain-English guides, each paired with an interactive tool where it helps.</p>
      <section className="mb-12">
        <h2 className="text-2xl font-black mb-4">🛠️ Free tools</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ALL_TOOL_SLUGS.map((s) => (
            <Link key={s} href={`/tools/${s}`} className="rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)] p-4 hover:border-[var(--primary)]">
              <p className="font-black">{TOOL_PAGES[s].h1}</p>
              <p className="text-sm text-[var(--text-muted)] mt-1">{TOOL_PAGES[s].description}</p>
            </Link>
          ))}
        </div>
      </section>
      {clusters.map((c) => (
        <section key={c} className="mb-10">
          <h2 className="text-2xl font-black">{CLUSTER_META[c].emoji} {CLUSTER_META[c].label}</h2>
          <p className="text-sm text-[var(--text-muted)] mb-3">{CLUSTER_META[c].blurb}</p>
          <ul className="grid sm:grid-cols-2 gap-2">
            {ALL_HELP_SLUGS.filter((s) => HELP_PAGES[s].cluster === c).map((s) => (
              <li key={s}><Link href={`/help/${s}`} className="block rounded-xl border border-[var(--border)] bg-[var(--surface-solid)] px-4 py-3 text-sm font-bold hover:border-[var(--primary)]">{HELP_PAGES[s].h1} →</Link></li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
