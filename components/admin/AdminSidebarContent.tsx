import type { ReactElement } from "react";
import {
  Building2,
  CreditCard,
  LayoutDashboard,
  Layers,
  Settings,
  Users,
} from "lucide-react";
import { AdminBrand } from "@/components/admin/AdminBrand";
import { AdminNavigationItem } from "@/components/admin/AdminNavigationItem";
import { adminPages, type AdminPageKey } from "@/lib/admin";

// Everything inside the admin sidebar, top to bottom: the brand, the
// pages and a note at the bottom. Server Component: no state.
//
// Drawn twice on the page, once by AdminSidebar (15.3) from 1024px and
// once inside the phone drawer (AdminLayout, 15.6), so both always show
// the same links. Only one is ever visible.

type AdminSidebarContentProps = {
  /** The page being shown. Its link is highlighted. */
  currentPage: AdminPageKey;
};

// One icon per page.
const pageIcons: Record<AdminPageKey, ReactElement> = {
  overview: <LayoutDashboard />,
  businesses: <Building2 />,
  users: <Users />,
  plans: <Layers />,
  subscriptions: <CreditCard />,
  settings: <Settings />,
};

// ── Styles ───────────────────────────────────────────────────

// A full-height column, so the note can sit at the bottom.
const columnStyles = "flex min-h-full flex-col";

// 12px from the sidebar's sides, 20px above the links, 4px between them.
const navigationStyles = "px-3 pt-5 pb-6";
const listStyles = "flex flex-col gap-1";

// The note at the bottom: 12px white at 70% (6.6:1), a faint line above.
const footerNote =
  "mt-auto border-t border-surface/15 px-5 py-4 text-xs leading-relaxed text-surface/70";

export function AdminSidebarContent({ currentPage }: AdminSidebarContentProps) {
  return (
    <div className={columnStyles}>
      <AdminBrand />

      <nav aria-label="Admin" className={navigationStyles}>
        <ul className={listStyles}>
          {adminPages.map((page) => (
            <li key={page.key}>
              <AdminNavigationItem
                label={page.label}
                href={page.href}
                icon={pageIcons[page.key]}
                selected={page.key === currentPage}
              />
            </li>
          ))}
        </ul>
      </nav>

      {/* Says plainly that this area isn't protected yet (ADM4). */}
      <p className={footerNote}>
        Sample data. Access to this area is not checked yet: the server must
        do that before launch.
      </p>
    </div>
  );
}
