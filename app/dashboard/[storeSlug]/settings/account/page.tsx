import type { Metadata } from "next";
import { AccountSettingsForm } from "@/components/settings/AccountSettingsForm";
import { SettingsPageLayout } from "@/components/settings/SettingsPageLayout";

// The Account tab of the settings: the owner's details and password (ST1).

export const metadata: Metadata = {
  title: "Account settings",
};

export default function DashboardAccountSettingsPage() {
  return (
    <SettingsPageLayout currentTab="account">
      <AccountSettingsForm />
    </SettingsPageLayout>
  );
}
