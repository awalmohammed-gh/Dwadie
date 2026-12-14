import type { ReactNode } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { SettingsHeader } from "@/components/settings/SettingsHeader";
import { SettingsNavigation } from "@/components/settings/SettingsNavigation";
import type { SettingsTabKey } from "@/lib/settings";

// The frame of every settings tab (ST1): the dashboard around it, the
// heading (12.1), the tabs (12.3) 24px below, then the tab's own content
// 24px under the tabs.
//
// The Branding tab is where "Storefront" in the sidebar leads (ST2), so
// that tab highlights "Storefront" there; the others highlight "Settings".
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
  let sidebarPage: "settings" | "storefront" = "settings";
  if (currentTab === "branding") {
    sidebarPage = "storefront";
  }

  return (
    <DashboardLayout currentPage={sidebarPage}>
      <SettingsHeader />
      <SettingsNavigation current={currentTab} className={navigationStyles} />
      <div className={contentStyles}>{children}</div>
    </DashboardLayout>
  );
}
