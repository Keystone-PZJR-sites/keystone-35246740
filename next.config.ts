import { INGEST_PATH, regionNamed } from "@keystonepzjr/web-product-analytics/regions";
import type { NextConfig } from "next";
import { realpathSync } from "node:fs";
import path from "node:path";

const designSystem = realpathSync("node_modules/@keystonepzjr/marketing-design-system");

const nextConfig: NextConfig = {
  // A design system linked from its checkout sits beside the site, outside the root Turbopack reads.
  ...(designSystem.startsWith(process.cwd() + path.sep)
    ? {}
    : { turbopack: { root: path.dirname(process.cwd()) } }),
  // Cloudflare serves the images as they are.
  images: { unoptimized: true },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/gallery", destination: "/our-work?gallery=1", permanent: true },
      // The old site's pages, still linked from the console, sign-in screens, registrations and search.
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/pricing/:path*", destination: "/#pricing", permanent: true },
      { source: "/:page(company|contact|blog)/:path*", destination: "/", permanent: true },
    ];
  },
  // Analytics reach PostHog through the site's own origin, where a blocker that drops PostHog's
  // hosts lets them through. PostHog's paths end in a slash Next must not take off.
  async rewrites() {
    const region = regionNamed(process.env.NEXT_PUBLIC_POSTHOG_REGION);
    return [
      { source: `${INGEST_PATH}/static/:path*`, destination: `${region.assets}/static/:path*` },
      { source: `${INGEST_PATH}/:path*`, destination: `${region.ingest}/:path*` },
    ];
  },
  skipTrailingSlashRedirect: true,
  // These packages ship TypeScript source.
  transpilePackages: [
    "@keystonepzjr/marketing-design-system",
    "@keystone-sites/core",
    "@keystone-sites/services",
    "@keystone-sites/widgets",
  ],
};

export default nextConfig;
