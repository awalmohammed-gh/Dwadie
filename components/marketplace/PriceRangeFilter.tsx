"use client";

// Minimum and maximum price boxes for the marketplace filters (4.18).
// Each box is labelled and shows "GH₵" inside it. Typing is checked, and a
// mistake is explained under the boxes in red.
//
// Client Component (PR4): it keeps what is being typed until the shopper
// finishes (leaves a box or presses Enter), then hands over a checked range.
// Filtering on every keystroke would make the grid jump while typing.

import { useId, useState, type KeyboardEvent } from "react";
import type { PriceRange } from "@/lib/types";

type PriceRangeFilterProps = {
  /** The range in use now. Empty ends mean no limit. Defaults to no limits. */
  range?: PriceRange;
  /** Runs when a finished, valid range differs from `range`. */
  onRangeChange?: (range: PriceRange) => void;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The two boxes side by side, 8px apart, each taking half the width.
const rowStyles = "grid grid-cols-2 gap-2";

// Label above each box (PR1): 14px medium near black.
const labelStyles = "mb-1.5 block text-sm font-medium text-foreground";

// "GH₵" inside the box, on the left (PR1): muted, not part of what is typed.
// pointer-events-none lets a tap on it reach the box.
const prefixStyles =
  "pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-muted-foreground";

// The box (PR1): 44px tall, 10px corners, 16px text (stops iPhone zoom), room
// on the left for "GH₵". Focus is the dark green border and ring with no gap,
// like the approved Input.
const fieldStyles =
  "h-11 w-full rounded-control border bg-surface pr-3 pl-11 text-base text-foreground " +
  "transition-colors duration-150 placeholder:text-muted-foreground " +
  "focus-visible:outline-offset-0";

const fieldNormalStyles =
  "border-input hover:border-muted-foreground focus-visible:border-primary";
const fieldErrorStyles = "border-error focus-visible:outline-error";

// The message under the boxes (PR3): 14px red.
const errorStyles = "mt-1.5 text-sm text-error";

// ── Reading and writing amounts (PR2) ────────────────────────

// What a box holds: a number, nothing (no limit), or something unreadable.
type ReadAmount =
  | { kind: "empty" }
  | { kind: "amount"; value: number }
  | { kind: "invalid" };

// Whole cedis or cedis and pesewas, e.g. "50", "49.5", "49.99".
const amountPattern = /^\d+(\.\d{1,2})?$/;

// Reads a box. Spaces, commas and a typed "GH₵" or "₵" are allowed and ignored.
function readAmount(text: string): ReadAmount {
  const cleaned = text.replace(/GH₵|₵|,|\s/gi, "");
  if (cleaned === "") {
    return { kind: "empty" };
  }
  if (!amountPattern.test(cleaned)) {
    return { kind: "invalid" };
  }
  return { kind: "amount", value: Number(cleaned) };
}

// How an amount is written back in a box: 50 → "50", 49.5 → "49.50".
function writeAmount(value: number | undefined): string {
  if (value === undefined) {
    return "";
  }
  if (Number.isInteger(value)) {
    return String(value);
  }
  return value.toFixed(2);
}

// The value of a box that read correctly, or undefined for no limit.
function amountOrNone(read: ReadAmount): number | undefined {
  if (read.kind === "amount") {
    return read.value;
  }
  return undefined;
}

// ── Component ────────────────────────────────────────────────

export function PriceRangeFilter({
  range = {},
  onRangeChange,
  className,
}: PriceRangeFilterProps) {
  const id = useId();
  const minId = `${id}-min`;
  const maxId = `${id}-max`;
  const errorId = `${id}-error`;

  // What is typed in each box.
  const [minText, setMinText] = useState(writeAmount(range.min));
  const [maxText, setMaxText] = useState(writeAmount(range.max));
  // Whether a mistake should show: only after the shopper finishes typing.
  const [showErrors, setShowErrors] = useState(false);

  // When the range changes from outside (e.g. "Clear all"), show it in the
  // boxes. Comparing with the last range seen is React's recommended way to
  // follow a prop without an effect.
  const [lastRange, setLastRange] = useState(range);
  if (range.min !== lastRange.min || range.max !== lastRange.max) {
    setLastRange(range);
    setMinText(writeAmount(range.min));
    setMaxText(writeAmount(range.max));
    setShowErrors(false);
  }

  const readMin = readAmount(minText);
  const readMax = readAmount(maxText);
  const minValue = amountOrNone(readMin);
  const maxValue = amountOrNone(readMax);

  // The mistakes (PR3), checked in this order.
  const minInvalid = readMin.kind === "invalid";
  const maxInvalid = readMax.kind === "invalid";
  const minAboveMax =
    minValue !== undefined && maxValue !== undefined && minValue > maxValue;

  let message: string | undefined;
  if (minInvalid || maxInvalid) {
    message = "Enter prices in cedis, like 50 or 49.99.";
  } else if (minAboveMax) {
    message = "The minimum is more than the maximum.";
  }

  const visibleMessage = showErrors ? message : undefined;

  // Which boxes are marked wrong. Min above max marks both.
  const minMarked = visibleMessage !== undefined && (minInvalid || minAboveMax);
  const maxMarked = visibleMessage !== undefined && (maxInvalid || minAboveMax);

  // The shopper has finished typing: check, tidy the boxes and hand over the
  // range if it is valid and new (PR4).
  function finishTyping() {
    setShowErrors(true);
    if (message !== undefined) {
      return;
    }
    setMinText(writeAmount(minValue));
    setMaxText(writeAmount(maxValue));
    if (minValue !== range.min || maxValue !== range.max) {
      onRangeChange?.({ min: minValue, max: maxValue });
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      finishTyping();
    }
  }

  function fieldClasses(marked: boolean) {
    const colourStyles = marked ? fieldErrorStyles : fieldNormalStyles;
    return `${fieldStyles} ${colourStyles}`;
  }

  return (
    <div className={className}>
      <div className={rowStyles}>
        <div>
          <label htmlFor={minId} className={labelStyles}>
            Minimum
            {/* Screen readers hear "Minimum price in cedis" (PR5). */}
            <span className="sr-only"> price in cedis</span>
          </label>
          <div className="relative">
            <span aria-hidden="true" className={prefixStyles}>
              GH₵
            </span>
            <input
              id={minId}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              placeholder="0"
              value={minText}
              onChange={(event) => setMinText(event.target.value)}
              onBlur={finishTyping}
              onKeyDown={handleKeyDown}
              aria-invalid={minMarked || undefined}
              aria-describedby={minMarked ? errorId : undefined}
              className={fieldClasses(minMarked)}
            />
          </div>
        </div>

        <div>
          <label htmlFor={maxId} className={labelStyles}>
            Maximum
            {/* Screen readers hear "Maximum price in cedis" (PR5). */}
            <span className="sr-only"> price in cedis</span>
          </label>
          <div className="relative">
            <span aria-hidden="true" className={prefixStyles}>
              GH₵
            </span>
            <input
              id={maxId}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              placeholder="Any"
              value={maxText}
              onChange={(event) => setMaxText(event.target.value)}
              onBlur={finishTyping}
              onKeyDown={handleKeyDown}
              aria-invalid={maxMarked || undefined}
              aria-describedby={maxMarked ? errorId : undefined}
              className={fieldClasses(maxMarked)}
            />
          </div>
        </div>
      </div>

      {visibleMessage && (
        <p id={errorId} className={errorStyles}>
          {visibleMessage}
        </p>
      )}
    </div>
  );
}
