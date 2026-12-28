import type { Metadata } from "next";
import { HomepageForm } from "@/components/website-editor/HomepageForm";
import { WebsitePageLayout } from "@/components/website-editor/WebsitePageLayout";
import { storeCategoryLinks, storeProductCards } from "@/lib/store-catalog";
import { websiteFor } from "@/lib/store-website";
import { openShop, type ShopParams } from "../open-shop";

// The website editor's Homepage tab (17.11). The sidebar's "Storefront" and
// the overview's "Customize storefront" open it.

export const metadata: Metadata = {
  title: "Your website",
};

export default function DashboardWebsitePage({
  params,
}: PageProps<"/dashboard/[storeSlug]/website">) {
  return (
    <WebsitePageLayout currentTab="homepage">
      <ShopForm params={params} />
    </WebsitePageLayout>
  );
}

async function ShopForm({ params }: ShopParams) {
  const store = await openShop(params);

  // Only what customers can see can be featured or linked to.
  const categories = storeCategoryLinks(store).map(({ slug, name }) => ({ slug, name }));
  const products = storeProductCards(store).map(({ slug, name }) => ({ slug, name }));

  return (
    <HomepageForm
      builtWebsite={websiteFor(store)}
      categories={categories}
      products={products}
    />
  );
}
