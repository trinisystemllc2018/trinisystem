import { MetadataRoute } from "next";

// One rule covers Googlebot, Bingbot and AI crawlers (GPTBot, ClaudeBot, PerplexityBot)
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/indexnow"] }],
    sitemap: "https://trinisystem.vercel.app/sitemap.xml",
  };
}
