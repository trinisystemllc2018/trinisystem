import { Suspense } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { BOOKING_LABEL, BOOKING_HREF } from "@/lib/utils";
import { HeroSearchIsland } from "@/components/sections/HeroSearchIsland";
import { SectionSkeleton, GridSkeleton } from "@/components/ui/Skeletons";

/* ════════════════════════════════════════════════════════════════
   TRINI SYSTEM — Optimized Homepage (Server Component)

   Performance strategy:
   1. Hero is fully server-rendered → LCP element (H1) in initial HTML
   2. Only HeroSearchIsland hydrates immediately (tiny client chunk)
   3. ScrollRevealClient runs at idle (doesn't block LCP)
   4. Below-fold sections load via dynamic import (separate JS chunk)
   5. Service cards use CSS-only 3D tilt — no JS handlers
   6. No three.js, no framer-motion, no gsap on this route

   Target: 90+ PageSpeed mobile, LCP < 2.5s
═══════════════════════════════════════════════════════════════════ */

// Below-the-fold sections — separate chunk, keeps initial bundle tiny
const BelowFoldSections = dynamic(
  () => import("@/components/sections/BelowFoldSections"),
  { ssr: true }
);

const SERVICES = [
  { icon: "🖨️", label: "Printer Help",        sub: "HP · Canon · Epson · Brother",   href: "/printer-support",        color: "#3b82f6", glow: "rgba(59,130,246,0.5)"  },
  { icon: "💻", label: "Computer Help",       sub: "Slow PC · Windows errors",        href: "/computer-help",          color: "#8b5cf6", glow: "rgba(139,92,246,0.5)"  },
  { icon: "🛡️", label: "Virus Removal",      sub: "Malware · Pop-ups · Hijacks",     href: "/virus-removal",          color: "#ef4444", glow: "rgba(239,68,68,0.5)"   },
  { icon: "🔌", label: "Printer Offline Fix", sub: "HP offline · Any brand",          href: "/hp-printer-offline",     color: "#06b6d4", glow: "rgba(6,182,212,0.5)"   },
  { icon: "🚫", label: "Printer Won't Print", sub: "Stuck queue · Driver fix",        href: "/printer-wont-print",     color: "#f97316", glow: "rgba(249,115,22,0.5)"  },
  { icon: "🐌", label: "Win 11 Slow Fix",     sub: "Speed up PC · Free tools",        href: "/windows-11-slow-fix",    color: "#10b981", glow: "rgba(16,185,129,0.5)"  },
  { icon: "🔵", label: "Brother Printer",     sub: "MFC · HL · DCP series",           href: "/brother-printer-repair", color: "#004B9C", glow: "rgba(0,75,156,0.5)"    },
  { icon: "🗺️", label: "GPS Help",           sub: "Garmin · Maps · Updates",         href: "/garmin-gps-help",        color: "#0ea5e9", glow: "rgba(14,165,233,0.5)"  },
  { icon: "✉️", label: "Gmail & Email",      sub: "Login · Recovery · Setup",        href: "/how-to/gmail-help",      color: "#fb923c", glow: "rgba(251,146,60,0.5)"  },
  { icon: "⚡", label: "Free PC Cleaner",    sub: "TriniCleaner — download free",     href: "/products",               color: "#f97316", glow: "rgba(249,115,22,0.5)"  },
];


export const metadata = { alternates: { canonical: "https://trinisystem.vercel.app" } };

const HOME_FAQS = [
  {
    q: "What is the Trini System phone number?",
    a: "You can call Trini System LLC at 1-347-953-1531 for printer repair and PC support anywhere in the USA, or start a chat on this site. Tell us your printer brand and model and what the screen says, and a technician will explain what can be fixed remotely.",
  },
  {
    q: "Do you offer Epson and Canon printer repair and PC support in the USA?",
    a: "Yes. We help with Epson and Canon printers remotely across the USA, including offline status, driver problems, Wi-Fi setup, error codes and scanner issues. We also fix slow or infected Windows computers in the same session.",
  },
  {
    q: "Is Trini System an authorized HP service center?",
    a: "No. Trini System LLC is an independent remote support company and is not affiliated with HP, Canon, Epson or Brother. If you need a manufacturer-authorized repair, for example under warranty, use HP's own service center locator at support.hp.com. We help with software, driver and connection problems that can be fixed remotely.",
  },
  {
    q: "How do I find an HP printer service center near me?",
    a: "HP lists authorized service centers on its Service Center Locator at support.hp.com. If your problem is offline status, drivers, Wi-Fi or a print queue, we can often fix it remotely without a trip. Broken parts need a hands-on technician.",
  },
  {
    q: "Is there an HP printer repair tool?",
    a: "HP offers a free tool called HP Print and Scan Doctor that fixes many connection and driver problems on Windows. Download it only from HP's own website. If it does not solve the problem, chat with us and we can walk through the next steps with you.",
  },
  {
    q: "How do I choose a printer repair and PC support service?",
    a: "Look for a company that tells you what it can fix before you pay, explains whether the problem is software or hardware, is clear about price, and never asks for your passwords. Be careful with pop-ups or search ads that ask you to call a number. We offer a free diagnosis and explain every step.",
  },
  {
    q: "Who can fix my printer remotely online?",
    a: "Trini System LLC technicians connect remotely to fix HP, Canon, Epson, and Brother printers across the USA. You stay at your computer and watch while we clear offline errors, reinstall drivers, fix print queues and set up Wi-Fi. If the problem is a broken physical part, we tell you before you pay, because that needs a hands-on technician.",
  },
  {
    q: "Which printer brands do you support remotely?",
    a: "We support HP, Canon, Epson, and Brother printers, including offline errors, driver problems, error codes and Wi-Fi setup. We also help with Samsung, Dell and Lexmark printers and with copiers on the software and network side.",
  },
  {
    q: "How does remote computer and printer help work?",
    a: "You chat with us, we connect to your computer with a one-time session while you watch, fix the problem, and disconnect when we are done. We never ask for your passwords. Remote help covers software, drivers, network settings, viruses and slow PCs. It cannot repair broken hardware.",
  },
  {
    q: "How fast is remote support and is the diagnosis free?",
    a: "The diagnosis is free, and most software problems are fixed in a single session. We are available 24/7 across all 50 US states.",
  },
  {
    q: "Do you remove viruses and malware remotely?",
    a: "Yes. We scan, remove malware and pop-up hijacks, and clean up browsers remotely, and we will tell you if a computer needs a hands-on repair instead.",
  },
  {
    q: "Can you help with Gmail, Facebook and GPS updates too?",
    a: "Yes. We walk you through Gmail and Facebook sign-in and security problems and update Garmin and TomTom GPS maps. We never ask for your password or verification codes.",
  },
];

const TRUST_STATS = [
  { val: "4.9★", label: "Google Rating",  color: "#fb923c" },
  { val: "47",   label: "5-Star Reviews", color: "#10b981" },
  { val: "2016", label: "Serving Since",     color: "#3b82f6" },
  { val: "50",   label: "US States",      color: "#8b5cf6" },
];



const HOME_FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  return (
    <div className="home-root">
      {/* ══ HERO ════════════════════════════════════════════════════════
         Fully server-rendered. The H1 is the LCP element, ships in HTML. */}
      <section className="relative bg-hero bg-grid overflow-hidden flex flex-col" style={{ minHeight: "100dvh" }} aria-label="Hero">
        {/* Aurora ribbon — animated conic gradient (instant, always visible) */}
        <div className="aurora" aria-hidden="true" />

        {/* Decorative orbs — pure CSS fallback, shown until/unless the 3D scene loads */}
        <div className="hero-orb hero-orb-1" aria-hidden="true" />
        <div className="hero-orb hero-orb-2" aria-hidden="true" />
        <div className="hero-orb hero-orb-3" aria-hidden="true" />
        <div className="hero-orb hero-orb-4" aria-hidden="true" />

        {/* Interactive 3D scene — lazy-loaded client-side, never blocks LCP.
            See SplineHeroBackground.tsx to swap in your own Spline design. */}

        <div className="relative z-10 flex-1 flex flex-col justify-center max-w-6xl mx-auto w-full px-4 pt-10 pb-16">

          {/* Main headline — LCP element. No animation delay on the critical text. */}
          <div className="text-center mb-6">
            <h1 className="font-black t-text leading-[1.05] tracking-tight"
              style={{ fontSize: "clamp(2.6rem,7vw,5rem)", textShadow: "0 4px 30px rgba(0,0,0,0.5)" }}>
              Remote Printer Repair &amp; PC Support
              <span className="block text-gradient-gold-shimmer" style={{ fontSize: "clamp(2.2rem,6vw,4.4rem)" }}>
                Across the USA — Fixed Today.
              </span>
            </h1>
            <p className="animate-fade-up delay-200 t-muted text-lg md:text-xl mt-5 max-w-2xl mx-auto">
              Trini System LLC technicians fix HP, Canon, Epson, and Brother printers, slow computers, GPS devices, Gmail, and Facebook remotely across the USA in minutes — senior-friendly, 24/7, with a free diagnosis.
            </p>
          </div>

          {/* Primary CTAs */}
          <div className="animate-fade-up delay-300 flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <a href={BOOKING_HREF}
              className="cta-glow-ring touch-target flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-black text-lg text-black transition-all hover:scale-105 active:scale-95"
              style={{ background: "linear-gradient(135deg, #f97316 0%, #ef4444 100%)", boxShadow: "0 8px 32px rgba(239,68,68,0.5)" }}>
              <span className="relative flex h-3 w-3" aria-hidden="true">
                <span className="hidden md:block animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500" />
              </span>
              💬 {BOOKING_LABEL}
            </a>
            <Link href="/how-to"
              className="glass-card touch-target flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-black text-lg t-text transition-all hover:scale-105 active:scale-95 hover:bg-white/10">
              📖 Browse Free Guides →
            </Link>
          </div>
          <p className="t-muted text-base mb-6">
            Prefer to talk? Call <a href="tel:+13479531531" className="font-bold underline">1-347-953-1531</a>. Free diagnosis, all 50 states.
          </p>

          {/* Search box — only client island on initial paint */}
          <div className="animate-fade-up delay-400">
            <HeroSearchIsland />
          </div>

          {/* Trust stats — 3D depth with glass background */}
          <div className="animate-fade-up delay-500 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mt-10 max-w-3xl mx-auto">
            {TRUST_STATS.map(t => (
              <div key={t.label} className="glass-card text-center rounded-2xl py-4 px-3">
                <div className="stat-3d text-2xl md:text-3xl font-black" style={{ color: t.color }}>{t.val}</div>
                <div className="t-faint text-[11px] font-mono tracking-wider mt-1 uppercase">{t.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 t-faint animate-bounce-arrow">
          <span className="text-xs font-mono tracking-widest uppercase">scroll</span>
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true"><path d="M19 9l-7 7-7-7"/></svg>
        </div>
      </section>

      {/* ══ SERVICES GRID — server-rendered, CSS-only 3D tilt ════ */}
      <section className="bg-section-dark py-20 px-4" aria-label="Services">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14 reveal">
            <div className="inline-flex items-center gap-2 rounded-full px-5 py-2 mb-6 text-xs font-mono tracking-widest uppercase"
              style={{ background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.3)", color: "#fb923c" }}>
              Remote Support · All 50 States
            </div>
            <h2 className="text-4xl md:text-5xl font-black t-text leading-tight">
              What can we fix<br />
              <span className="text-gradient-gold">for you today?</span>
            </h2>
            <p className="t-muted mt-4 text-lg max-w-xl mx-auto">
              Choose your problem to see the fix.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {SERVICES.map((s, idx) => (
              <Link
                key={s.href + s.label}
                href={s.href}
                className="service-card scroll-reveal magnetic click-ripple group relative block rounded-2xl p-5 overflow-hidden"
                style={{
                  animationDelay: `${idx * 0.06}s`,
                  background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
                  ["--card-color" as any]: s.color,
                  ["--card-glow" as any]: s.glow,
                }}
              >
                <div className="service-card-glow" aria-hidden="true" />
                <div className="service-card-accent" aria-hidden="true" />
                <div className="relative">
                  <div className="text-4xl mb-3 service-card-icon inline-block">{s.icon}</div>
                  <div className="font-black t-text text-lg mb-1">{s.label}</div>
                  <div className="t-muted text-xs font-mono tracking-wide">{s.sub}</div>
                  <div className="mt-4 flex items-center gap-1.5 text-sm font-semibold" style={{ color: s.color }}>
                    <span>Open guide</span>
                    <span className="service-card-arrow">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ Live status strip — streaming via Suspense ══ */}

      {/* ══ Below-fold sections — streamed via Suspense ══ */}
      <div >
        <Suspense fallback={<><SectionSkeleton /><div className="px-4 py-12" style={{ background: "#020005" }}><div className="max-w-6xl mx-auto"><GridSkeleton count={6} /></div></div></>}>
          <BelowFoldSections />
        </Suspense>
      </div>

      {/* ══ FAQ — server-rendered, visible, no JS needed ══ */}
      <section className="bg-section-dark py-16 px-4" aria-label="Frequently asked questions">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_FAQ_LD) }} />
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black t-text text-center mb-8">
            Frequently Asked Questions About Remote Tech Support
          </h2>
          <div className="space-y-3">
            {HOME_FAQS.map((f) => (
              <details key={f.q} className="glass-card rounded-2xl p-5">
                <summary className="font-black t-text cursor-pointer">{f.q}</summary>
                <p className="faq-answer t-muted mt-3 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="t-faint text-sm text-center mt-6">
            More answers: <Link href="/printer-offline-fix" className="underline">fix a printer that is offline</Link> · <Link href="/is-remote-computer-repair-safe" className="underline">is remote repair safe?</Link> · <Link href="/hp-printer-repair" className="underline">HP printer repair</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
