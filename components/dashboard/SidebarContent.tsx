import type { ReactElement } from "react";
import {
  ChartNoAxesColumn,
  CreditCard,
  LayoutGrid,
  Package,
  Settings,
  Store,
  Tag,
} from "lucide-react";
import { BusinessWorkspace } from "@/components/dashboard/BusinessWorkspace";
import { SidebarBrand } from "@/components/dashboard/SidebarBrand";
import { SidebarFooter } from "@/components/dashboard/SidebarFooter";
import { SidebarNavigationGroup } from "@/components/dashboard/SidebarNavigationGroup";
import { SidebarNavigationItem } from "@/components/dashboard/SidebarNavigationItem";
import {
  dashboardPageGroups,
  sampleBusiness,
  type DashboardBusiness,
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
  /** The sample business unless given (17.37). */
  business?: DashboardBusiness;
};

// One icon per page (SN1).
const pageIcons: Record<DashboardPageKey, ReactElement> = {
  overview: <LayoutGrid />,
  products: <Package />,
  categories: <Tag />,
  storefront: <Store />,
  analytics: <ChartNoAxesColumn />,
  subscription: <CreditCard />,
  settings: <Settings />,
};

// ── Styles ───────────────────────────────────────────────────

// A full-height column, so the footer can sit at the bottom.
const columnStyles = "flex min-h-full flex-col";

// 14px from the sidebar's sides, 20px above the pages, 24px below them, and
// 20px between groups if there is ever more than one.
const navigationStyles = "flex flex-col gap-5 px-3.5 pt-5 pb-6";

export function SidebarContent({ currentPage, business = sampleBusiness }: SidebarContentProps) {
  return (
    <div className={columnStyles}>
      <SidebarBrand />

      <BusinessWorkspace
        storeSlug={business.storeSlug}
        name={business.name}
        category={business.category}
        logoSrc={business.logoSrc}
      />

      <nav aria-label="Dashboard" className={navigationStyles}>
        {dashboardPageGroups.map((group, groupIndex) => (
          <SidebarNavigationGroup
            key={group.label ?? groupIndex}
            label={group.label}
          >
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
