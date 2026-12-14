import type { Metadata } from "next";
import { BrandingSettingsForm } from "@/components/settings/BrandingSettingsForm";
import { SettingsPageLayout } from "@/components/settings/SettingsPageLayout";

// The Branding tab of the settings: the logo, cover and accent colour, with a preview (ST1).

export const metadata: Metadata = {
  title: "Branding settings",
};

export default function DashboardBrandingSettingsPage() {
  return (
    <SettingsPageLayout currentTab="branding">
      <BrandingSettingsForm />
    </SettingsPageLayout>
  );
}
