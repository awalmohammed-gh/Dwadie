import type { Metadata } from "next";
import { SocialSettingsForm } from "@/components/settings/SocialSettingsForm";
import { SettingsPageLayout } from "@/components/settings/SettingsPageLayout";

// The Social links tab of the settings: the store's social accounts (ST1).

export const metadata: Metadata = {
  title: "Social links settings",
};

export default function DashboardSocialSettingsPage() {
  return (
    <SettingsPageLayout currentTab="social">
      <SocialSettingsForm />
    </SettingsPageLayout>
  );
}
