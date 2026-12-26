import type { MetadataRoute } from "next";
import { siteAddress } from "@/lib/site-address";

// What search engines may read, at /robots.txt (17.20): everything. Pages
// that shouldn't be listed say so themselves ("noindex"), and a search
// engine must be able to open a page to see that.

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteAddress()}/sitemap.xml`,
  };
}
