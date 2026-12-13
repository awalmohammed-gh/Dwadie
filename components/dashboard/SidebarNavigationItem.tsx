import type { ReactElement } from "react";
import Link from "next/link";

// One link in the dashboard sidebar (7.3): an icon and a label.
// Server Component: no state. The page says which link is current.

type SidebarNavigationItemProps = {
  label: string;
  href: string;
  /** A lucide icon, e.g. <Package />. Drawn at 20px. */
  icon: ReactElement;
  /** True for the page being shown: green, and announced as the current page. */
  selected?: boolean;
};

// ── Styles ───────────────────────────────────────────────────

// 44px tall, 8px corners, 12px between icon and label, 14px text.
// [&_svg]:size-5 makes any icon 20px, whatever size it was given.
const itemShape =
  "flex h-11 items-center gap-3 rounded-lg px-3 text-sm " +
  "transition-colors duration-150 [&_svg]:size-5 [&_svg]:shrink-0";

// Keyboard focus: the global green outline, drawn inside the row so it
// isn't cut off by the sidebar's edge.
const focusStyles = "focus-visible:-outline-offset-2";

// Current page (SN3): soft green background and dark green bold text and icon.
// #113F36 on #E5EFE9 is 10:1.
const selectedStyles = "bg-primary-soft font-semibold text-primary";

// Other pages: grey text and icon, darker on a grey hover.
const normalStyles =
  "font-medium text-muted-foreground hover:bg-muted hover:text-foreground";

export function SidebarNavigationItem({
  label,
  href,
  icon,
  selected = false,
}: SidebarNavigationItemProps) {
  let stateStyles = normalStyles;
  if (selected) {
    stateStyles = selectedStyles;
  }

  const classes = [itemShape, focusStyles, stateStyles].join(" ");

  return (
    // aria-current tells screen readers which page this is (SN3).
    <Link href={href} aria-current={selected ? "page" : undefined} className={classes}>
      {/* The label names the link, so the icon is hidden from screen readers. */}
      <span aria-hidden="true">{icon}</span>
      {label}
    </Link>
  );
}
