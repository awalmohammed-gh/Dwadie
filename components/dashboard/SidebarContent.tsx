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
  type DashboardPageKey,
} from "@/lib/dashboard";

type SidebarContentProps = {
  /** The page being shown. Its link is highlighted. */
  currentPage: DashboardPageKey;
};

const pageIcons: Record<DashboardPageKey, ReactElement> = {
  overview: <LayoutGrid />,
  products: <Package />,
  categories: <Tag />,
  storefront: <Store />,
  analytics: <ChartNoAxesColumn />,
  subscription: <CreditCard />,
  settings: <Settings />,
};

export function SidebarContent({ currentPage }: SidebarContentProps) {
  return (
    <div className="flex min-h-full flex-col">
      <SidebarBrand />

      <BusinessWorkspace
        name={sampleBusiness.name}
        category={sampleBusiness.category}
      />

      <nav aria-label="Dashboard" className="flex flex-col gap-5 px-3.5 pt-5 pb-6">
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
