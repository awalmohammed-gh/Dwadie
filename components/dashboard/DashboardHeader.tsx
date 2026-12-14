import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { NotificationButton } from "@/components/dashboard/NotificationButton";
import { ProfileDropdown } from "@/components/dashboard/ProfileDropdown";
import { ViewStorefrontButton } from "@/components/dashboard/ViewStorefrontButton";

type DashboardHeaderProps = {
  /** The menu button and drawer for screens below 1024px (MobileSidebarDrawer). */
  mobileNavigation: ReactNode;
  /** The public store address for "View storefront". */
  storeUrl: string;
  /** The vendor's name, for the profile picture. */
  ownerName: string;
  /** How many notifications haven't been read. */
  unreadNotifications: number;
  /** Current dashboard page label shown in the top-left breadcrumb on desktop. */
  pageLabel?: string;
};

export function DashboardHeader({
  mobileNavigation,
  storeUrl,
  ownerName,
  unreadNotifications,
  pageLabel = "Overview",
}: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-20 flex h-17 shrink-0 items-center justify-between gap-3 border-b border-border bg-surface px-4 sm:px-6 lg:px-8">
      {/* Mobile left: hamburger drawer + logo */}
      <div className="flex items-center gap-2 lg:hidden">
        {mobileNavigation}
        <Logo size="sm" />
      </div>

      {/* Desktop left: Dashboard / Overview breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="hidden items-center gap-2 text-[13.5px] lg:flex"
      >
        <Link
          href="/dashboard"
          className="rounded-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          Dashboard
        </Link>
        <span aria-hidden="true" className="text-muted-foreground/60">
          /
        </span>
        <span aria-current="page" className="font-semibold text-foreground">
          {pageLabel}
        </span>
      </nav>

      {/* Right actions */}
      <div className="ml-auto flex items-center gap-2 sm:gap-2.5">
        <ViewStorefrontButton href={storeUrl} />
        <NotificationButton unreadCount={unreadNotifications} />
        <ProfileDropdown name={ownerName} />
      </div>
    </header>
  );
}
