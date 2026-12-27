import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { NotificationButton } from "@/components/dashboard/NotificationButton";
import { ProfileDropdown } from "@/components/dashboard/ProfileDropdown";
import { ViewStorefrontButton } from "@/components/dashboard/ViewStorefrontButton";

// The white bar across the top of every dashboard page (7.12).
// Server Component: no state.
//
//   phones and tablets → menu button and logo on the left; the controls on the right
//   1024px and wider   → the sidebar shows the logo, so the left side shows
//                        "Dashboard / <page>" instead; the controls on the right

type DashboardHeaderProps = {
  /** The menu button and drawer for screens below 1024px (MobileSidebarDrawer). */
  mobileNavigation: ReactNode;
  /** The public store address for "View storefront". */
  storeUrl: string;
  /** The vendor's name, for the profile picture. */
  ownerName: string;
  /** How many notifications haven't been read. */
  unreadNotifications: number;
  /** False for a new store, where nothing has happened yet (17.37). */
  hasActivity?: boolean;
  /** The current page's name, shown after "Dashboard /" from 1024px. */
  pageLabel?: string;
};

// ── Styles ───────────────────────────────────────────────────

// 68px tall, white, 1px grey line underneath (DH9). Stays at the top while
// the page scrolls under it. z-20 keeps it above the page's cards.
const headerBar =
  "sticky top-0 z-20 flex h-17 shrink-0 items-center justify-between gap-3 " +
  "border-b border-border bg-surface px-4 sm:px-6 lg:px-8";

// Left side below 1024px: menu button and logo.
const mobileLeftGroup = "flex items-center gap-2 lg:hidden";

// Left side from 1024px: the "Dashboard / Overview" trail, 13.5px text.
const breadcrumbStyles = "hidden items-center gap-2 text-[13.5px] lg:flex";

// "Dashboard": a grey link that darkens on hover.
const breadcrumbLinkStyles =
  "rounded-xs text-muted-foreground transition-colors hover:text-foreground";

// The "/" between the two, lighter than the link.
const breadcrumbSeparatorStyles = "text-muted-foreground/60";

// The current page: dark and bold.
const breadcrumbCurrentStyles = "font-semibold text-foreground";

// Right side: the controls, centred on one line, 8px apart (10px from 640px).
// ml-auto keeps them on the right whatever the left side shows.
const rightGroup = "ml-auto flex items-center gap-2 sm:gap-2.5";

export function DashboardHeader({
  mobileNavigation,
  storeUrl,
  ownerName,
  unreadNotifications,
  hasActivity = true,
  pageLabel = "Overview",
}: DashboardHeaderProps) {
  return (
    <header className={headerBar}>
      <div className={mobileLeftGroup}>
        {mobileNavigation}
        <Logo size="sm" />
      </div>

      <nav aria-label="Breadcrumb" className={breadcrumbStyles}>
        <Link href="/dashboard" className={breadcrumbLinkStyles}>
          Dashboard
        </Link>
        {/* The slash is decoration: screen readers hear the two names only. */}
        <span aria-hidden="true" className={breadcrumbSeparatorStyles}>
          /
        </span>
        <span aria-current="page" className={breadcrumbCurrentStyles}>
          {pageLabel}
        </span>
      </nav>

      <div className={rightGroup}>
        <ViewStorefrontButton href={storeUrl} />
        <NotificationButton unreadCount={unreadNotifications} hasActivity={hasActivity} />
        <ProfileDropdown name={ownerName} />
      </div>
    </header>
  );
}
