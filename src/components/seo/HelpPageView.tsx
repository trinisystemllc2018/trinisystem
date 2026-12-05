import Link from "next/link";
import { HelpTool } from "@/components/tools/HelpTools";
import { HELP_PAGES, CLUSTER_META, SITE, UPDATED, type HelpPage } from "@/lib/help";

const card = "rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)]";
const DISC: Record<string, string> = {
  garmin: "Garmin® is a trademark of Garmin Ltd.",
  hp: "HP® is a trademark of HP Inc.",
  microsoft: "Windows® is a trademark of Microsoft Corporation.",
  google: "Gmail™ is a trademark of Google LLC.",
  brother: "Brother® is a trademark of Brother Industries.",
  general: "Brand names belong to their owners.",
};

export function helpSchemas(d: HelpPage) {
  const url = `${SITE}/help/${d.slug}`;
  return [
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "Quick Fixes", item: `${SITE}/help` },
      { "@type": "ListItem", position: 3, name: d.h1, item: url } ] },
    { "@context": "https://schema.org", "@type": "HowTo", name: d.h1, description: d.tldr,
      step: d.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.detail })) },
    { "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: d.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@context": "https://schema.org", "@type": "WebPage", "@id": `${url}#webpage`, url, name: d.metaTitle, dateModified: UPDATED,
      speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-summary"] } },
  ];
}

export function HelpPageView({ data: d }: { data: HelpPage }) {
  const cl = CLUSTER_META[d.cluster];
  return (
    <>
      {helpSchemas(d).map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 md:py-14 text-[var(--text)]">
        <nav aria-label="Breadcrumb" className="text-xs text-[var(--text-faint)] mb-5">
          <Link href="/">Home</Link> › <Link href="/help">Quick Fixes</Link> › <span>{cl.label}</span>
        </nav>
        <header className="mb-8">
          <p className="text-xs font-black uppercase tracking-widest mb-3" style={{ color: "var(--primary)" }}>{cl.emoji} {cl.label} · Updated December 2026</p>
          <h1 className="text-3xl md:text-5xl font-black leading-tight mb-5">{d.h1}</h1>
          <div className={`${card} p-5 border-l-4`} style={{ borderLeftColor: "var(--primary)" }}>
            <p className="text-xs font-black uppercase tracking-widest mb-2 text-[var(--text-faint)]">Quick answer</p>
            <p className="speakable-summary text-base md:text-lg leading-relaxed">{d.tldr}</p>
          </div>
          <p className="mt-5 text-[var(--text-muted)] leading-relaxed">{d.intro}</p>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {d.quickFacts.map((f) => (
            <div key={f.label} className={`${card} p-3 text-center`}>
              <p className="text-[11px] uppercase tracking-widest text-[var(--text-faint)]">{f.label}</p>
              <p className="font-black text-sm mt-1">{f.value}</p>
            </div>
          ))}
        </div>

        {d.tool && (
          <section className="mb-12" aria-label={d.tool.heading}>
            <h2 className="text-2xl font-black mb-1">🛠️ {d.tool.heading}</h2>
            <p className="text-sm text-[var(--text-muted)] mb-4">{d.tool.blurb}</p>
            <HelpTool id={d.tool.id} props={d.tool.props} />
          </section>
        )}

        <section className="mb-12" aria-label="Steps">
          <h2 className="text-2xl md:text-3xl font-black mb-5">{d.stepsHeading}</h2>
          <ol className="space-y-3">
            {d.steps.map((s, i) => (
              <li key={s.title} className={`${card} p-4 flex gap-4`}>
                <span className="shrink-0 w-8 h-8 rounded-full grid place-items-center font-black text-sm" style={{ background: "linear-gradient(135deg,var(--primary),var(--primary-2))", color: "var(--on-primary)" }}>{i + 1}</span>
                <div className="min-w-0">
                  <h3 className="font-black">{s.title}</h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed mt-1">{s.detail}</p>
                  {s.code && <pre className="mt-2 overflow-x-auto rounded-xl bg-black/80 text-green-300 text-xs p-3 whitespace-pre-wrap">{s.code}</pre>}
                  {s.tip && <p className="mt-2 text-xs font-semibold" style={{ color: "var(--accent)" }}>💡 {s.tip}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {d.sections.map((s) => (
          <section key={s.heading} className="mb-10">
            <h2 className="text-2xl font-black mb-3">{s.heading}</h2>
            {s.body.map((p, i) => <p key={i} className="text-[var(--text-muted)] leading-relaxed mb-3">{p}</p>)}
            {s.bullets && <ul className="list-disc pl-5 space-y-1.5 text-[var(--text-muted)]">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
          </section>
        ))}

        <section className="mb-12">
          <h2 className="text-2xl font-black mb-4">Still not working? Common problems</h2>
          <div className="space-y-3">
            {d.troubleshooting.map((t) => (
              <div key={t.problem} className={`${card} p-4`}>
                <p className="font-black">{t.problem}</p>
                <p className="text-sm text-[var(--text-muted)] mt-1">{t.fix}</p>
              </div>
            ))}
          </div>
        </section>

        {d.officialLink && (
          <p className="mb-10 text-sm">Official source: <a className="underline font-bold" style={{ color: "var(--accent)" }} href={d.officialLink.href} target="_blank" rel="noopener noreferrer">{d.officialLink.label}</a></p>
        )}

        <section className="mb-12">
          <h2 className="text-2xl font-black mb-4">Frequently asked questions</h2>
          <div className="space-y-3">
            {d.faqs.map((f) => (
              <details key={f.q} className={`${card} p-4`}>
                <summary className="font-black cursor-pointer">{f.q}</summary>
                <p className="text-sm text-[var(--text-muted)] mt-2 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={`${card} p-6 text-center mb-10`}>
          <h2 className="text-xl font-black mb-2">Rather have someone do it with you?</h2>
          <p className="text-sm text-[var(--text-muted)] mb-4">Book a remote session and a technician walks through it while you watch.</p>
          <Link href="/book" className="inline-block rounded-xl px-6 py-3 font-black" style={{ background: "linear-gradient(135deg,var(--primary),var(--primary-2))", color: "var(--on-primary)" }}>Book Online</Link>
        </section>

        {d.related.length > 0 && (
          <nav aria-label="Related guides" className="mb-8">
            <h2 className="text-lg font-black mb-3">Related guides</h2>
            <div className="flex flex-wrap gap-2">
              {d.related.filter((s) => HELP_PAGES[s]).map((s) => (
                <Link key={s} href={`/help/${s}`} className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm font-bold hover:border-[var(--primary)]">{HELP_PAGES[s].h1} →</Link>
              ))}
            </div>
          </nav>
        )}
        <p className="text-xs text-[var(--text-faint)] leading-relaxed">Trini System LLC is an independent tech support provider, not affiliated with or endorsed by the brands mentioned. {DISC[d.disclosure ?? "general"]} Follow official instructions for warranty issues.</p>
      </article>
    </>
  );
}
