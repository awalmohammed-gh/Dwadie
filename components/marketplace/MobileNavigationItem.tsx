import type { ReactElement } from "react";
import Link from "next/link";

// One link in the bottom navigation on phones (4.25): a 22px icon over an
// 11px label. The current page's item is dark green with a pale green pill
// behind its icon.
//
// Server Component (MN4): a link with no state.

type MobileNavigationItemProps = {
  /** Where it goes, e.g. "/marketplace". */
  href: string;
  onClick?: () => void;
  /** The words under the icon, e.g. "Home". */
  label: string;
  /** A lucide icon, e.g. <Store />. The item sets its size. */
  icon: ReactElement;
  /** Whether this is the page the shopper is on. */
  active?: boolean;
  /** A count on the icon, e.g. items in the cart. 0 or less shows none. */
  count?: number;
  /** For layout only. */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The item (MN1): fills its share of the bar, icon over label, at least
// 44px tall and 64px wide, so it is easy to tap. rounded-control gives the
// focus ring soft corners.
const itemStyles =
  "flex min-h-11 min-w-16 flex-1 flex-col items-center justify-center gap-1 " +
  "rounded-control transition-colors duration-150";

// Colours (MN2): the current page is dark green (#113f36, 11.74:1 on white);
// the others are muted (#5b6c63, 5.57:1) and turn near black on hover.
const activeStyles = "text-primary";
const inactiveStyles = "text-muted-foreground hover:text-foreground";

// The pill behind the icon (MN2): 56 by 28px. Pale green on the current page,
// so the current item is marked by a shape as well as a colour.
// [&_svg]:size-5.5 makes any icon 22px.
const iconPillStyles =
  "relative flex h-7 w-14 items-center justify-center rounded-full [&_svg]:size-5.5";
const activePillStyles = "bg-primary-soft";

// The label (MN1): 11px, semibold on the current page, medium otherwise.
const labelStyles = "text-[0.6875rem] leading-4";
const activeLabelStyles = "font-semibold";
const inactiveLabelStyles = "font-medium";

// The count (MN3): an 18px dark green circle at the icon's top right, like
// the header's cart count. 99+ above 99.
const countStyles =
  "absolute -top-1 left-8 inline-flex h-4.5 min-w-4.5 items-center justify-center " +
  "rounded-full bg-primary px-1 text-[0.625rem] leading-none font-semibold " +
  "text-surface tabular-nums";

// ── Component ────────────────────────────────────────────────

// What the count shows: "3", or "99+" above 99.
function countText(count: number): string {
  if (count > 99) {
    return "99+";
  }
  return String(count);
}

// "1 item", "3 items", for screen readers.
function countWords(count: number): string {
  if (count === 1) {
    return "1 item";
  }
  return `${count} items`;
}

export function MobileNavigationItem({
  href,
  onClick,
  label,
  icon,
  active = false,
  count = 0,
  className,
}: MobileNavigationItemProps) {
  // Only whole numbers above zero show a count.
  const showCount = Number.isInteger(count) && count > 0;

  // Screen readers hear "Cart, 3 items" when there is a count (MN3).
  let accessibleName: string | undefined;
  if (showCount) {
    accessibleName = `${label}, ${countWords(count)}`;
  }

  const colourStyles = active ? activeStyles : inactiveStyles;
  const itemClasses = [itemStyles, colourStyles, className].filter(Boolean).join(" ");
  const pillClasses = active ? `${iconPillStyles} ${activePillStyles}` : iconPillStyles;
  const labelClasses = active
    ? `${labelStyles} ${activeLabelStyles}`
    : `${labelStyles} ${inactiveLabelStyles}`;

  const content = (
    <>
      <span aria-hidden="true" className={pillClasses}>
        {icon}
        {showCount && <span className={countStyles}>{countText(count)}</span>}
      </span>
      <span className={labelClasses}>{label}</span>
    </>
  );

  return onClick ? (
    <button type="button" onClick={onClick} aria-label={accessibleName} className={itemClasses}>
      {content}
    </button>
  ) : (
    <Link href={href} aria-current={active ? "page" : undefined} aria-label={accessibleName} className={itemClasses}>
      {content}
    </Link>
  );
}
