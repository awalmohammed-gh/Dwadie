import type { ReactNode } from "react";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DesktopSidebar } from "@/components/dashboard/DesktopSidebar";
import { MobileSidebarDrawer } from "@/components/dashboard/MobileSidebarDrawer";
import { SidebarContent } from "@/components/dashboard/SidebarContent";
import {
  dashboardPageLabels,
  sampleBusiness,
  type DashboardPageKey,
} from "@/lib/dashboard";

type DashboardLayoutProps = {
  /** The page being shown. Its sidebar link is highlighted. */
  currentPage: DashboardPageKey;
  /** The page's content. */
  children: ReactNode;
};

export function DashboardLayout({ currentPage, children }: DashboardLayoutProps) {
  const mobileNavigation = (
    <MobileSidebarDrawer>
      <SidebarContent currentPage={currentPage} />
    </MobileSidebarDrawer>
  );

  return (
    <div className="min-h-dvh bg-[#f7f8f5]">
      <DesktopSidebar currentPage={currentPage} />

      <div className="flex min-h-dvh flex-col lg:pl-62">
        <DashboardHeader
          mobileNavigation={mobileNavigation}
          storeUrl={sampleBusiness.storeUrl}
          ownerName={sampleBusiness.ownerName}
          unreadNotifications={sampleBusiness.unreadNotifications}
          pageLabel={dashboardPageLabels[currentPage]}
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
          <div className="mx-auto w-full max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
