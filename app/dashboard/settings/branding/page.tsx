import type { Metadata } from "next";
import { BrandingSettingsForm } from "@/components/settings/BrandingSettingsForm";
import { SettingsPageLayout } from "@/components/settings/SettingsPageLayout";
import { websiteFor } from "@/lib/store-website";
import { amasFashion } from "@/lib/storefront";

// The Branding tab of the settings: the logo, cover and colours, with a preview (ST1).

export const metadata: Metadata = {
  title: "Branding settings",
};

export default function DashboardBrandingSettingsPage() {
  return (
    <SettingsPageLayout currentTab="branding">
      <BrandingSettingsForm
        builtWebsite={websiteFor(amasFashion)}
        builtPictures={{ logo: amasFashion.logoSrc, cover: amasFashion.coverSrc }}
      />
    </SettingsPageLayout>
  );
}
