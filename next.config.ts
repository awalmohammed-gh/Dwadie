import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // No Next.js badge on the page while developing: it sat on "Home" in the
  // phone's bottom bar (17.53). Errors still show.
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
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
