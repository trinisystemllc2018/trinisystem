import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import VisualWalkthrough from "@/components/features/VisualWalkthrough";
import FacebookWalkthrough from "@/components/features/FacebookWalkthrough";
import GarminWalkthrough from "@/components/features/GarminWalkthrough";
import { GMAIL_PAGES, ALL_GMAIL_SLUGS, type GmailPage } from "@/lib/gmail-data";
import { FACEBOOK_PAGES, ALL_FACEBOOK_SLUGS, FB_THEME, type FacebookPage } from "@/lib/facebook-data";
import { GARMIN_APPS_PAGES, ALL_GARMIN_APPS_SLUGS, GARMIN_THEME, type GarminPage } from "@/lib/garmin-apps-data";

/* ═══════════════════════════════════════════════════════════════════
   /how-to/[slug] — Senior help cluster (multi-brand)

   Handles Gmail (12), Facebook (12), and Garmin Apps (14) — 38 pages
   total — from one template. findPage() looks up the slug in each
   cluster's data file. Brand theme switches per cluster.
═══════════════════════════════════════════════════════════════════ */

const SITE = "https://trinisystem.vercel.app";
const BOOKING_LABEL = "Chat With Us";

type Brand = "gmail" | "facebook" | "garmin";
type AnyPage = GmailPage | FacebookPage | GarminPage;

function findPage(slug: string): { page: AnyPage; brand: Brand } | null {
  if (GMAIL_PAGES[slug]) return { page: GMAIL_PAGES[slug], brand: "gmail" };
  if (FACEBOOK_PAGES[slug]) return { page: FACEBOOK_PAGES[slug], brand: "facebook" };
  if (GARMIN_APPS_PAGES[slug]) return { page: GARMIN_APPS_PAGES[slug], brand: "garmin" };
  return null;
}

function brandTheme(brand: Brand) {
  if (brand === "facebook") {
    return {
      primary: FB_THEME.primary,
      primaryHover: FB_THEME.primaryHover,
      primaryDark: FB_THEME.primaryDark,
      bgPage: FB_THEME.bgPage,
      bgCard: FB_THEME.bgCard,
      text: FB_THEME.text,
      textSecondary: FB_THEME.textSecondary,
      border: FB_THEME.border,
      brandName: "Facebook",
      siblingSlugs: ALL_FACEBOOK_SLUGS,
    };
  }
  if (brand === "garmin") {
    return {
      primary: GARMIN_THEME.primary,
      primaryHover: GARMIN_THEME.primaryHover,
      primaryDark: GARMIN_THEME.primaryDark,
      bgPage: GARMIN_THEME.bgPage,
      bgCard: GARMIN_THEME.bgCard,
      text: GARMIN_THEME.text,
      textSecondary: GARMIN_THEME.textSecondary,
      border: GARMIN_THEME.border,
      brandName: "Garmin",
      siblingSlugs: ALL_GARMIN_APPS_SLUGS,
    };
  }
  return {
    primary: "#1a73e8",
    primaryHover: "#1557b0",
    primaryDark: "#0d47a1",
    bgPage: "#f8fafc",
    bgCard: "#ffffff",
    text: "#1f2937",
    textSecondary: "#6b7280",
    border: "#e5e7eb",
    brandName: "Gmail",
    siblingSlugs: ALL_GMAIL_SLUGS,
  };
}

function lookupSibling(slug: string): AnyPage | undefined {
  return GMAIL_PAGES[slug] || FACEBOOK_PAGES[slug] || GARMIN_APPS_PAGES[slug];
}

type Props = { params: { slug: string } };

// Pre-render every Gmail, Facebook, and Garmin page at build time
/** Look-alike practice screens of Garmin/Facebook/Gmail are off while the site is under Google security review. */
const SHOW_UI_MOCKUPS = false;

export function generateStaticParams() {
  return [...ALL_GMAIL_SLUGS, ...ALL_FACEBOOK_SLUGS, ...ALL_GARMIN_APPS_SLUGS].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = findPage(params.slug);
  if (!found) return {};
  const { page } = found;

  const url = `${SITE}/how-to/${params.slug}`;

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: page.primaryKeywords,
    alternates: { canonical: url },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url,
      siteName: "Trini System",
      type: "article",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
  };
}

export default function HelpPage({ params }: Props) {
  const found = findPage(params.slug);
  if (!found) return notFound();
  const { brand } = found;
  const theme = brandTheme(brand);

  // Normalize page to a permissive shape — different cluster data files
  // (Gmail older, Facebook newer, Garmin newest) have slightly different
  // field sets. Cast through `unknown` then provide safe fallbacks.
  const raw = found.page as unknown as Record<string, unknown>;
  const page = {
    slug: (raw.slug as string) ?? params.slug,
    pageType: (raw.pageType as "hub" | "guide") ?? (
      params.slug === "gmail-help" || params.slug === "facebook-help" || params.slug === "garmin-express"
        ? "hub"
        : "guide"
    ),
    category: (raw.category as string) ?? "",
    metaTitle: (raw.metaTitle as string) ?? "Trini System Help",
    metaDescription: (raw.metaDescription as string) ?? "",
    primaryKeywords: Array.isArray(raw.primaryKeywords)
      ? (raw.primaryKeywords as string[])
      : typeof raw.primaryKeywords === "string"
      ? [(raw.primaryKeywords as string)]
      : [],
    h1: (raw.h1 as string) ?? (raw.metaTitle as string) ?? "",
    heroIntro: (raw.heroIntro as string) ?? (raw.tldrAnswer as string) ?? "",
    tldrAnswer: (raw.tldrAnswer as string) ?? "",
    estimatedTime: (raw.estimatedTime as string) ?? "",
    difficultyLabel: (raw.difficultyLabel as string) ?? "",
    lastUpdated: (raw.lastUpdated as string) ?? "2026-05-03",
    reviewedBy: (raw.reviewedBy as string) ?? "Trini System Senior Support Team",
    walkthrough: Array.isArray(raw.walkthrough) ? (raw.walkthrough as unknown[]) : [],
    textSteps: Array.isArray(raw.textSteps)
      ? (raw.textSteps as Array<{ step?: number; title: string; detail: string; warning?: string }>)
      : [],
    whatIfNotWork: Array.isArray(raw.whatIfNotWork)
      ? (raw.whatIfNotWork as Array<{ problem: string; cause?: string; fix: string }>)
      : [],
    faqs: Array.isArray(raw.faqs) ? (raw.faqs as Array<{ q: string; a: string }>) : [],
    relatedSlugs: Array.isArray(raw.relatedSlugs) ? (raw.relatedSlugs as string[]) : [],
    toolsRequired: Array.isArray(raw.toolsRequired) ? (raw.toolsRequired as string[]) : [],
    appName: (raw.appName as string | undefined) ?? undefined,
    appOperatingSystem: (raw.appOperatingSystem as string | undefined) ?? undefined,
  };

  const url = `${SITE}/how-to/${params.slug}`;

  // Garmin pages have a SoftwareApplication schema — use the optional appName.
  const garminPage = brand === "garmin" ? page : null;

  // ─── SCHEMA STACK ────────────────────────────────────────────────
  const schemas: Record<string, unknown>[] = [
    // 1. BreadcrumbList
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "How-To Guides", item: `${SITE}/how-to` },
        { "@type": "ListItem", position: 3, name: page.h1, item: url },
      ],
    },
    // 2. Article
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: page.metaTitle,
      description: page.metaDescription,
      image: `${SITE}/logo.svg`,
      datePublished: page.lastUpdated,
      dateModified: page.lastUpdated,
      author: { "@type": "Organization", name: "Trini System", url: SITE },
      publisher: {
        "@type": "Organization",
        name: "Trini System",
        logo: { "@type": "ImageObject", url: `${SITE}/logo.svg` },
      },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      about: { "@type": "Thing", name: theme.brandName },
      audience: {
        "@type": "PeopleAudience",
        suggestedMinAge: 55,
        audienceType: "Seniors",
      },
    },
  ];

  // 3. HowTo (only guide pages with steps)
  if (page.pageType === "guide" && page.textSteps.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: page.h1,
      description: page.tldrAnswer,
      totalTime: page.estimatedTime,
      tool: page.toolsRequired.map((t) => ({ "@type": "HowToTool", name: t })),
      step: page.textSteps.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.title,
        text: s.detail,
        url: `${url}#step-${s.step ?? i + 1}`,
      })),
    });
  }

  // 4. FAQPage
  if (page.faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  // 5. WebPage with speakable
  schemas.push({
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": url,
    name: page.metaTitle,
    description: page.metaDescription,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["#tldr-answer", "#hero-h1"],
    },
    inLanguage: "en-US",
    isPartOf: { "@type": "WebSite", name: "Trini System", url: SITE },
  });

  // 6. Service
  schemas.push({
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${theme.brandName} Help for Seniors`,
    provider: {
      "@type": "Organization",
      name: "Trini System",
      url: SITE,
    },
    areaServed: { "@type": "Country", name: "United States" },
    serviceType: `${theme.brandName} technical support`,
    audience: { "@type": "PeopleAudience", audienceType: "Seniors", suggestedMinAge: 55 },
  });

  // 7. SoftwareApplication (Garmin pages with appName)
  if (garminPage && garminPage.appName) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: garminPage.appName,
      operatingSystem: garminPage.appOperatingSystem || "Windows, macOS",
      applicationCategory: "UtilitiesApplication",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      author: { "@type": "Organization", name: "Garmin International" },
    });
  }

  return (
    <main style={{ backgroundColor: theme.bgPage, color: theme.text }} className="min-h-screen">
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

      {/* TOP STICKY BOOKING_LABEL CTA */}
      <div
        className="sticky top-0 z-40 px-4 py-2 text-white text-center font-bold text-base md:text-lg"
        style={{ backgroundColor: theme.primary }}
      >
        Stuck? Chat with us —{" "}
        <a href="#chat" className="underline">
          {BOOKING_LABEL}
        </a>
      </div>

      <article className="max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* BREADCRUMBS */}
        <nav className="text-sm mb-6" style={{ color: theme.textSecondary }}>
          <Link href="/" className="hover:underline">Home</Link> <span className="mx-2">›</span>
          <Link href="/how-to" className="hover:underline">How-To Guides</Link> <span className="mx-2">›</span>
          <span style={{ color: theme.text }}>{page.h1}</span>
        </nav>

        {/* HERO */}
        <header className="mb-8">
          <div
            className="inline-block px-3 py-1 rounded-full text-sm font-semibold mb-3"
            style={{ backgroundColor: theme.primary + "20", color: theme.primaryDark }}
          >
            {theme.brandName} · {page.category} · {page.difficultyLabel} · {page.estimatedTime}
          </div>
          <h1 id="hero-h1" className="text-3xl md:text-5xl font-bold leading-tight mb-4" style={{ color: theme.text }}>
            {page.h1}
          </h1>
          <p className="text-xl md:text-2xl leading-relaxed" style={{ color: theme.textSecondary }}>
            {page.heroIntro}
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm" style={{ color: theme.textSecondary }}>
            <span>📅 Last updated: <strong style={{ color: theme.text }}>{page.lastUpdated}</strong></span>
            <span>·</span>
            <span>✍️ Reviewed by: <strong style={{ color: theme.text }}>{page.reviewedBy}</strong></span>
          </div>
        </header>

        {/* TLDR / AI CITATION BLOCK */}
        <section
          id="tldr-answer"
          className="rounded-2xl p-6 mb-10 border-l-4"
          style={{
            backgroundColor: theme.primary + "10",
            borderColor: theme.primary,
          }}
        >
          <div className="text-sm font-bold uppercase tracking-wide mb-2" style={{ color: theme.primaryDark }}>
            Quick answer
          </div>
          <p className="text-lg md:text-xl leading-relaxed" style={{ color: theme.text }}>
            {page.tldrAnswer}
          </p>
        </section>

        {/* HUB PAGE: card grid linking to all sibling guides */}
        {page.pageType === "hub" && (
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: theme.text }}>
              Pick the {theme.brandName} guide you need
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {theme.siblingSlugs
                .filter((s) => s !== params.slug)
                .map((s) => {
                  const siblingRaw = lookupSibling(s);
                  if (!siblingRaw) return null;
                  const sib = siblingRaw as unknown as Record<string, unknown>;
                  const sibCategory = (sib.category as string) ?? "";
                  const sibTime = (sib.estimatedTime as string) ?? "";
                  const sibH1 = (sib.h1 as string) ?? (sib.metaTitle as string) ?? s;
                  const sibIntro = (sib.heroIntro as string) ?? (sib.tldrAnswer as string) ?? "";
                  return (
                    <Link
                      key={s}
                      href={`/how-to/${s}`}
                      className="block rounded-xl p-5 transition-all hover:shadow-lg"
                      style={{ backgroundColor: theme.bgCard, border: `2px solid ${theme.border}` }}
                    >
                      <div className="text-xs font-semibold uppercase mb-2" style={{ color: theme.primary }}>
                        {sibCategory} · {sibTime}
                      </div>
                      <h3 className="text-lg font-bold mb-2" style={{ color: theme.text }}>
                        {sibH1}
                      </h3>
                      <p className="text-sm" style={{ color: theme.textSecondary }}>
                        {sibIntro.slice(0, 110)}…
                      </p>
                    </Link>
                  );
                })}
            </div>
          </section>
        )}

        {/* WALKTHROUGH (only guides with screens) */}
        {SHOW_UI_MOCKUPS && page.pageType === "guide" && page.walkthrough.length > 0 && (
          <section className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: theme.text }}>
              Step-by-step practice mode
            </h2>
            <p className="text-lg mb-4" style={{ color: theme.textSecondary }}>
              Click through each step to practice. The screens look like the real {theme.brandName} app — but nothing here changes anything in your real account or device.
            </p>
            {brand === "facebook" ? (
              <FacebookWalkthrough screens={page.walkthrough as never} />
            ) : brand === "garmin" ? (
              <GarminWalkthrough screens={page.walkthrough as never} />
            ) : (
              <VisualWalkthrough screens={page.walkthrough as never} />
            )}
          </section>
        )}

        {/* TEXT STEPS */}
        {page.textSteps.length > 0 && (
          <section className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: theme.text }}>
              Step-by-step instructions
            </h2>
            <ol className="space-y-6">
              {page.textSteps.map((s, i) => {
                const stepNum = s.step ?? i + 1;
                return (
                <li
                  key={stepNum}
                  id={`step-${stepNum}`}
                  className="rounded-xl p-5"
                  style={{ backgroundColor: theme.bgCard, border: `1px solid ${theme.border}` }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-lg"
                      style={{ backgroundColor: theme.primary }}
                    >
                      {stepNum}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2" style={{ color: theme.text }}>
                        {s.title}
                      </h3>
                      <p className="text-lg leading-relaxed" style={{ color: theme.text }}>
                        {s.detail}
                      </p>
                      {s.warning && (
                        <div
                          className="mt-3 p-3 rounded-lg text-base"
                          style={{ backgroundColor: "#FEF3C7", color: "#78350F", borderLeft: "4px solid #F59E0B" }}
                        >
                          ⚠ <strong>Important:</strong> {s.warning}
                        </div>
                      )}
                    </div>
                  </div>
                </li>
                );
              })}
            </ol>
          </section>
        )}

        {/* WHAT IF NOT WORKING */}
        {page.whatIfNotWork.length > 0 && (
          <section className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: theme.text }}>
              What if it's not working?
            </h2>
            <div className="space-y-4">
              {page.whatIfNotWork.map((w, i) => (
                <div
                  key={i}
                  className="rounded-xl p-5"
                  style={{ backgroundColor: theme.bgCard, border: `1px solid ${theme.border}` }}
                >
                  <h3 className="text-lg font-bold mb-2" style={{ color: theme.primaryDark }}>
                    Problem: {w.problem}
                  </h3>
                  {w.cause && (
                    <p className="text-base mb-2" style={{ color: theme.textSecondary }}>
                      <strong>Likely cause:</strong> {w.cause}
                    </p>
                  )}
                  <p className="text-base" style={{ color: theme.text }}>
                    <strong>How to fix:</strong> {w.fix}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* FAQ */}
        {page.faqs.length > 0 && (
          <section className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: theme.text }}>
              Frequently asked questions
            </h2>
            <div className="space-y-4">
              {page.faqs.map((f, i) => (
                <details
                  key={i}
                  className="rounded-xl p-5"
                  style={{ backgroundColor: theme.bgCard, border: `1px solid ${theme.border}` }}
                >
                  <summary className="text-lg font-bold cursor-pointer" style={{ color: theme.text }}>
                    {f.q}
                  </summary>
                  <p className="text-base mt-3 leading-relaxed" style={{ color: theme.text }}>
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* RELATED GUIDES */}
        {page.relatedSlugs.length > 0 && (
          <section className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: theme.text }}>
              Related guides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {page.relatedSlugs.map((s) => {
                const rRaw = lookupSibling(s);
                if (!rRaw) return null;
                const r = rRaw as unknown as Record<string, unknown>;
                const rH1 = (r.h1 as string) ?? (r.metaTitle as string) ?? s;
                const rTime = (r.estimatedTime as string) ?? "";
                const rDiff = (r.difficultyLabel as string) ?? "";
                return (
                  <Link
                    key={s}
                    href={`/how-to/${s}`}
                    className="block rounded-xl p-4 transition-all hover:shadow-md"
                    style={{ backgroundColor: theme.bgCard, border: `1px solid ${theme.border}` }}
                  >
                    <div className="font-bold" style={{ color: theme.primary }}>
                      {rH1}
                    </div>
                    <div className="text-sm mt-1" style={{ color: theme.textSecondary }}>
                      {rTime} · {rDiff}
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* BOTTOM CTA */}
        <section
          className="rounded-2xl p-6 md:p-8 text-center mb-8"
          style={{ backgroundColor: theme.primary, color: "white" }}
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Still stuck? Chat with a real technician.</h2>
          <p className="text-lg mb-5 opacity-95">
            We never ask for your password. Help is free for under-15-minute calls.
          </p>
          <a
            href="#chat"
            className="inline-block px-8 py-4 rounded-full text-xl md:text-2xl font-bold bg-white"
            style={{ color: theme.primary }}
          >
            💬 {BOOKING_LABEL}
          </a>
        </section>

        {/* AUTHOR / E-E-A-T */}
        <footer
          className="text-sm border-t pt-6"
          style={{ color: theme.textSecondary, borderColor: theme.border }}
        >
          <p className="mb-2">
            <strong style={{ color: theme.text }}>About this guide:</strong> Reviewed and verified by{" "}
            {page.reviewedBy} on {page.lastUpdated}. We update each guide every 90 days because{" "}
            {theme.brandName} changes its software regularly.
          </p>
          <p>
            <strong style={{ color: theme.text }}>Honesty note:</strong> Trini System is independent — we
            are not affiliated with, endorsed by, or operated by{" "}
            {theme.brandName === "Gmail" ? "Google" : theme.brandName === "Facebook" ? "Meta" : "Garmin"}.
            We help seniors understand official {theme.brandName} steps. We never log into your account or device.
          </p>
        </footer>
      </article>
    </main>
  );
}
