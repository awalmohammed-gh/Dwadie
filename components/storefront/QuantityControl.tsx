"use client";

import { Minus, Plus } from "lucide-react";

// How many to buy (10.23): a minus button, the number in the middle and a
// plus button, in one 44px tall outlined box (SV16). Used on the product
// page and for each line in the cart.
//
// The page owns the number: this shows it and asks for changes.
// Client Component: its buttons run code in the browser.

type QuantityControlProps = {
  /** The number shown. */
  value: number;
  /** Called with the new number after minus or plus. */
  onChange: (quantity: number) => void;
  /** The smallest number. Defaults to 1. */
  min?: number;
  /** The largest number. */
  max: number;
  /** What the number counts, for screen readers, e.g. "Quantity" or
      "Quantity of Ankara Dress (M)". Defaults to "Quantity". */
  label?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// One outlined box, 44px tall, 10px corners, the same edge as other boxes.
const boxStyles =
  "inline-flex h-11 items-center rounded-control border border-input bg-surface";

// Each button: a 44px square tap area, grey on hover. At the ends it is
// marked unavailable (aria-disabled) rather than disabled, so a keyboard
// user who reaches 10 keeps focus on it: a lighter icon and no hover.
const buttonStyles =
  "inline-flex size-11 items-center justify-center rounded-control text-foreground " +
  "transition-colors duration-150 hover:bg-muted " +
  "aria-disabled:cursor-not-allowed aria-disabled:text-input aria-disabled:hover:bg-transparent";

// The number: 40px wide so 1 and 10 sit in the same place, 15px semibold
// with equal-width digits.
const valueStyles =
  "w-10 text-center text-[15px] font-semibold tabular-nums text-foreground";

// 16px icons.
const iconStyles = "size-4";

export function QuantityControl({
  value,
  onChange,
  min = 1,
  max,
  label = "Quantity",
  className,
}: QuantityControlProps) {
  const atSmallest = value <= min;
  const atLargest = value >= max;

  // Ignores a press at the ends, where the button is marked unavailable.
  function decrease() {
    if (!atSmallest) {
      onChange(value - 1);
    }
  }
  function increase() {
    if (!atLargest) {
      onChange(value + 1);
    }
  }

  let boxClasses = boxStyles;
  if (className) {
    boxClasses = `${boxStyles} ${className}`;
  }

  // role="group" with the label: screen readers hear "Quantity, group",
  // then each button's name. The number is a live status, so a change
  // is read out ("2") without moving focus.
  return (
    <div role="group" aria-label={label} className={boxClasses}>
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={decrease}
        aria-disabled={atSmallest}
        className={buttonStyles}
      >
        <Minus aria-hidden="true" className={iconStyles} />
      </button>

      <span role="status" className={valueStyles}>
        {value}
      </span>

      <button
        type="button"
        aria-label="Increase quantity"
        onClick={increase}
        aria-disabled={atLargest}
        className={buttonStyles}
      >
        <Plus aria-hidden="true" className={iconStyles} />
      </button>
    </div>
  );
}
