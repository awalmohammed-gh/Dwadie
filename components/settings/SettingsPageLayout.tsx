import type { ReactNode } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { SettingsHeader } from "@/components/settings/SettingsHeader";
import { SettingsNavigation } from "@/components/settings/SettingsNavigation";
import type { SettingsTabKey } from "@/lib/settings";

// The frame of every settings tab (ST1): the dashboard around it, the
// heading (12.1), the tabs (12.3) 24px below, then the tab's own content
// 24px under the tabs.
//
// Every tab highlights "Settings" in the sidebar. "Storefront" there leads
// to the website editor (17.10), which replaced ST2.
//
// Server Component: no state.

type SettingsPageLayoutProps = {
  /** The tab whose page this is. */
  currentTab: SettingsTabKey;
  children: ReactNode;
};

// 24px from the heading to the tabs, and from the tabs to the content.
const navigationStyles = "mt-6";
const contentStyles = "mt-6";

export function SettingsPageLayout({ currentTab, children }: SettingsPageLayoutProps) {
  return (
    <DashboardLayout currentPage="settings">
      <SettingsHeader />
      <SettingsNavigation current={currentTab} className={navigationStyles} />
      <div className={contentStyles}>{children}</div>
    </DashboardLayout>
  );
}
