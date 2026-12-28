import { Suspense, type ReactElement } from "react";
import {
  ChartNoAxesColumn,
  CreditCard,
  LayoutGrid,
  Package,
  Settings,
  Store,
  Tag,
} from "lucide-react";
import { SidebarFooter } from "@/components/dashboard/SidebarFooter";
import { SidebarNavigationGroup } from "@/components/dashboard/SidebarNavigationGroup";
import { SidebarNavigationItem } from "@/components/dashboard/SidebarNavigationItem";
import { ShopMenu } from "@/components/dashboard/ShopMenu";
import { StoreIdentity } from "@/components/dashboard/StoreIdentity";
import {
  dashboardPageGroups,
  dashboardPageLabels,
  type DashboardBusiness,
  type DashboardPageKey,
} from "@/lib/dashboard";

// Everything inside the dashboard sidebar, top to bottom: the vendor's store,
// pages and footer (SN6). Server Component: no state.
//
// Drawn twice on the page, once by DesktopSidebar (7.6) and once by
// MobileSidebarDrawer (7.7), so both always show the same links. Only one is
// ever visible: the other is hidden from everyone, screen readers included.

type SidebarContentProps = {
  /** The page being shown. Its link is highlighted. */
  currentPage: DashboardPageKey;
  business: DashboardBusiness;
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

// 68px tall, the same height as the header beside it, so their bottom lines
// meet in one straight line. The store on the left and the shop menu's button
// on the right. In the drawer, room on the right for its close button.
const storeBar =
  "flex h-17 shrink-0 items-center justify-between gap-1 border-b border-border/70 " +
  "pr-15 pl-5 lg:pr-2.5";

// 14px from the sidebar's sides, 20px above the pages, 24px below them, and
// 20px between groups if there is ever more than one.
const navigationStyles = "flex flex-col gap-5 px-3.5 pt-5 pb-6";

export function SidebarContent({ currentPage, business }: SidebarContentProps) {
  return (
    <div className={columnStyles}>
      <div className={storeBar}>
        <StoreIdentity business={business} showCategory />
        {business.sampleShops !== undefined && (
          // Next.js knows the address of a product it didn't build ahead only
          // once the page is opened. The button waits for it.
          <Suspense fallback={<span className="size-10 shrink-0" />}>
            <ShopMenu shops={business.sampleShops} currentSlug={business.storeSlug} />
          </Suspense>
        )}
      </div>

      <nav aria-label="Dashboard" className={navigationStyles}>
        {dashboardPageGroups.map((group, groupIndex) => (
          <SidebarNavigationGroup
            key={group.label ?? groupIndex}
            label={group.label}
          >
            {group.pages.map((page) => (
              <li key={page.key}>
                <SidebarNavigationItem
                  label={dashboardPageLabels[page.key]}
                  href={`${business.dashboardPath}${page.path}`}
                  icon={pageIcons[page.key]}
                  selected={page.key === currentPage}
                />
              </li>
            ))}
          </SidebarNavigationGroup>
        ))}
      </nav>

      <SidebarFooter accountHref={`${business.dashboardPath}/settings/account`} />
    </div>
  );
}
