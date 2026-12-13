import type { ReactElement } from "react";
import {
  ChartColumn,
  CreditCard,
  LayoutDashboard,
  Package,
  Settings,
  Store,
  Tags,
} from "lucide-react";
import { BusinessWorkspace } from "@/components/dashboard/BusinessWorkspace";
import { SidebarBrand } from "@/components/dashboard/SidebarBrand";
import { SidebarFooter } from "@/components/dashboard/SidebarFooter";
import { SidebarNavigationGroup } from "@/components/dashboard/SidebarNavigationGroup";
import { SidebarNavigationItem } from "@/components/dashboard/SidebarNavigationItem";
import {
  dashboardPageGroups,
  sampleBusiness,
  type DashboardPageKey,
} from "@/lib/dashboard";

// Everything inside the dashboard sidebar, top to bottom: logo, business,
// pages and footer (SN6). Server Component: no state.
//
// Drawn twice on the page, once by DesktopSidebar (7.6) and once by
// MobileSidebarDrawer (7.7), so both always show the same links. Only one is
// ever visible: the other is hidden from everyone, screen readers included.

type SidebarContentProps = {
  /** The page being shown. Its link is highlighted. */
  currentPage: DashboardPageKey;
};

// One icon per page (SN1).
const pageIcons: Record<DashboardPageKey, ReactElement> = {
  overview: <LayoutDashboard />,
  products: <Package />,
  categories: <Tags />,
  storefront: <Store />,
  analytics: <ChartColumn />,
  subscription: <CreditCard />,
  settings: <Settings />,
};

// ── Styles ───────────────────────────────────────────────────

// A full-height column, so the footer can sit at the bottom.
const columnStyles = "flex min-h-full flex-col";

// 24px between the business box and the pages, and between the two groups.
const navigationStyles = "flex flex-col gap-6 px-4 pt-6 pb-6";

export function SidebarContent({ currentPage }: SidebarContentProps) {
  return (
    <div className={columnStyles}>
      <SidebarBrand />

      <BusinessWorkspace name={sampleBusiness.name} category={sampleBusiness.category} />

      <nav aria-label="Dashboard" className={navigationStyles}>
        {dashboardPageGroups.map((group, groupIndex) => (
          <SidebarNavigationGroup key={group.label ?? groupIndex} label={group.label}>
            {group.pages.map((page) => (
              <li key={page.key}>
                <SidebarNavigationItem
                  label={page.label}
                  href={page.href}
                  icon={pageIcons[page.key]}
                  selected={page.key === currentPage}
                />
              </li>
            ))}
          </SidebarNavigationGroup>
        ))}
      </nav>

      <SidebarFooter />
    </div>
  );
}
