import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingForm } from "@/components/dashboard/LoadingForm";
import { BrandingSettingsForm } from "@/components/settings/BrandingSettingsForm";
import { SettingsPageLayout } from "@/components/settings/SettingsPageLayout";
import { websiteFor } from "@/lib/store-website";
import { openShop, type ShopParams } from "../../open-shop";

// The Branding tab of the settings: the logo, cover and colours, with a preview (ST1).

export const metadata: Metadata = {
  title: "Branding settings",
};

export default function DashboardBrandingSettingsPage({
  params,
}: PageProps<"/dashboard/[storeSlug]/settings/branding">) {
  return (
    <SettingsPageLayout currentTab="branding">
      <Suspense fallback={<LoadingForm />}>
        <ShopForm params={params} />
      </Suspense>
    </SettingsPageLayout>
  );
}

async function ShopForm({ params }: ShopParams) {
  const store = await openShop(params);

  return (
    <BrandingSettingsForm
      builtWebsite={websiteFor(store)}
      builtPictures={{ logo: store.logoSrc, cover: store.coverSrc }}
    />
  );
}
