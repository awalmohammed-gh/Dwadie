import type { ReactNode } from "react";
import Link from "next/link";
import { AdminProfileMenu } from "@/components/admin/AdminProfileMenu";
import { Logo } from "@/components/layout/Logo";
import { Badge } from "@/components/ui/Badge";

// The white bar across the top of every admin page (15.5).
// Server Component: no state.
//
//   phones and tablets → menu button, logo and an "Admin" badge on the left;
//                        the administrator on the right
//   1024px and wider   → the sidebar shows the logo, so the left side shows
//                        "Admin / <page>" instead

type AdminHeaderProps = {
  /** The menu button and drawer for screens below 1024px. */
  mobileNavigation: ReactNode;
  /** The current page's name, shown after "Admin /" from 1024px. */
  pageLabel: string;
  /** The administrator's name and role. */
  administratorName: string;
  administratorRole: string;
};

// ── Styles ───────────────────────────────────────────────────

// 68px tall, white, 1px grey line underneath, like the vendor header.
// Stays at the top while the page scrolls under it.
const headerBar =
  "sticky top-0 z-20 flex h-17 shrink-0 items-center justify-between gap-3 " +
  "border-b border-border bg-surface px-4 sm:px-6 lg:px-8";

// Left side below 1024px: menu button, logo and badge.
const mobileLeftGroup = "flex items-center gap-2 lg:hidden";

// Left side from 1024px: the "Admin / Businesses" trail, 13.5px text.
const breadcrumbStyles = "hidden items-center gap-2 text-[13.5px] lg:flex";
const breadcrumbLinkStyles =
  "rounded-xs text-muted-foreground transition-colors hover:text-foreground";
const breadcrumbSeparatorStyles = "text-muted-foreground/60";
const breadcrumbCurrentStyles = "font-semibold text-foreground";

// Right side: the administrator, always on the right.
const rightGroup = "ml-auto flex items-center";

export function AdminHeader({
  mobileNavigation,
  pageLabel,
  administratorName,
  administratorRole,
}: AdminHeaderProps) {
  return (
    <header className={headerBar}>
      <div className={mobileLeftGroup}>
        {mobileNavigation}
        <Logo size="sm" href="/admin" linkLabel="Dwadie admin overview" />
        <Badge variant="brand">Admin</Badge>
      </div>

      <nav aria-label="Breadcrumb" className={breadcrumbStyles}>
        <Link href="/admin" className={breadcrumbLinkStyles}>
          Admin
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
        <AdminProfileMenu name={administratorName} role={administratorRole} />
      </div>
    </header>
  );
}
