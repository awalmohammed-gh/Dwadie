import type { ReactNode } from "react";
import { Logo } from "@/components/layout/Logo";
import { NotificationButton } from "@/components/dashboard/NotificationButton";
import { ProfileDropdown } from "@/components/dashboard/ProfileDropdown";
import { ViewStorefrontButton } from "@/components/dashboard/ViewStorefrontButton";

// The white bar across the top of every dashboard page (7.12).
// Server Component: no state.
//
//   phones and tablets → menu button and logo on the left; the controls on the right
//   1024px and wider   → the sidebar shows the logo, so only the controls, on the right

type DashboardHeaderProps = {
  /** The menu button and drawer for screens below 1024px (MobileSidebarDrawer). */
  mobileNavigation: ReactNode;
  /** The public store address for "View storefront". */
  storeUrl: string;
  /** The vendor's name, for the profile picture. */
  ownerName: string;
  /** How many notifications haven't been read. */
  unreadNotifications: number;
};

// ── Styles ───────────────────────────────────────────────────

// 68px tall, white, 1px grey line underneath (DH9). Stays at the top while
// the page scrolls under it. z-20 keeps it above the page's cards.
const headerBar =
  "sticky top-0 z-20 flex h-17 shrink-0 items-center justify-between gap-3 " +
  "border-b border-border bg-surface px-4 sm:px-6 lg:px-8";

// Left side: menu button and logo, only below 1024px.
const leftGroup = "flex items-center gap-2 lg:hidden";

// Right side: the controls, centred on one line. ml-auto keeps them on the
// right when the left side is hidden.
const rightGroup = "ml-auto flex items-center gap-2 sm:gap-3";

export function DashboardHeader({
  mobileNavigation,
  storeUrl,
  ownerName,
  unreadNotifications,
}: DashboardHeaderProps) {
  return (
    <header className={headerBar}>
      <div className={leftGroup}>
        {mobileNavigation}
        <Logo size="sm" />
      </div>

      <div className={rightGroup}>
        <ViewStorefrontButton href={storeUrl} />
        <NotificationButton unreadCount={unreadNotifications} />
        <ProfileDropdown name={ownerName} />
      </div>
    </header>
  );
}
