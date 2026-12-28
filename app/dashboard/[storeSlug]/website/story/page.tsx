import type { Metadata } from "next";
import { StoryForm } from "@/components/website-editor/StoryForm";
import { WebsitePageLayout } from "@/components/website-editor/WebsitePageLayout";
import { websiteFor } from "@/lib/store-website";
import { openShop, type ShopParams } from "../../open-shop";

// The website editor's Our story tab (17.12).

export const metadata: Metadata = {
  title: "Our story, your website",
};

export default function DashboardWebsiteStoryPage({
  params,
}: PageProps<"/dashboard/[storeSlug]/website/story">) {
  return (
    <WebsitePageLayout currentTab="story">
      <ShopForm params={params} />
    </WebsitePageLayout>
  );
}

async function ShopForm({ params }: ShopParams) {
  const store = await openShop(params);

  return <StoryForm builtWebsite={websiteFor(store)} />;
}
