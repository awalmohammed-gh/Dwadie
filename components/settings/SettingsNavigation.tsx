"use client";

import { useDashboardHref } from "@/components/dashboard/VendorDashboardProvider";
import { SettingsTab } from "@/components/settings/SettingsTab";
import { settingsTabs, type SettingsTabKey } from "@/lib/settings";

// The settings tabs in a row (12.3): Business, Branding, Social links and
// Account (ST1), over a light line across the page. On a narrow phone the
// row scrolls sideways instead of wrapping onto two lines.
//
// Client Component: the open shop's address reaches it through React context.
// Each page says which tab is open.

type SettingsNavigationProps = {
  /** The tab whose page is open. */
  current: SettingsTabKey;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// A light line under the whole row. overflow-x-auto: the row scrolls
// sideways on phones when the tabs don't fit.
const barStyles = "overflow-x-auto border-b border-border";

// The tabs in one line, 4px apart.
const listStyles = "flex gap-1";

export function SettingsNavigation({ current, className }: SettingsNavigationProps) {
  const dashboardHref = useDashboardHref();

  let barClasses = barStyles;
  if (className !== undefined) {
    barClasses = `${barStyles} ${className}`;
  }

  return (
    <nav aria-label="Settings" className={barClasses}>
      <ul role="list" className={listStyles}>
        {settingsTabs.map((tab) => (
          <li key={tab.key}>
            <SettingsTab label={tab.label} href={dashboardHref(tab.path)} current={tab.key === current} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
