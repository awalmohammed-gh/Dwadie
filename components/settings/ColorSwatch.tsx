import { Check } from "lucide-react";

// One colour to pick (12.8): a 36px square with 8px corners, filled with
// the colour. The chosen one has a 2px dark ring around it, 2px away, and a
// white tick, so it shows without relying on colour alone.
//
// A real radio button inside (hidden from view), so the swatches in one
// group work with the arrow keys, and screen readers hear the colour's
// name and whether it is chosen.
//
// Server Component: no state.

type ColorSwatchProps = {
  /** The group's radio name: swatches with the same name are one group. */
  name: string;
  /** The colour, e.g. "#113F36". */
  color: string;
  /** The colour's name, read by screen readers, e.g. "Forest green". */
  label: string;
  checked: boolean;
  onSelect: () => void;
};

// ── Styles ───────────────────────────────────────────────────

// 36px square, 8px corners. The keyboard focus outline goes round it,
// because the radio inside is hidden. A faint inner edge keeps very dark
// and very light colours clear against the page.
const swatchStyles =
  "relative inline-flex size-9 cursor-pointer items-center justify-center rounded-lg " +
  "shadow-[inset_0_0_0_1px_rgb(0_0_0/0.12)] " +
  "has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-4 " +
  "has-[input:focus-visible]:outline-primary";

// Chosen: a 2px dark ring 2px outside the square.
const checkedStyles = "ring-2 ring-foreground ring-offset-2 ring-offset-surface";

// The tick on the chosen colour: 18px white.
const tickStyles = "size-4.5 text-surface";

export function ColorSwatch({ name, color, label, checked, onSelect }: ColorSwatchProps) {
  let swatchClasses = swatchStyles;
  if (checked) {
    swatchClasses = `${swatchStyles} ${checkedStyles}`;
  }

  return (
    // The colour comes from the data, so it is set as a style, not a class.
    <label className={swatchClasses} style={{ backgroundColor: color }}>
      <input
        type="radio"
        name={name}
        value={color}
        checked={checked}
        onChange={onSelect}
        className="sr-only"
      />
      <span className="sr-only">{label}</span>
      {checked && <Check aria-hidden="true" className={tickStyles} strokeWidth={3} />}
    </label>
  );
}
