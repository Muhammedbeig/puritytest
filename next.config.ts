import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Blueprint URLs all end in a slash (e.g. /score-meaning/).
  trailingSlash: true,
  poweredByHeader: false,
  experimental: {
    // Run Turbopack's loader/PostCSS workers as threads instead of child processes that talk over loopback TCP.
    // Shared hosts (e.g. hPanel Node.js builds) block those local sockets and fail with ECONNREFUSED.
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Never index API responses or generated OG images, but do not block them in robots.txt.
      { source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }] },
      { source: "/og/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
    ];
  },
  async redirects() {
    return [
      { source: "/parents-guide", destination: "/parents-safety-guide/", permanent: true },
      { source: "/score", destination: "/score-meaning/", permanent: true },
      { source: "/average", destination: "/average-score/", permanent: true },
      { source: "/clean", destination: "/clean-rice-purity-test/", permanent: true },
    ];
  },
};

export default nextConfig;
