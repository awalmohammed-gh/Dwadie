import type { Metadata } from "next";
import { ContactForm } from "@/components/website-editor/ContactForm";
import { WebsitePageLayout } from "@/components/website-editor/WebsitePageLayout";
import { websiteFor } from "@/lib/store-website";
import { openShop, type ShopParams } from "../../open-shop";

// The website editor's Contact tab (17.13).

export const metadata: Metadata = {
  title: "Contact, your website",
};

export default function DashboardWebsiteContactPage({
  params,
}: PageProps<"/dashboard/[storeSlug]/website/contact">) {
  return (
    <WebsitePageLayout currentTab="contact">
      <ShopForm params={params} />
    </WebsitePageLayout>
  );
}

async function ShopForm({ params }: ShopParams) {
  const store = await openShop(params);

  return <ContactForm builtWebsite={websiteFor(store)} />;
}
