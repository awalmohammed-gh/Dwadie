import type { Metadata } from "next";
import { BusinessSettingsForm } from "@/components/settings/BusinessSettingsForm";
import { SettingsPageLayout } from "@/components/settings/SettingsPageLayout";

// The Business tab of the settings: the business profile and the contact details (ST1).

export const metadata: Metadata = {
  title: "Settings",
};

export default function DashboardSettingsPage() {
  return (
    <SettingsPageLayout currentTab="business">
      <BusinessSettingsForm />
    </SettingsPageLayout>
  );
}
