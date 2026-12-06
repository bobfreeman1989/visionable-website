/** @type {import('next').NextConfig} */

// City pages retired when the service area was narrowed (2026-10). Permanent redirects pass their link equity to /areas
// instead of leaving 404s in Google's index.
const retiredCities = [
  "newark",
  "union-city",
  "hayward",
  "san-ramon",
  "dublin",
  "pleasanton",
  "danville",
  "walnut-creek",
  "concord",
  // Dropped from the service area 2026-10-22. No Search Console impressions
  // in 16 months, but the page was live, so it still gets a permanent redirect.
  "milpitas",
];

const nextConfig = {
  images: {
    formats: ["image/webp"],
    minimumCacheTTL: 31536000,
  },
  async headers() {
    // Inline scripts are needed for the JSON-LD blocks, the deferred gtag
    // loader and Next's own hydration data, hence 'unsafe-inline'. `next dev`
    // also evals its webpack/React Refresh modules, so 'unsafe-eval' is added
    // for the dev server only; production builds never get it.
    const devEval = process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : "";
    const csp = [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${devEval} https://*.googletagmanager.com https://va.vercel-scripts.com`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com https://*.g.doubleclick.net https://www.google.com",
      "font-src 'self' data:",
      // Google's documented GA4 endpoints, including the bare analytics.google.com
      // host that the *. wildcard does not cover.
      "connect-src 'self' https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://*.googletagmanager.com https://*.g.doubleclick.net https://www.google.com https://vitals.vercel-insights.com",
      "frame-ancestors 'self'",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
    ].join("; ");
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
        ],
      },
      {
        // Font files are versioned by name (-v1); ship a new name to change one.
        source: "/fonts/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async redirects() {
    return [
      {
        // www served the same pages with a 200, and Search Console showed the
        // home page indexed under both hosts. One permanent hop to the apex.
        source: "/:path*",
        has: [{ type: "host", value: "www.visionablelandscaping.com" }],
        destination: "https://visionablelandscaping.com/:path*",
        permanent: true,
      },
      {
        // Vercel's default project hostname served the whole site with a 200.
        // AI engines cited the old project's vercel.app address as a source
        // (2026-11), so this one gets a permanent hop too. The value is an
        // anchored match on the exact host, so PR preview hosts
        // (visionable-clean-git-<branch>-<team>.vercel.app) are not redirected.
        source: "/:path*",
        has: [{ type: "host", value: "visionable-clean\\.vercel\\.app" }],
        destination: "https://visionablelandscaping.com/:path*",
        permanent: true,
      },
      {
        // The post was retitled to drop the year stamp; the old URL is indexed.
        source: "/blog/5-landscaping-trends-2024",
        destination: "/blog/silicon-valley-backyard-landscaping-trends",
        permanent: true,
      },
      {
        // Retired DIY lawn-care guide outside our design-build focus.
        source: "/blog/spring-lawn-care-guide",
        destination: "/blog",
        permanent: true,
      },
      {
        // Thin 2024 blog posts consolidated into their matching service pages (2026-12).
        source: "/blog/how-to-choose-pavers",
        destination: "/services/paver-installation",
        permanent: true,
      },
      {
        source: "/blog/outdoor-lighting-ideas",
        destination: "/services/outdoor-lighting",
        permanent: true,
      },
      {
        source: "/blog/artificial-turf-pros-cons",
        destination: "/services/artificial-turf",
        permanent: true,
      },
      ...retiredCities.map((slug) => ({
        source: `/areas/${slug}`,
        destination: "/areas",
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
