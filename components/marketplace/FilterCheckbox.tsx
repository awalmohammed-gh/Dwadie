import type { ComponentProps } from "react";
import { Check } from "lucide-react";

// One option in a marketplace filter list (4.17): an 18px checkbox, a 14px
// label and, optionally, how many products match, e.g. "Fashion 24".
//
// A new component rather than the approved Checkbox (FC1): Checkbox is a 20px
// box with 16px labels, and its sizes are fixed. This draws the box the same
// way at the brief's sizes; Checkbox is unchanged.
//
// Server-compatible (FC4): no state of its own. It is a real native checkbox,
// so it is checked or unchecked like any other, and keyboards, forms and
// screen readers work as standard.

type FilterCheckboxProps = Omit<ComponentProps<"input">, "type" | "children"> & {
  /** The option, e.g. "Fashion". */
  label: string;
  /** How many products match. Leave out to show no count. A count that is
      negative or not a whole number isn't shown (FC5). */
  count?: number;
};

// ── Styles ───────────────────────────────────────────────────

// The row (FC3): the whole row is a <label>, so clicking anywhere ticks the
// box. 36px tall with a mouse (8px + 20px line + 8px), 44px on touch screens
// (12px + 20px + 12px). items-start keeps the box on the first line when a
// long label wraps. Faded to 50% when disabled, like the approved Checkbox.
const rowStyles =
  "group flex min-h-9 cursor-pointer items-start gap-2.5 py-2 " +
  "pointer-coarse:min-h-11 pointer-coarse:py-3 " +
  "has-disabled:cursor-not-allowed has-disabled:opacity-50";

// The box (FC2): the real <input>, restyled. 18px, 4px corners, 2px grey edge,
// white inside; dark green when checked. mt-px centres it on the 20px line.
const boxShapeStyles =
  "peer mt-px size-4.5 shrink-0 cursor-pointer appearance-none rounded border-2 " +
  "border-input bg-surface transition-colors duration-150 disabled:cursor-not-allowed";

const boxCheckedStyles = "checked:border-primary checked:bg-primary";

// Hover anywhere on the row darkens the box, as on the approved Checkbox.
// Each rule says exactly when it applies, so the rules can't fight.
const boxHoverStyles =
  "group-hover:enabled:not-checked:border-muted-foreground " +
  "group-hover:enabled:checked:border-primary-hover " +
  "group-hover:enabled:checked:bg-primary-hover";

// The 12px white tick, hidden until the box is checked. pointer-events-none
// lets clicks pass through to the real checkbox.
const tickStyles =
  "pointer-events-none absolute inset-0 m-auto size-3 text-surface opacity-0 " +
  "peer-checked:opacity-100";

// The label (FC2): 14px near black, filling the row. A long label wraps.
const labelStyles = "min-w-0 flex-1 text-sm leading-5 text-foreground wrap-break-word";

// The count (FC2): 14px muted, at the end of the row. tabular-nums makes every
// digit the same width, so counts line up down the list.
const countStyles = "shrink-0 text-sm leading-5 text-muted-foreground tabular-nums";

// ── Count ────────────────────────────────────────────────────

// Commas in large numbers: 1250 → "1,250".
const countFormat = new Intl.NumberFormat("en-GB");

// A count that can be shown: a whole number, zero or more.
function isValidCount(count: number | undefined): count is number {
  return count !== undefined && Number.isInteger(count) && count >= 0;
}

// What screen readers hear after the label: "24 items", "1 item" (FC6).
function countForScreenReaders(count: number): string {
  if (count === 1) {
    return "1 item";
  }
  return `${countFormat.format(count)} items`;
}

// ── Component ────────────────────────────────────────────────

export function FilterCheckbox({
  label,
  count,
  className,
  ...inputProps
}: FilterCheckboxProps) {
  const showCount = isValidCount(count);

  // What screen readers hear (FC6): "Fashion, 24 items". The checkbox gets
  // the full name itself, so it reads exactly. With no count, the visible
  // label is enough.
  let accessibleName: string | undefined;
  if (showCount) {
    accessibleName = `${label}, ${countForScreenReaders(count)}`;
  }

  const rowClasses = [rowStyles, className].filter(Boolean).join(" ");
  const boxClasses = [boxShapeStyles, boxCheckedStyles, boxHoverStyles].join(" ");

  return (
    <label className={rowClasses}>
      <span className="relative flex shrink-0">
        <input
          type="checkbox"
          aria-label={accessibleName}
          className={boxClasses}
          {...inputProps}
        />
        <Check aria-hidden="true" strokeWidth={3} className={tickStyles} />
      </span>

      <span className={labelStyles}>{label}</span>

      {/* The bare number is hidden from screen readers; they hear the
          checkbox's name, "Fashion, 24 items", instead. */}
      {showCount && (
        <span aria-hidden="true" className={countStyles}>
          {countFormat.format(count)}
        </span>
      )}
    </label>
  );
}
