import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Static export for Cloudflare Pages */
  output: "export",

  /* Disable image optimization for static export compatibility */
  images: {
    unoptimized: true,
  },

  /* Trailing slash for cleaner static URLs */
  trailingSlash: true,
};

export default nextConfig;
