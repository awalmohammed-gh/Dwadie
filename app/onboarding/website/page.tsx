import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import { NewStoreWebsite } from "@/components/onboarding/NewStoreWebsite";
import { dwadieMarketplaceLink, dwadieWebsiteCredit } from "@/lib/store-website";

// The empty website of the store set up in this browser (17.37), from the
// "See your website" button.
//
// TEMPORARY until the backend keeps stores: then the vendor sees it at the
// store's own link, which already shows the same page for a store with no
// products (app/[storeSlug]/layout.tsx).

const fraunces = Fraunces({
  variable: "--font-store-heading",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Your new website",
  robots: { index: false },
};

export default function NewStoreWebsitePage() {
  return (
    <NewStoreWebsite
      dwadieLinks={[dwadieWebsiteCredit, dwadieMarketplaceLink]}
      headingFontClassName={fraunces.variable}
    />
  );
}
