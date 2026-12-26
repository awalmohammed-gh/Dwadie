import type { Metadata } from "next";
import { PoliciesForm } from "@/components/website-editor/PoliciesForm";
import { WebsitePageLayout } from "@/components/website-editor/WebsitePageLayout";
import { storePolicyHref, websiteFor } from "@/lib/store-website";
import { amasFashion } from "@/lib/storefront";

// The website editor's Policies tab (17.15).

export const metadata: Metadata = {
  title: "Policies, your website",
};

export default function DashboardWebsitePoliciesPage() {
  return (
    <WebsitePageLayout currentTab="policies" pageHref={storePolicyHref(amasFashion, "delivery")}>
      <PoliciesForm builtWebsite={websiteFor(amasFashion)} />
    </WebsitePageLayout>
  );
}
