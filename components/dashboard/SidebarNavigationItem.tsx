import type { ReactElement } from "react";
import Link from "next/link";

// One link in the dashboard sidebar (7.3): an icon and a label.
// Server Component: no state. The page says which link is current.

type SidebarNavigationItemProps = {
  label: string;
  href: string;
  /** A lucide icon, e.g. <Package />. Drawn at 18px. */
  icon: ReactElement;
  /** True for the page being shown: green, and announced as the current page. */
  selected?: boolean;
};

// ── Styles ───────────────────────────────────────────────────

// 42px tall, 12px corners, 12px between icon and label, 14px text.
// [&_svg]:size-4.5 makes any icon 18px, whatever size it was given.
const itemShape =
  "flex h-10.5 items-center gap-3 rounded-xl px-3.5 text-sm " +
  "transition-colors duration-150 [&_svg]:size-4.5 [&_svg]:shrink-0";

// Keyboard focus: the global green outline, drawn inside the row so it
// isn't cut off by the sidebar's edge.
const focusStyles = "focus-visible:-outline-offset-2";

// Current page (SN3): pale green background (#E7F0E9) and dark green bold
// text and icon.
const selectedStyles = "bg-[#e7f0e9] font-semibold text-primary";

// Other pages: dark text at 80%, full strength on a grey hover.
const normalStyles =
  "font-medium text-foreground/80 hover:bg-muted hover:text-foreground";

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
