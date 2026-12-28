import type { Metadata } from "next";
import { SectionsForm } from "@/components/website-editor/SectionsForm";
import { WebsitePageLayout } from "@/components/website-editor/WebsitePageLayout";
import { storeCategoryLinks, storeProductCards } from "@/lib/store-catalog";
import { websiteFor } from "@/lib/store-website";
import { openShop, type ShopParams } from "../../open-shop";

// The website editor's Sections tab (18.9): what the homepage shows.

export const metadata: Metadata = {
  title: "Sections, your website",
};

export default function DashboardWebsiteSectionsPage({
  params,
}: PageProps<"/dashboard/[storeSlug]/website/sections">) {
  return (
    <WebsitePageLayout currentTab="sections">
      <ShopForm params={params} />
    </WebsitePageLayout>
  );
}

async function ShopForm({ params }: ShopParams) {
  const store = await openShop(params);

  // Only what customers can see can be put on the homepage.
  return (
    <SectionsForm
      store={store}
      builtWebsite={websiteFor(store)}
      categories={storeCategoryLinks(store)}
      cards={storeProductCards(store)}
    />
  );
}
