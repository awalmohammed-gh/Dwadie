// One round-ended category button for the marketplace, e.g. "Fashion" (4.7).
// 4.8 lines them up in a row that scrolls sideways, to filter by category.
//
// A toggle button (CP4): it filters on the same page rather than opening a
// category page, so screen readers hear "Fashion, pressed" or "not pressed".
//
// No state of its own (CP5): `selected` is passed in, so the row can make
// sure only one category is selected at a time. Like the approved
// IconButton it needs no "use client"; it runs inside whatever uses it.

type CategoryPillProps = {
  /** The category's name, e.g. "Fashion". */
  label: string;
  /** Whether this is the chosen category. Defaults to false. */
  selected?: boolean;
  /** Runs when the pill is clicked, or Enter or Space is pressed on it. */
  onSelect?: () => void;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// 36px tall with fully round ends, 16px either side of the text, 14px
// medium text that never wraps onto two lines (CP1). shrink-0 keeps it
// whole inside a row that scrolls. The keyboard outline is the global
// green one, 2px outside the pill.
const shapeStyles =
  "relative inline-flex h-9 shrink-0 items-center justify-center whitespace-nowrap " +
  "rounded-full border px-4 text-sm font-medium leading-5 transition-colors duration-150";

// The invisible 44px tap area (CP3): a see-through layer reaching 4px above
// and below the pill. Clicks on it count as clicks on the pill; it changes
// nothing on screen. It is measured from inside the 1px border, so 5px
// there is 4px outside the pill.
const tapAreaStyles = "before:absolute before:inset-x-0 before:-inset-y-[5px]";

// Not selected (CP2): white, 1px light grey border, dark text. On hover the
// background turns grey and the border darkens to the form fields' grey.
const unselectedStyles =
  "border-border bg-surface text-foreground hover:border-input hover:bg-muted";

// Selected (CP2): dark green with white text (about 12:1), the darker green
// on hover, like the approved Button. The border matches the fill.
const selectedStyles =
  "border-transparent bg-primary text-surface hover:bg-primary-hover";

export function CategoryPill({
  label,
  selected = false,
  onSelect,
  className,
}: CategoryPillProps) {
  let stateStyles = unselectedStyles;
  if (selected) {
    stateStyles = selectedStyles;
  }
  const classes = [shapeStyles, tapAreaStyles, stateStyles, className]
    .filter(Boolean)
    .join(" ");

  return (
    <button type="button" aria-pressed={selected} onClick={onSelect} className={classes}>
      {label}
    </button>
  );
}
