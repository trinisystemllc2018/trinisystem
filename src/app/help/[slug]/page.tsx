import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HELP_PAGES, ALL_HELP_SLUGS, SITE } from "@/lib/help";
import { HelpPageView } from "@/components/seo/HelpPageView";

export function generateStaticParams() {
  return ALL_HELP_SLUGS.map((slug) => ({ slug }));
}
export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const d = HELP_PAGES[params.slug];
  if (!d) return {};
  const url = `${SITE}/help/${d.slug}`;
  return {
    title: d.metaTitle,
    description: d.metaDescription,
    keywords: d.targetQueries,
    alternates: { canonical: url },
    openGraph: { title: d.metaTitle, description: d.metaDescription, url, type: "article" },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const d = HELP_PAGES[params.slug];
  if (!d) return notFound();
  return <HelpPageView data={d} />;
}
