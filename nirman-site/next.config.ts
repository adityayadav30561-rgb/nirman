import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // /tools/ has one tool for now (docs/sections/p6-seo-audit.md).
  async redirects() {
    return [
      { source: "/tools", destination: "/tools/seo-audit/", permanent: false },
      // SEO projects taken off the site (user, 2026-11-30): old links go to the list.
      { source: "/work/seo/7-seas-matrix", destination: "/work/seo/", permanent: true },
      { source: "/work/seo/fresh-light-photography", destination: "/work/seo/", permanent: true },
    ];
  },
  /* config options here */
  // Handoff URL rule: lowercase, hyphens, trailing slash (/about -> /about/).
  trailingSlash: true,
  cacheComponents: true,
  // The PDF library for the SEO audit report runs on the server only and must not be bundled.
  serverExternalPackages: ["@react-pdf/renderer"],
  partialPrefetching: true,
  images: {
    qualities: [70, 80],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
