"use client";

// One choice in an option group, e.g. the size "M" (10.21, SV15): a 40px
// chip. Chosen: a 2px dark green border on pale green. Unavailable: grey,
// crossed out and not choosable, and screen readers hear "unavailable".
//
// A real radio button inside a label: one chip in a group is chosen at a
// time, and the arrow keys move between chips, as shoppers expect. The
// radio is hidden; the chip is what shows.
//
// Client Component: it runs code when chosen.

type VariantOptionProps = {
  /** The group's radio name: chips with the same name are one group. */
  name: string;
  /** The value, e.g. "M". Shown on the chip. */
  value: string;
  /** Whether this chip is chosen. */
  checked: boolean;
  /** Whether this value can't be bought. */
  unavailable: boolean;
  swatch?: string;
  onSelect: () => void;
};

// ── Styles ───────────────────────────────────────────────────

// The chip: at least 40px square, 14px sides, 10px corners, 14px medium
// text. The keyboard focus outline goes round the chip, because the radio
// inside is hidden.
const chipStyles =
  "inline-flex h-10 min-w-10 items-center justify-center rounded-control border px-3.5 " +
  "text-sm font-medium transition-colors duration-150 " +
  "has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 " +
  "has-[input:focus-visible]:outline-primary";

// Chosen (SV15): 2px dark green border (1px border plus a 1px ring), pale
// green inside, dark green text.
const checkedStyles =
  "cursor-pointer border-primary bg-primary-soft text-primary ring-1 ring-primary";

// Can be chosen: grey border, darker on hover.
const choosableStyles =
  "cursor-pointer border-input bg-surface text-foreground hover:border-primary";

// Unavailable: faint border, grey crossed-out text.
const unavailableStyles =
  "cursor-not-allowed border-border bg-muted text-muted-foreground line-through";

export function VariantOption({
  name,
  value,
  checked,
  unavailable,
  swatch,
  onSelect,
}: VariantOptionProps) {
  let stateStyles = choosableStyles;
  if (unavailable) {
    stateStyles = unavailableStyles;
  }
  if (checked) {
    stateStyles = checkedStyles;
  }

  return (
    <label className={`${chipStyles} ${stateStyles}`}>
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={unavailable}
        onChange={onSelect}
        className="sr-only"
      />
      {swatch && <span aria-hidden="true" className="mr-2 size-4 shrink-0 rounded-full border border-foreground/20" style={{ backgroundColor: swatch }} />}
      {value}
      {unavailable && <span className="sr-only">, unavailable</span>}
    </label>
  );
}
