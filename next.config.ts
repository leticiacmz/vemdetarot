import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Static export for GitHub Pages */
  output: "export",
  basePath: "/vemdetarot",

  /* Disable image optimization for static export compatibility */
  images: {
    unoptimized: true,
  },

  /* Trailing slash for cleaner static URLs */
  trailingSlash: true,
};

export default nextConfig;
