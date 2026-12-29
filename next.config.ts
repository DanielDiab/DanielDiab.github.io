import type { NextConfig } from "next";

// Static export so GitHub Pages can serve the site from danieldiab.github.io.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  // Two root layouts, one per language, leave the 404 without one: app/global-not-found.tsx brings its own.
  experimental: { globalNotFound: true },
};

export default nextConfig;
