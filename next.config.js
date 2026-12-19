/** @type {import('next').NextConfig} */
const nextConfig = {
  // Compress responses with gzip/brotli
  compress: true,

  // Strip console.* in production
  compiler: {
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,
  },

  // SWC minification — faster + smaller than Terser
  swcMinify: true,

  poweredByHeader: false,
  generateEtags: true,
  reactStrictMode: true,

  experimental: {
    // Tree-shake icon and animation libraries
    optimizePackageImports: ["framer-motion", "lucide-react", "react-dom"],
  },

  // Built-in image optimization
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [375, 640, 768, 1024, 1280, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
    dangerouslyAllowSVG: false,
    domains: [],
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/fonts/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/:path*\\.(jpg|jpeg|png|webp|avif|svg|ico)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },

  async redirects() {
    return [
      { source: "/book", destination: "/contact", permanent: true },
      { source: "/downloads", destination: "/computer-help", permanent: false },
      { source: "/products", destination: "/computer-help", permanent: false },
      { source: "/sitemap-static.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/index", destination: "/", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/fix", destination: "/printer-support", permanent: true },
      { source: "/support", destination: "/printer-support", permanent: false },
      { source: "/hp-offline", destination: "/hp-printer-offline", permanent: true },
      { source: "/printer-not-printing", destination: "/printer-wont-print", permanent: true },
      { source: "/windows-slow", destination: "/windows-11-slow-fix", permanent: true },
      { source: "/brother", destination: "/brother-printer-repair", permanent: false },
      { source: "/compare", destination: "/comparison", permanent: false },
    ];
  },
};

module.exports = nextConfig;
