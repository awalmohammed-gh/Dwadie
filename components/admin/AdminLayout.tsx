import type { ReactNode } from "react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminSidebarContent } from "@/components/admin/AdminSidebarContent";
import { MobileSidebarDrawer } from "@/components/dashboard/MobileSidebarDrawer";
import { adminPageLabel, sampleAdministrator, type AdminPageKey } from "@/lib/admin";

// The frame around every admin page (15.6): the forest-green sidebar, the
// white header and a cream area for the page's own content. Separate from
// the vendor's DashboardLayout (ADM3), so the two areas can't be mistaken
// for each other. Server Component: no state.
//
//   below 1024px → no sidebar; the header's menu button opens it as a
//                  forest-green drawer
//   1024px+      → the 248px sidebar on the left, header and content beside it
//
// NOT SECURITY (ADM4): this frame only draws the pages. It doesn't check
// who is looking. Real access control must happen on the server.

type AdminLayoutProps = {
  /** The page being shown. Its sidebar link is highlighted. */
  currentPage: AdminPageKey;
  /** The page's content. */
  children: ReactNode;
};

// ── Styles ───────────────────────────────────────────────────

// The whole screen in cream (#FAF6EC), where the vendor dashboard is
// grey-green (ADM2).
const pageBackground = "min-h-dvh bg-cream";

// Everything right of the sidebar. From 1024px, 248px of left padding
// leaves room for the fixed sidebar.
const mainColumn = "flex min-h-dvh flex-col lg:pl-62";

// The content area: 16px from the edges on phones, 24px on tablets and
// 32px on laptops, the same as the vendor dashboard.
const contentArea = "flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-7";

// Wide screens: the content stops growing at 1280px.
const contentWidth = "mx-auto w-full max-w-7xl";

export function AdminLayout({ currentPage, children }: AdminLayoutProps) {
  const mobileNavigation = (
    <MobileSidebarDrawer label="Admin menu" tone="forest">
      <AdminSidebarContent currentPage={currentPage} />
    </MobileSidebarDrawer>
  );

  return (
    <div className={pageBackground}>
      <AdminSidebar currentPage={currentPage} />

      <div className={mainColumn}>
        <AdminHeader
          mobileNavigation={mobileNavigation}
          pageLabel={adminPageLabel(currentPage)}
          administratorName={sampleAdministrator.name}
          administratorRole={sampleAdministrator.role}
        />

        <main className={contentArea}>
          <div className={contentWidth}>{children}</div>
        </main>
      </div>
    </div>
  );
}
