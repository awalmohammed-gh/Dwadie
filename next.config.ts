import type { NextConfig } from "next";
import { sampleStore } from "./lib/sample-store";

// The dashboard's pages before each shop had its own (18.5). Their old
// addresses, such as /dashboard/products, open the example shop's.
const oldDashboardPages = "products|categories|analytics|subscription|settings|website";

const nextConfig: NextConfig = {
  // No Next.js badge on the page while developing: it sat on "Home" in the
  // phone's bottom bar (17.53). Errors still show.
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      { source: "/dashboard", destination: sampleStore.dashboardPath, permanent: false },
      {
        source: `/dashboard/:page(${oldDashboardPages})/:rest*`,
        destination: `${sampleStore.dashboardPath}/:page/:rest*`,
        permanent: false,
      },
    ];
  },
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
