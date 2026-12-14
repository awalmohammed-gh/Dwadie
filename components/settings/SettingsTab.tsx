import Link from "next/link";

// One settings tab (12.2): a link to the tab's own page (ST1), 44px tall.
// The tab that is open is dark green with a 2px green line under it; the
// others are grey and turn dark on hover.
//
// A link, not a button, because each tab is its own page: the back button
// works and other pages can link straight to a tab. The open tab is marked
// aria-current="page" so screen readers say which one it is.
//
// Server Component: no state.

type SettingsTabProps = {
  label: string;
  href: string;
  /** Whether this tab's page is the one open. */
  current: boolean;
};

// ── Styles ───────────────────────────────────────────────────

// 44px tall, 16px on each side, 14px semibold, never wrapping. The 2px line
// at the bottom is always there (clear when not open), so the text doesn't
// jump when a tab opens. -mb-px: the line sits on the bar's own line.
const tabBaseStyles =
  "-mb-px inline-flex min-h-11 items-center whitespace-nowrap border-b-2 px-4 " +
  "text-sm font-semibold transition-colors duration-150";

// Open: dark green text and line.
const currentStyles = "border-primary text-primary";

// Not open: grey text and a clear line; dark text and a light line on hover.
const otherStyles =
  "border-transparent text-muted-foreground hover:border-border hover:text-foreground";

export function SettingsTab({ label, href, current }: SettingsTabProps) {
  let stateStyles = otherStyles;
  if (current) {
    stateStyles = currentStyles;
  }

  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={`${tabBaseStyles} ${stateStyles}`}
    >
      {label}
    </Link>
  );
}
