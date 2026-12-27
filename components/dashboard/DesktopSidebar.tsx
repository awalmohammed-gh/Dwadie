import { SidebarContent } from "@/components/dashboard/SidebarContent";
import type { DashboardBusiness, DashboardPageKey } from "@/lib/dashboard";

// The dashboard sidebar on screens 1024px and wider (7.6).
// Server Component: no state.
//
// Below 1024px it's hidden, and the same content opens from the header's
// menu button instead (MobileSidebarDrawer, 7.7).

type DesktopSidebarProps = {
  /** The page being shown. Its link is highlighted. */
  currentPage: DashboardPageKey;
  business: DashboardBusiness;
};

// ── Styles ───────────────────────────────────────────────────

// Hidden below 1024px (display: none also hides it from screen readers).
const visibility = "hidden lg:block";

// Fixed to the left edge, full height, 248px wide, as the brief asks (SN7).
// The page content moves right by the same 248px (DashboardLayout).
const placement = "fixed inset-y-0 left-0 z-30 w-62";

// White, with a 1px grey line on its right. Scrolls on its own when the
// window is too short for all the links.
const appearance = "overflow-y-auto border-r border-border bg-surface";

export function DesktopSidebar({ currentPage, business }: DesktopSidebarProps) {
  const classes = [visibility, placement, appearance].join(" ");

  return (
    // A plain box: the <nav> inside is the landmark screen readers jump to.
    <div className={classes}>
      <SidebarContent currentPage={currentPage} business={business} />
    </div>
  );
}
