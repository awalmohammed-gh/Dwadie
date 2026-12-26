import type { Metadata } from "next";
import { ContactForm } from "@/components/website-editor/ContactForm";
import { WebsitePageLayout } from "@/components/website-editor/WebsitePageLayout";
import { storeContactHref, websiteFor } from "@/lib/store-website";
import { amasFashion } from "@/lib/storefront";

// The website editor's Contact tab (17.13).

export const metadata: Metadata = {
  title: "Contact, your website",
};

export default function DashboardWebsiteContactPage() {
  return (
    <WebsitePageLayout currentTab="contact" pageHref={storeContactHref(amasFashion)}>
      <ContactForm builtWebsite={websiteFor(amasFashion)} />
    </WebsitePageLayout>
  );
}
