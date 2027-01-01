import type { NextConfig } from "next";

const headers = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const production = process.env.VERCEL_ENV === "production";

const config: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  poweredByHeader: false,
  headers: async () => [{ source: "/:path*", headers }],
  // /watch is the public name of the channel page; /tv is the section inside it.
  redirects: async () => [{ source: "/watch", destination: "/tv", permanent: false }],
  // Demonstration media ships with the repository but is never served on the production deployment.
  rewrites: async () => ({ beforeFiles: production ? [{ source: "/demo/:path*", destination: "/not-available" }] : [], afterFiles: [], fallback: [] }),
};
export default config;
