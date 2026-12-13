import type { Metadata } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import "./globals.css";
import "./animations.css";
import "./home-light.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollRevealProvider } from "@/components/ui/ScrollRevealProvider";
import { ScrollUI } from "@/components/ui/ScrollUI";

// Self-host font — removes the render-blocking Google Fonts request
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  preload: true,
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Arial", "sans-serif"],
});

const BASE_URL = "https://trinisystem.vercel.app";

export const metadata: Metadata = {
  title: {
    // Default title for HOMEPAGE only — 50 chars, fits Bing/Google SERP
    default: "Printer Repair & PC Support USA | Trini System LLC",
    // Template appends suffix to child pages — keep child titles ≤ 45 chars
    template: "%s | Trini System",
  },
  description:
    "Printer offline? PC slow? GPS not updating? Real technicians fix HP, Canon, Epson & Brother printers remotely in minutes. Free diagnosis. Chat with us.",
  authors: [{ name: "Trini System LLC" }],
  creator: "Trini System LLC",
  publisher: "Trini System LLC",
  metadataBase: new URL(BASE_URL),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    title: "Trini System LLC — Printer Repair & PC Support USA",
    description: "Expert printer repair & free PC optimizer. HP, Canon, Epson, Brother. All 50 US states. Chat with us.",
    siteName: "Trini System LLC",
    images: [
      {
        url: `${BASE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Trini System LLC — Printer Repair & PC Support",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trini System LLC — Printer Repair & PC Support",
    description: "Free TriniCleaner + expert printer repair. All 50 states.",
    creator: "@trinisystemllc",
    site: "@trinisystemllc",
    images: [`${BASE_URL}/og-image.png`],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/favicon.svg",
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large" as any,
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  verification: {
    other: {
      "msvalidate.01": ["FB3B439D2D61A515B724444ADBA619BD"],
    },
  },
};

/* ══════════════════════════════════════════════════════
   JSON-LD SCHEMAS — Multiple schemas for rich results
   1. LocalBusiness (Google Business connection + NAP)
   2. WebSite (sitelinks search box)
   3. Organization (Bing entity recognition)
══════════════════════════════════════════════════════ */

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": `${BASE_URL}/#business`,
  "name": "Trini System LLC",
  "alternateName": ["Trini System", "TriniSystem", "Trini System LLC Tech Support"],
  "description": "Expert remote printer repair & PC support for HP, Canon, Epson, Brother. Free TriniCleaner download. Serving all 50 states from Corona, Queens, NY.",
  "url": BASE_URL,
  "email": "trinisystemllc@gmail.com",
  "telephone": "+1-347-953-1531",
  "foundingDate": "2016",
  "priceRange": "$$",
  "currenciesAccepted": "USD",
  "paymentAccepted": "Cash, Credit Card, PayPal, Zelle",
  "image": `${BASE_URL}/og-image.png`,
  "logo": {
    "@type": "ImageObject",
    "url": `${BASE_URL}/logo.png`,
    "width": 512,
    "height": 512,
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "52-09 99th St Apt 8S",
    "addressLocality": "Corona",
    "addressRegion": "NY",
    "postalCode": "11368",
    "addressCountry": "US",
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 40.7459,
    "longitude": -73.8618,
  },
  "areaServed": [
    { "@type": "Country", "name": "United States" },
    { "@type": "AdministrativeArea", "name": "New York" },
    { "@type": "City", "name": "Corona" },
    { "@type": "City", "name": "Queens" },
  ],
  "serviceArea": {
    "@type": "GeoShape",
    "description": "All 50 US states — remote support available nationwide",
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
      "opens": "00:00",
      "closes": "23:59",
    },
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Tech Support Services",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "HP Printer Repair & Setup", "@id": `${BASE_URL}/hp-printer-repair` } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Canon Printer Repair", "@id": `${BASE_URL}/canon-printer-repair` } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Epson Printer Repair", "@id": `${BASE_URL}/epson-printer-repair` } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Printer Support & Diagnosis", "@id": `${BASE_URL}/printer-support` } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "GPS Map Update Help", "@id": `${BASE_URL}/gps-help` } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Computer Repair & Optimization", "@id": `${BASE_URL}/computer-help` } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Virus & Malware Removal", "@id": `${BASE_URL}/virus-removal` } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "TriniCleaner PC Optimizer (Free)", "@id": `${BASE_URL}/products` } },
    ],
  },
  "sameAs": [
    "https://share.google/1mtrJVk8Ya0PkjG76",
    "https://sites.google.com/view/trinisystemllc/Technical-Support-USA",
    "https://www.facebook.com/Trinisystem/",
    "https://www.youtube.com/@trinisystemllc",
    "https://www.tiktok.com/@trinisystemllc",
    "https://www.yelp.com/biz/trini-system-new-york",
  ],
};

// WebSite schema — enables sitelinks search box in Google
const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  "name": "Trini System LLC",
  "url": BASE_URL,
  "publisher": { "@id": `${BASE_URL}/#business` },
  "inLanguage": ["en-US", "es-US"],
};

// Organization schema — Bing Copilot and AI assistants use this to identify entities
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${BASE_URL}/#organization`,
  "name": "Trini System LLC",
  "url": BASE_URL,
  "telephone": "+1-347-953-1531",
  "logo": `${BASE_URL}/logo.png`,
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer support",
    "telephone": "+1-347-953-1531",
    "areaServed": "US",
    "availableLanguage": ["English", "Spanish"],
    "hoursAvailable": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
      "opens": "00:00",
      "closes": "23:59",
    },
  },
  "sameAs": localBusinessSchema.sameAs,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" data-theme="dark" suppressHydrationWarning className={inter.variable}>
      <head>
        {/* No-flash theme init — runs before paint, picks saved choice or system pref */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js');(function(){try{var t=localStorage.getItem('trini-theme');if(!t){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`,
          }}
        />
        {/* JSON-LD Schemas */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />

        {/* Google Tag Manager — deferred to lazyOnload (fires after page is idle, doesn't block LCP) */}
        <Script
          id="gtm-script"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-P5MQTQJ9');`,
          }}
        />
      </head>
      <body className="t-text antialiased font-sans theme-transition">
        {/* GTM noscript */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P5MQTQJ9"
            height="0" width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <ScrollRevealProvider />
        <ScrollUI />
        <a href="#main" className="skip-link">Skip to main content</a>
        <Navbar />
        <main id="main" className="min-h-screen">{children}</main>
        <Footer />
        {/* Every "#chat" link opens Tidio; falls back to /contact if it is blocked */}
        <Script id="open-chat" strategy="afterInteractive">{`
          window.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href$="#chat"]');if(!a)return;e.preventDefault();e.stopPropagation();
          if(window.tidioChatApi){window.tidioChatApi.open();return;}
          var t=setTimeout(function(){location.href='/contact'},5000);
          document.addEventListener('tidioChat-ready',function(){clearTimeout(t);window.tidioChatApi.open()},{once:true});},true);
        `}</Script>
        <Script src="https://code.tidio.co/3zbersj35tmzw3k5amu8wfhotnazgupv.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
