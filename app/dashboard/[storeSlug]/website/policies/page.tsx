import type { Metadata } from "next";
import { PoliciesForm } from "@/components/website-editor/PoliciesForm";
import { WebsitePageLayout } from "@/components/website-editor/WebsitePageLayout";
import { websiteFor } from "@/lib/store-website";
import { openShop, type ShopParams } from "../../open-shop";

// The website editor's Policies tab (17.15).

export const metadata: Metadata = {
  title: "Policies, your website",
};

export default function DashboardWebsitePoliciesPage({
  params,
}: PageProps<"/dashboard/[storeSlug]/website/policies">) {
  return (
    <WebsitePageLayout currentTab="policies">
      <ShopForm params={params} />
    </WebsitePageLayout>
  );
}

async function ShopForm({ params }: ShopParams) {
  const store = await openShop(params);

  return <PoliciesForm builtWebsite={websiteFor(store)} />;
}
