import { AdminSidebarContent } from "@/components/admin/AdminSidebarContent";
import type { AdminPageKey } from "@/lib/admin";

// The admin sidebar on screens 1024px and wider (15.3): 248px of forest
// green with white links. Server Component: no state.
//
// Below 1024px it's hidden, and the same content opens from the header's
// menu button instead (AdminLayout, 15.6).

type AdminSidebarProps = {
  /** The page being shown. Its link is highlighted. */
  currentPage: AdminPageKey;
};

// ── Styles ───────────────────────────────────────────────────

// Hidden below 1024px (display: none also hides it from screen readers).
const visibility = "hidden lg:block";

// Fixed to the left edge, full height, 248px wide, like the vendor
// sidebar. The page content moves right by the same 248px (AdminLayout).
const placement = "fixed inset-y-0 left-0 z-30 w-62";

// Forest green (#113F36) with white text. Scrolls on its own when the
// window is too short for all the links.
const appearance = "overflow-y-auto bg-primary text-surface";

export function AdminSidebar({ currentPage }: AdminSidebarProps) {
  const classes = [visibility, placement, appearance].join(" ");

  return (
    // A plain box: the <nav> inside is the landmark screen readers jump to.
    <div className={classes}>
      <AdminSidebarContent currentPage={currentPage} />
    </div>
  );
}
