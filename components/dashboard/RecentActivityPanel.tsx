"use client";

import { useId } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ActivityItem } from "@/components/dashboard/ActivityItem";
import { activityIcons } from "@/components/dashboard/activityIcons";
import {
  useDashboardHref,
  useVendorDashboard,
} from "@/components/dashboard/VendorDashboardProvider";

// "Recent activity" on the overview (7.25): a white card listing the latest
// things that happened in the store, newest first, with a "View all" link.
//
// Client Component: the open shop's activity reaches it through React context.

// ── Styles ───────────────────────────────────────────────────

// The same white card as the others.
const cardStyles = "rounded-xl border border-border bg-surface p-5";

// Heading on the left, "View all" on the right.
const headerRow = "flex items-center justify-between gap-3";

const titleStyles = "font-heading text-base font-bold text-foreground";

// 12px dark green text link with an arrow, underlined on hover.
const viewAllLinkStyles =
  "inline-flex items-center gap-1 rounded-xs text-xs font-semibold text-primary " +
  "underline-offset-4 hover:underline";

// A thin light grey line between rows (RA2).
const listStyles = "mt-2.5 divide-y divide-border/75";

export function RecentActivityPanel() {
  // A unique id, so the heading can name the section even if the card
  // appears twice on one page (as on the components page).
  const headingId = useId();
  const { business } = useVendorDashboard();
  const dashboardHref = useDashboardHref();

  return (
    <section aria-labelledby={headingId} className={cardStyles}>
      <div className={headerRow}>
        <h2 id={headingId} className={titleStyles}>
          Recent activity
        </h2>

        <Link href={dashboardHref("/analytics")} className={viewAllLinkStyles}>
          View all
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>

      <ul className={listStyles}>
        {business.activity.map((activity) => (
          <li key={activity.id}>
            <ActivityItem
              icon={activityIcons[activity.kind]}
              description={activity.description}
              time={activity.time}
              timeLabel={activity.timeLabel}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
