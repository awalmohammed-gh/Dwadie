"use client";

import { useId, type ReactElement } from "react";
import { FolderPlus, Plus, Share2, Store } from "lucide-react";
import { QuickActionItem } from "@/components/dashboard/QuickActionItem";
import { ShareStoreLinkItem } from "@/components/dashboard/ShareStoreLinkItem";
import { useDashboardHref } from "@/components/dashboard/VendorDashboardProvider";
import { quickActions, type QuickActionKey } from "@/lib/dashboard";

// "Quick actions" on the overview (7.21): a white card of shortcuts to the
// things a vendor does most.
//
// Client Component: the open shop's address reaches it through React context.

// One icon per shortcut (QA1).
const actionIcons: Record<QuickActionKey, ReactElement> = {
  addProduct: <Plus />,
  addCategory: <FolderPlus />,
  editStorefront: <Store />,
  shareStore: <Share2 />,
};

// ── Styles ───────────────────────────────────────────────────

// The same white card as the chart.
const cardStyles = "rounded-xl border border-border bg-surface p-5";

const titleStyles = "font-heading text-base font-bold text-foreground";

// 10px under the heading, and a thin light grey line between rows.
const listStyles = "mt-2.5 divide-y divide-border/70";

export function QuickActionsPanel() {
  // A unique id, so the heading can name the section even if the card
  // appears twice on one page (as on the components page).
  const headingId = useId();
  const dashboardHref = useDashboardHref();

  return (
    <section aria-labelledby={headingId} className={cardStyles}>
      <h2 id={headingId} className={titleStyles}>
        Quick actions
      </h2>

      <ul className={listStyles}>
        {quickActions.map((action) => (
          <li key={action.key}>
            {action.path === undefined ? (
              <ShareStoreLinkItem label={action.label} />
            ) : (
              <QuickActionItem
                label={action.label}
                href={dashboardHref(action.path)}
                icon={actionIcons[action.key]}
              />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
