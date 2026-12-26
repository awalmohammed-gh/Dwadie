import type { Metadata } from "next";
import { StoryForm } from "@/components/website-editor/StoryForm";
import { WebsitePageLayout } from "@/components/website-editor/WebsitePageLayout";
import { storeAboutHref, websiteFor } from "@/lib/store-website";
import { amasFashion } from "@/lib/storefront";

// The website editor's Our story tab (17.12).

export const metadata: Metadata = {
  title: "Our story, your website",
};

export default function DashboardWebsiteStoryPage() {
  return (
    <WebsitePageLayout currentTab="story" pageHref={storeAboutHref(amasFashion)}>
      <StoryForm builtWebsite={websiteFor(amasFashion)} />
    </WebsitePageLayout>
  );
}
