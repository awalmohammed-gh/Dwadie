"use client";

import type { ReactNode } from "react";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DesktopSidebar } from "@/components/dashboard/DesktopSidebar";
import { MobileSidebarDrawer } from "@/components/dashboard/MobileSidebarDrawer";
import { SidebarContent } from "@/components/dashboard/SidebarContent";
import { useVendorDashboard } from "@/components/dashboard/VendorDashboardProvider";
import {
  dashboardPageLabels,
  type DashboardBusiness,
  type DashboardPageKey,
} from "@/lib/dashboard";

// The frame around every dashboard page (7.13): the sidebar, the header and
// a light grey-green area for the page's own content.
//
//   DashboardLayout  the open shop's dashboard (VendorDashboardProvider)
//   DashboardFrame   any business, for a newly set up store (17.37)
//
// Client Component: the open shop reaches it through React context.
//
// Each dashboard page wraps itself in this and says which page it is, so the
// sidebar can highlight it and the header can name it (DL1). That's simpler
// than reading the address in the browser, and lets the whole frame be built
// ahead of time.
//
//   below 1024px → no sidebar; the header's menu button opens it as a drawer
//   1024px+      → the 248px sidebar on the left, the header and content beside it

type DashboardLayoutProps = {
  /** The page being shown. Its sidebar link is highlighted. */
  currentPage: DashboardPageKey;
  /** The page's content. */
  children: ReactNode;
};

type DashboardFrameProps = DashboardLayoutProps & {
  /** The business shown in the frame. */
  business: DashboardBusiness;
};

// ── Styles ───────────────────────────────────────────────────

// The whole screen, a very light grey-green (#F7F8F5) (DL2).
const pageBackground = "min-h-dvh bg-[#f7f8f5]";

// Everything right of the sidebar. From 1024px, 248px of left padding
// leaves room for the fixed sidebar (DesktopSidebar is w-62, 248px).
const mainColumn = "flex min-h-dvh flex-col lg:pl-62";

// The content area: 16px from the edges on phones, 24px on tablets and 32px
// on laptops, 28px from the top on laptops. It scrolls with the window,
// under the sticky header (DL3).
const contentArea = "flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-7";

// Wide screens: the content stops growing at 1280px, so lines and cards
// don't stretch too far.
const contentWidth = "mx-auto w-full max-w-7xl";

export function DashboardLayout(props: DashboardLayoutProps) {
  const { business } = useVendorDashboard();
  return <DashboardFrame business={business} {...props} />;
}

export function DashboardFrame({ currentPage, business, children }: DashboardFrameProps) {
  const mobileNavigation = (
    <MobileSidebarDrawer>
      <SidebarContent currentPage={currentPage} business={business} />
    </MobileSidebarDrawer>
  );

  return (
    <div className={pageBackground}>
      <DesktopSidebar currentPage={currentPage} business={business} />

      <div className={mainColumn}>
        <DashboardHeader
          mobileNavigation={mobileNavigation}
          business={business}
          pageLabel={dashboardPageLabels[currentPage]}
        />

        <main className={contentArea}>
          <div className={contentWidth}>{children}</div>
        </main>
      </div>
    </div>
  );
}
