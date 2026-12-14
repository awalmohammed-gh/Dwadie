import type { ReactElement } from "react";
import Link from "next/link";

// One link in the admin sidebar (15.2): an icon and a label in white on
// forest green. Server Component: no state. The page says which link is
// current.

type AdminNavigationItemProps = {
  label: string;
  href: string;
  /** A lucide icon, e.g. <Building2 />. Drawn at 18px. */
  icon: ReactElement;
  /** True for the page being shown. */
  selected?: boolean;
};

// ── Styles ───────────────────────────────────────────────────

// 44px tall, 10px corners, 12px between icon and label, 14px white text.
// [&_svg]:size-4.5 makes any icon 18px, whatever size it was given.
// relative: the selected marker below is placed against the row.
const itemShape =
  "relative flex h-11 items-center gap-3 rounded-control px-3.5 text-sm text-surface " +
  "transition-colors duration-150 [&_svg]:size-4.5 [&_svg]:shrink-0";

// Keyboard focus: the lime outline used on dark green (9.45:1 against it),
// drawn inside the row so the sidebar's edge doesn't cut it off.
const focusStyles = "focus-visible:outline-accent focus-visible:-outline-offset-2";

// Current page (ADD2): a lighter green surface (#1E5A4D, white text on it
// is 8.0:1), bold text, and a 3px lime bar on its left edge. The bar and
// the bold text mean the current page doesn't depend on telling two
// greens apart.
const selectedStyles = "bg-primary-light font-semibold";
const selectedMarker =
  "absolute inset-y-2.5 left-0 w-0.75 rounded-full bg-accent";

// Other pages: white text, a faint white surface on hover.
const normalStyles = "font-medium hover:bg-surface/10";

export function AdminNavigationItem({
  label,
  href,
  icon,
  selected = false,
}: AdminNavigationItemProps) {
  let stateStyles = normalStyles;
  if (selected) {
    stateStyles = selectedStyles;
  }

  const classes = [itemShape, focusStyles, stateStyles].join(" ");

  return (
    // aria-current tells screen readers which page this is.
    <Link href={href} aria-current={selected ? "page" : undefined} className={classes}>
      {selected && <span aria-hidden="true" className={selectedMarker} />}
      {/* The label names the link, so the icon is hidden from screen readers. */}
      <span aria-hidden="true">{icon}</span>
      {label}
    </Link>
  );
}
