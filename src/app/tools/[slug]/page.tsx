import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TOOL_PAGES, ALL_TOOL_SLUGS, HELP_PAGES, SITE } from "@/lib/help";
import { HelpTool } from "@/components/tools/HelpTools";

export function generateStaticParams() {
  return ALL_TOOL_SLUGS.map((slug) => ({ slug }));
}
export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const t = TOOL_PAGES[params.slug];
  if (!t) return {};
  const url = `${SITE}/tools/${params.slug}`;
  return { title: t.title, description: t.description, keywords: t.keywords, alternates: { canonical: url }, openGraph: { title: t.title, description: t.description, url, type: "website" } };
}

export default function ToolPage({ params }: { params: { slug: string } }) {
  const t = TOOL_PAGES[params.slug];
  if (!t) return notFound();
  const schema = { "@context": "https://schema.org", "@type": "WebApplication", name: t.h1, description: t.description, url: `${SITE}/tools/${params.slug}`, applicationCategory: "UtilitiesApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } };
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 text-[var(--text)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <h1 className="text-3xl md:text-5xl font-black mb-3">{t.h1}</h1>
      <p className="text-[var(--text-muted)] mb-8">{t.intro}</p>
      <HelpTool id={t.tool} />
      <h2 className="text-xl font-black mt-12 mb-3">Related step-by-step guides</h2>
      <div className="flex flex-wrap gap-2">
        {t.related.filter((s) => HELP_PAGES[s]).map((s) => (
          <Link key={s} href={`/help/${s}`} className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm font-bold hover:border-[var(--primary)]">{HELP_PAGES[s].h1} →</Link>
        ))}
      </div>
    </div>
  );
}
