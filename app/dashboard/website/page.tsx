import type { Metadata } from "next";
import { HomepageForm } from "@/components/website-editor/HomepageForm";
import { WebsitePageLayout } from "@/components/website-editor/WebsitePageLayout";
import { storeCategoryLinks, storeProductCards } from "@/lib/store-catalog";
import { websiteFor } from "@/lib/store-website";
import { amasFashion, storefrontHref } from "@/lib/storefront";

// The website editor's Homepage tab (17.11). The sidebar's "Storefront" and
// the overview's "Customize storefront" open it.

export const metadata: Metadata = {
  title: "Your website",
};

export default function DashboardWebsitePage() {
  // Only what customers can see can be featured or linked to.
  const categories = storeCategoryLinks(amasFashion).map(({ slug, name }) => ({ slug, name }));
  const products = storeProductCards(amasFashion).map(({ slug, name }) => ({ slug, name }));

  return (
    <WebsitePageLayout currentTab="homepage" pageHref={storefrontHref(amasFashion)}>
      <HomepageForm
        builtWebsite={websiteFor(amasFashion)}
        categories={categories}
        products={products}
      />
    </WebsitePageLayout>
  );
}
