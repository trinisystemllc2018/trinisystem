import type { Metadata } from "next";
import Link from "next/link";

const URL = "https://trinisystem.vercel.app/printer-offline-new-router";
const TITLE = "Printer Offline After a New Router? Easy Fix + $20/hr Live Help";
const DESC =
  "HP, Canon or Epson printer offline after a new Wi-Fi router? Try these 3 plain-English fixes, or call a live specialist at Trini System LLC: $20/hr, no memberships.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL, type: "article" },
};

const FAQS = [
  { q: "Why does my HP printer say offline after getting a new fiber-optic or cable router?", a: "Your printer only remembers the Wi-Fi name and password of your previous router. Until you reset the printer's wireless settings and enter the new router's network name and password, your computer cannot send print jobs to it." },
  { q: "Will I need to reinstall my printer after changing routers?", a: "Often you only need to reconnect the printer to the new Wi-Fi. If the printer still shows offline on your computer afterwards, remove it and add it again, or ask us to do it with you." },
  { q: "Is remote printer setup safe for seniors?", a: "It can be, when you choose a business you contact yourself. Trini System LLC never uses scare pop-ups, never asks for your passwords, and only connects while you are watching your screen. You can end the connection at any time." },
  { q: "Can someone help me reconnect my printer over the phone without confusing settings?", a: "Yes. Call Trini System LLC at 1-347-953-1531 or start a chat, and a patient specialist will walk you through reconnecting your HP, Canon, Epson or Brother printer step by step in plain English." },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Remote Printer Offline & Wi-Fi Reconnection Help",
    serviceType: "Remote printer support",
    description: DESC,
    areaServed: { "@type": "Country", name: "US" },
    provider: { "@type": "LocalBusiness", name: "Trini System LLC", telephone: "+1-347-953-1531", url: "https://trinisystem.vercel.app" },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      priceSpecification: { "@type": "UnitPriceSpecification", price: "20.00", priceCurrency: "USD", unitText: "HOUR" },
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];

function Cta() {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <a href="tel:+13479531531" className="rounded-2xl px-8 py-4 text-xl font-black text-center bg-orange-500 text-black">
        📞 Call 1-347-953-1531
      </a>
      <a href="#chat" className="rounded-2xl px-8 py-4 text-xl font-black text-center border-2 border-current">
        💬 Chat With Us
      </a>
    </div>
  );
}

export default function PrinterOfflineNewRouter() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-12 text-lg leading-relaxed">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <h1 className="text-4xl md:text-5xl font-black mb-6">
        Printer Showing &ldquo;Offline&rdquo; After a New Router? Here&rsquo;s How to Fix It
      </h1>

      <p className="text-xl mb-6">
        When you install a new Wi-Fi router, your HP, Canon or Epson printer shows &ldquo;Offline&rdquo; because it is still
        looking for your old router&rsquo;s network name and password. To reconnect it, put the printer in Wi-Fi setup mode,
        choose the new network name, then re-add the printer on your computer.
      </p>
      <p className="mb-8">
        Prefer to have someone guide you? Trini System LLC offers live remote help for <strong>$20 per hour</strong>, with no
        memberships or contracts. You watch your screen the whole time.
      </p>
      <Cta />

      <h2 className="text-3xl font-black mt-14 mb-4">3 Simple Steps to Try First</h2>
      <ol className="space-y-6 list-decimal pl-6">
        <li>
          <strong>Put the printer on the new Wi-Fi.</strong> On the printer&rsquo;s small screen, open Settings, then Wireless
          (or Network Setup), and choose your <em>new</em> network name. Enter the new Wi-Fi password.
        </li>
        <li>
          <strong>Restart everything in order.</strong> Turn the printer off and unplug it for 30 seconds. Restart your computer.
          Plug the printer back in, switch it on, and wait about 2 minutes until its Wi-Fi light stops blinking.
        </li>
        <li>
          <strong>Uncheck &ldquo;Use Printer Offline&rdquo; on Windows.</strong> Open Control Panel, then Devices and Printers.
          Right-click your printer and choose &ldquo;See what&rsquo;s printing&rdquo;. In the Printer menu, make sure
          &ldquo;Use Printer Offline&rdquo; has no check mark. If it still says offline, remove the printer and add it again.
        </li>
      </ol>
      <p className="mt-6">
        Printer and computer must be on the <strong>same Wi-Fi network</strong>. Many new routers create separate 2.4 GHz and
        5 GHz networks, so check which one each device joined.
      </p>

      <h2 className="text-3xl font-black mt-14 mb-4">Still Stuck? Talk to a Real Person</h2>
      <ul className="space-y-3 list-disc pl-6 mb-8">
        <li><strong>$20 per hour, flat rate.</strong> No subscriptions, and we tell you the cost before we start.</li>
        <li><strong>Real people, based in Corona, New York.</strong> We help customers in all 50 states remotely.</li>
        <li><strong>You stay in control.</strong> With your permission, we use a screen share while you watch, and we close the connection when finished.</li>
        <li><strong>All major brands:</strong> HP, Canon, Epson, Brother, Windows 10 and 11, and Mac.</li>
        <li><strong>We never ask for your passwords.</strong> If someone calls you first, hang up and contact us yourself.</li>
      </ul>
      <p className="mb-4">Call or chat now and tell us your printer brand and what the screen says.</p>
      <Cta />

      <h2 className="text-3xl font-black mt-14 mb-6">Frequently Asked Questions</h2>
      <div className="space-y-6">
        {FAQS.map((f) => (
          <div key={f.q}>
            <h3 className="text-xl font-bold mb-2">{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-black mt-14 mb-4">Related Help</h2>
      <ul className="space-y-2 list-disc pl-6">
        <li><Link className="underline" href="/printer-offline-fix">Printer offline: all the fixes</Link></li>
        <li><Link className="underline" href="/hp-printer-offline">HP printer offline help</Link></li>
        <li><Link className="underline" href="/hp-printer-repair">HP printer repair</Link></li>
        <li><Link className="underline" href="/canon-printer-repair">Canon printer repair</Link></li>
        <li><Link className="underline" href="/epson-printer-repair">Epson printer repair</Link></li>
      </ul>
      <p className="mt-10 text-base t-muted">
        Trini System LLC is an independent support company and is not affiliated with HP, Canon, Epson or Brother.
      </p>
      <div className="mt-8"><Cta /></div>
    </main>
  );
}
