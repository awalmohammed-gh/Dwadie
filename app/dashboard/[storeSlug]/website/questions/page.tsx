import type { Metadata } from "next";
import { QuestionsForm } from "@/components/website-editor/QuestionsForm";
import { WebsitePageLayout } from "@/components/website-editor/WebsitePageLayout";
import { websiteFor } from "@/lib/store-website";
import { openShop, type ShopParams } from "../../open-shop";

// The website editor's Questions tab (17.14).

export const metadata: Metadata = {
  title: "Questions, your website",
};

export default function DashboardWebsiteQuestionsPage({
  params,
}: PageProps<"/dashboard/[storeSlug]/website/questions">) {
  return (
    <WebsitePageLayout currentTab="questions">
      <ShopForm params={params} />
    </WebsitePageLayout>
  );
}

async function ShopForm({ params }: ShopParams) {
  const store = await openShop(params);

  return <QuestionsForm builtWebsite={websiteFor(store)} />;
}
