import type { ComponentProps } from "react";
import { SlidersHorizontal } from "lucide-react";

// The "Filters" button on phones and tablets (4.22): a 44px outlined button
// with a filter icon, and a dark green count when filters are on. It opens
// the mobile filter sheet (4.23).
//
// Server-compatible (MF4): a real <button>; the page passes onClick.

type MobileFilterButtonProps = Omit<
  ComponentProps<"button">,
  "children" | "type" | "aria-label"
> & {
  /** How many filters are on. 0 shows no count. Defaults to 0. */
  activeCount?: number;
  /** Whether the filter sheet is open, for screen readers. Defaults to false. */
  expanded?: boolean;
  /** Dark green with white words, for the marketplace (17.44). Defaults to
      the white outlined button. */
  solid?: boolean;
};

// ── Styles ───────────────────────────────────────────────────

// The button (MF1): 44px tall, 10px corners, grey outline, white inside, a
// 20px icon and 14px semibold "Filters" 8px apart. Grey fill on hover and press.
const buttonStyles =
  "inline-flex h-11 shrink-0 items-center gap-2 rounded-control border " +
  "px-4 text-sm font-semibold transition-colors duration-150";
const outlinedStyles = "border-input bg-surface text-foreground hover:bg-muted active:bg-muted";
const solidStyles = "border-forest bg-forest text-surface hover:bg-primary-hover";

const iconStyles = "size-5 shrink-0";

// The count (MF2): a 20px dark green circle with 12px white digits, like the
// cart count, so "this many are on" reads the same across the marketplace.
// White on the solid button.
const countStyles =
  "inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 " +
  "text-xs leading-4 font-semibold tabular-nums";
const outlinedCountStyles = "bg-primary text-surface";
const solidCountStyles = "bg-surface text-forest";

// ── Component ────────────────────────────────────────────────

export function MobileFilterButton({
  activeCount = 0,
  expanded = false,
  solid = false,
  className,
  ...buttonProps
}: MobileFilterButtonProps) {
  // Only whole numbers above zero show a count.
  const showCount = Number.isInteger(activeCount) && activeCount > 0;

  // Screen readers hear "Filters, 2 on" (MF3); the bare number is hidden.
  let accessibleName = "Filters";
  if (showCount) {
    accessibleName = `Filters, ${activeCount} on`;
  }

  const colourStyles = solid ? solidStyles : outlinedStyles;
  const countColours = solid ? solidCountStyles : outlinedCountStyles;
  const buttonClasses = [buttonStyles, colourStyles, className].filter(Boolean).join(" ");

  return (
    <button
      type="button"
      aria-label={accessibleName}
      aria-haspopup="dialog"
      aria-expanded={expanded}
      className={buttonClasses}
      {...buttonProps}
    >
      <SlidersHorizontal aria-hidden="true" className={iconStyles} />
      Filters
      {showCount && (
        <span aria-hidden="true" className={`${countStyles} ${countColours}`}>
          {activeCount}
        </span>
      )}
    </button>
  );
}
