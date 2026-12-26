import type { Metadata } from "next";
import { QuestionsForm } from "@/components/website-editor/QuestionsForm";
import { WebsitePageLayout } from "@/components/website-editor/WebsitePageLayout";
import { storeFaqHref, websiteFor } from "@/lib/store-website";
import { amasFashion } from "@/lib/storefront";

// The website editor's Questions tab (17.14).

export const metadata: Metadata = {
  title: "Questions, your website",
};

export default function DashboardWebsiteQuestionsPage() {
  return (
    <WebsitePageLayout currentTab="questions" pageHref={storeFaqHref(amasFashion)}>
      <QuestionsForm builtWebsite={websiteFor(amasFashion)} />
    </WebsitePageLayout>
  );
}
