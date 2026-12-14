import type { ReactNode } from "react";
import { SettingsHeader } from "@/components/settings/SettingsHeader";

// The top of the Analytics page (14.1): the heading "Analytics" (28px from
// 640px, 24px on phones, as the other dashboard pages' headings, 12.1) and
// one short grey line saying what the page shows. Anything passed as
// children (the date range, 14.2) sits on the right from 1024px and under
// the heading on smaller screens.
//
// Server Component: no state.

type AnalyticsHeadingProps = {
  /** e.g. the date range. */
  children?: ReactNode;
  /** For layout only (outer spacing). */
  className?: string;
};

// Stacked, 16px apart; from 1024px the heading on the left and the
// controls on the right, lined up at the bottom.
const rowStyles = "flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between";

export function AnalyticsHeading({ children, className }: AnalyticsHeadingProps) {
  const rowClasses = [rowStyles, className].filter(Boolean).join(" ");

  return (
    <div className={rowClasses}>
      <SettingsHeader
        title="Analytics"
        description="How shoppers find your store, what they look at, and how often they start an order."
      />
      {children}
    </div>
  );
}
