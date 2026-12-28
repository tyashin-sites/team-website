import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';
initOpenNextCloudflareForDev();

// The project's Tyashin slug subdomain — where the platform serves the
// platform-owned paths (brand-kit.css, sitemap.xml, robots.txt, RSS). In
// production via Tyashin dispatch these rewrites are no-ops (dispatch
// intercepts first); they only matter for direct *.workers.dev access.
const SLUG_HOST = "https://team-website.sites.tyashin.com";

const nextConfig = {
  images: {
    remotePatterns: [
      // Exact hosts only, never '**': with a wildcard /_next/image fetches and
      // re-serves ANY https image from this domain (open proxy; VAPT 2026-10-27).
      { protocol: 'https' as const, hostname: 'website-api.tyashin.com' },
      { protocol: 'https' as const, hostname: '*.tyashin.com' },
      { protocol: 'https' as const, hostname: '*.thridify.com' },
    ],
  },
  // Type errors fail the build on purpose. (No eslint key: Next 16 removed
  // it and next build no longer lints.)
  typescript: { ignoreBuildErrors: false },
  env: {
    NEXT_PUBLIC_SITE_DOMAIN: process.env.NEXT_PUBLIC_SITE_DOMAIN || "team-website.sites.tyashin.com",
  },
  // Insights moved to the Tyashin blog. Old addresses keep working with a 301.
  async redirects() {
    return [
      { source: '/insights', destination: '/blog', statusCode: 301 as const },
      { source: '/insights/:slug', destination: '/blog/:slug', statusCode: 301 as const },
    ];
  },
  async rewrites() {
    return [
      { source: '/brand-kit.css', destination: `${SLUG_HOST}/brand-kit.css` },
      { source: '/tyashin-runtime.js', destination: `${SLUG_HOST}/tyashin-runtime.js` },
      { source: '/sitemap.xml', destination: `${SLUG_HOST}/sitemap.xml` },
      { source: '/blog/rss.xml', destination: `${SLUG_HOST}/blog/rss.xml` },
      { source: '/rss.xml', destination: `${SLUG_HOST}/rss.xml` },
      { source: '/feed', destination: `${SLUG_HOST}/feed` },
      { source: '/feed.xml', destination: `${SLUG_HOST}/feed.xml` },
    ];
  },
};

export default nextConfig;
