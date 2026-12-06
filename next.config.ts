import type { NextConfig } from 'next';

// Set COMING_SOON_HOME=true at build time to make "/" show the coming soon page.
// Unset it (or set to false) and rebuild to restore the normal home page.
const comingSoonHome = process.env.COMING_SOON_HOME === 'true';

// Static export -> ./out  (deployed as-is to Cloudflare Pages)
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,        // /documents/ -> documents/index.html (no redirects needed on Pages)
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  env: { COMING_SOON_HOME: comingSoonHome ? 'true' : 'false' },
};

export default nextConfig;