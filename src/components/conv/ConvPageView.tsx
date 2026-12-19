import Link from "next/link";
import { BOOKING_HREF } from "@/lib/utils";
import { CONV_PAGES, ALL_CONV_SLUGS, type ConvPage } from "@/lib/conv/pages";
import { Triage, MaintenanceBuilder } from "./ConvWidgets";

const SITE = "https://trinisystem.vercel.app";
const card = "rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)]";
const ctaStyle = { background: "linear-gradient(135deg,#f97316,#ef4444)", color: "#fff", boxShadow: "0 10px 30px rgba(239,68,68,0.35)" };

export function convMetadata(slug: string) {
  const d = CONV_PAGES[slug];
  const url = `${SITE}/${d.slug}`;
  return {
    title: d.metaTitle,
    description: d.metaDescription,
    keywords: d.targetQueries,
    alternates: { canonical: url },
    openGraph: { title: d.metaTitle, description: d.metaDescription, url, type: "website" as const },
  };
}

export function ConvPageView({ slug }: { slug: string }) {
  const d: ConvPage = CONV_PAGES[slug];
  const url = `${SITE}/${d.slug}`;
  const schemas = [
    { "@context": "https://schema.org", "@type": "Service", name: d.h1, serviceType: `${d.brand} repair and support`, url, provider: { "@type": "Organization", name: "Trini System LLC", url: SITE, address: { "@type": "PostalAddress", addressLocality: "Corona", addressRegion: "NY", addressCountry: "US" } }, areaServed: { "@type": "Country", name: "United States" }, offers: { "@type": "Offer", price: "49", priceCurrency: "USD", description: "Starting price for remote support. No fix = no fee." } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: d.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE }, { "@type": "ListItem", position: 2, name: d.h1, item: url }] },
  ];
  const others = ALL_CONV_SLUGS.filter((s) => s !== slug);
  return (
    <>
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <article className="text-[var(--text)] pb-24 md:pb-0">
        {/* HERO */}
        <header className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 md:pt-16 pb-8 text-center">
          <p className="inline-block text-xs font-black uppercase tracking-widest rounded-full px-4 py-1.5 mb-5 border border-[var(--border)] bg-[var(--surface-solid)]" style={{ color: "var(--primary)" }}>Remote support · All 50 states · From $49</p>
          <h1 className="text-3xl md:text-5xl font-black leading-tight mb-4">{d.h1}</h1>
          <p className="text-lg text-[var(--text-muted)] max-w-2xl mx-auto mb-7">{d.sub}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href={BOOKING_HREF} className="rounded-2xl px-8 py-4 font-black text-lg" style={ctaStyle}>💬 Chat With Us — No Fix = No Fee</Link>
            <a href="#check" className={`${card} rounded-2xl px-8 py-4 font-black text-lg`}>✅ Free 60-second check</a>
          </div>
          <ul className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto text-sm">
            {[["4.9★", "Google rating"], ["20+", "Years experience"], ["From $49", "Flat remote fee"], ["No fix", "= No fee"]].map(([a, b]) => (
              <li key={b} className={`${card} py-3`}><p className="font-black text-lg">{a}</p><p className="text-xs text-[var(--text-faint)]">{b}</p></li>
            ))}
          </ul>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Quick answer */}
          <section className={`${card} p-5 border-l-4 mb-10`} style={{ borderLeftColor: "var(--primary)" }}>
            <p className="text-xs font-black uppercase tracking-widest text-[var(--text-faint)] mb-2">Quick answer</p>
            <p className="speakable-summary leading-relaxed">{d.tldr}</p>
          </section>

          {/* Tool / triage */}
          <section className="mb-12">{d.tool === "maintenance" ? <><MaintenanceBuilder /><div className="mt-6"><Triage items={d.triage} brand={d.brand} /></div></> : <Triage items={d.triage} brand={d.brand} />}</section>

          {/* Problems */}
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-black mb-5">{d.problemsHeading ?? `Common ${d.brand.toLowerCase()} problems we fix`}</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {d.problems.map((p) => (
                <div key={p.t} className={`${card} p-4`}><h3 className="font-black">{p.t}</h3><p className="text-sm text-[var(--text-muted)] mt-1">{p.d}</p></div>
              ))}
            </div>
          </section>

          {/* Remote vs hardware — honesty */}
          <section className="mb-12 grid md:grid-cols-2 gap-4">
            <div className={`${card} p-5`}>
              <h2 className="text-xl font-black mb-3">✅ We fix remotely</h2>
              <ul className="space-y-1.5 text-sm text-[var(--text-muted)] list-disc pl-5">{d.remoteFix.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className={`${card} p-5`}>
              <h2 className="text-xl font-black mb-3">🔧 Needs a hands-on technician</h2>
              <ul className="space-y-1.5 text-sm text-[var(--text-muted)] list-disc pl-5">{d.needsHardware.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="text-xs text-[var(--text-faint)] mt-3">We’ll tell you which one you have before you pay.</p>
            </div>
          </section>

          {d.insight && (
            <section className={`${card} p-5 mb-12`}>
              <h2 className="text-xl font-black mb-2">💡 {d.insight.title}</h2>
              <p className="text-[var(--text-muted)] leading-relaxed">{d.insight.body}</p>
            </section>
          )}

          {/* How it works */}
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-black mb-5">How it works</h2>
            <ol className="grid md:grid-cols-3 gap-3">
              {[["Chat with us", "Pick a time or start now. Tell us your model and the problem."], ["We connect remotely", "You watch while we fix it. We never ask for your passwords."], ["Pay only if fixed", "From $49. If we can’t fix it, you don’t pay."]].map(([t, b], i) => (
                <li key={t} className={`${card} p-4`}><span className="w-8 h-8 rounded-full grid place-items-center font-black text-sm mb-2" style={ctaStyle}>{i + 1}</span><h3 className="font-black">{t}</h3><p className="text-sm text-[var(--text-muted)] mt-1">{b}</p></li>
              ))}
            </ol>
          </section>

          {/* Mid CTA */}
          <section className="rounded-3xl p-8 text-center mb-12" style={ctaStyle}>
            <h2 className="text-2xl font-black mb-2">{d.readyHeading ?? `Ready to get your ${d.brand.toLowerCase()} working?`}</h2>
            <p className="opacity-90 mb-5">Remote service for all 50 states · From $49 · No fix = no fee</p>
            <Link href={BOOKING_HREF} className="inline-block bg-white text-black rounded-2xl px-8 py-4 font-black">Chat With Us →</Link>
          </section>

          {/* FAQ */}
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-black mb-5">Frequently asked questions</h2>
            <div className="space-y-3">
              {d.faqs.map((f) => (
                <details key={f.q} className={`${card} p-4`}><summary className="font-black cursor-pointer">{f.q}</summary><p className="text-sm text-[var(--text-muted)] mt-2 leading-relaxed">{f.a}</p></details>
              ))}
            </div>
          </section>

          {/* Related */}
          <nav aria-label="Related" className="mb-10">
            <h2 className="text-lg font-black mb-3">{d.moreHeading ?? "More printer help"}</h2>
            <div className="flex flex-wrap gap-2">
              {[...d.related, ...others.map((s) => ({ href: `/${s}`, label: CONV_PAGES[s].h1.split(" — ")[0] }))].map((l) => (
                <Link key={l.href} href={l.href} className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm font-bold hover:border-[var(--primary)]">{l.label} →</Link>
              ))}
            </div>
          </nav>
          <p className="text-xs text-[var(--text-faint)] leading-relaxed pb-8">Trini System LLC is an independent remote tech-support provider based in Corona, Queens, NY. We are not an authorised dealer or service centre for, nor affiliated with, the brands mentioned; brand names belong to their owners.</p>
        </div>

        {/* Sticky mobile CTA */}
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 p-3 border-t border-[var(--border)] bg-[var(--surface-solid)]">
          <Link href={BOOKING_HREF} className="block text-center rounded-xl py-3.5 font-black" style={ctaStyle}>💬 Chat With Us · From $49 · No Fix = No Fee</Link>
        </div>
      </article>
    </>
  );
}
