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
  /** Amounts from low to high. When given, a slider with two handles shows
      above the boxes and stops at these (17.44). */
  sliderStops?: readonly number[];
  /** Adds an "Apply" button. The range is then handed over only on Apply or
      Enter, not on leaving a box or letting go of a handle. */
  applyButton?: boolean;
  /** Keeps "Minimum" and "Maximum" for screen readers only, when a slider
      above already says what the boxes are. */
  hideLabels?: boolean;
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
  "h-11 w-full rounded-control border bg-surface pr-2 pl-12 text-base text-foreground " +
  "transition-colors duration-150 placeholder:text-muted-foreground " +
  "focus-visible:outline-offset-0";

const fieldNormalStyles =
  "border-input hover:border-muted-foreground focus-visible:border-primary";
const fieldErrorStyles = "border-error focus-visible:outline-error";

// The message under the boxes (PR3): 14px red.
const errorStyles = "mt-1.5 text-sm text-error";

// The slider: a thin line, dark green between the two handles. Each handle is
// a whole browser slider laid over the line. Only the handles can be pressed
// (pointer-events), so one slider never covers the other.
const sliderAreaStyles = "relative mb-4 h-6";
const sliderLineStyles = "absolute inset-x-2 top-1/2 h-1 -translate-y-1/2 rounded-full";
const sliderInputStyles =
  "pointer-events-none absolute inset-0 m-0 h-full w-full appearance-none bg-transparent focus-visible:outline-none " +
  // Chrome, Edge and Safari
  "[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-4.5 " +
  "[&::-webkit-slider-thumb]:cursor-grab [&::-webkit-slider-thumb]:appearance-none " +
  "[&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-forest " +
  "focus-visible:[&::-webkit-slider-thumb]:ring-4 focus-visible:[&::-webkit-slider-thumb]:ring-forest/25 " +
  // Firefox
  "[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-4.5 " +
  "[&::-moz-range-thumb]:cursor-grab [&::-moz-range-thumb]:border-0 " +
  "[&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-forest " +
  "focus-visible:[&::-moz-range-thumb]:ring-4 focus-visible:[&::-moz-range-thumb]:ring-forest/25";

const applyStyles =
  "mt-3 min-h-10 w-full rounded-md border border-forest/45 text-sm font-semibold text-forest " +
  "hover:border-forest hover:bg-primary-soft pointer-coarse:min-h-11";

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

// The stop nearest an amount, as its place in the list. No amount means no
// limit, which is the end of the slider on that side.
function nearestStop(stops: readonly number[], amount: number | undefined, whenEmpty: number): number {
  if (amount === undefined) {
    return whenEmpty;
  }
  let nearest = 0;
  stops.forEach((stop, index) => {
    if (Math.abs(stop - amount) < Math.abs((stops[nearest] ?? 0) - amount)) {
      nearest = index;
    }
  });
  return nearest;
}

// ── Component ────────────────────────────────────────────────

export function PriceRangeFilter({
  range = {},
  onRangeChange,
  sliderStops = [],
  applyButton = false,
  hideLabels = false,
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

  // Without an Apply button, leaving a box or letting go of a handle is enough.
  function handleLeave() {
    if (!applyButton) {
      finishTyping();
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

  // ── The slider ──
  const lastStop = sliderStops.length - 1;
  const lowStop = nearestStop(sliderStops, minValue, 0);
  const highStop = nearestStop(sliderStops, maxValue, lastStop);

  // The handles write in the boxes, and stay one stop apart. At either end
  // the box is empty: no limit.
  function moveLow(stop: number) {
    const next = Math.min(stop, highStop - 1);
    setMinText(next <= 0 ? "" : writeAmount(sliderStops[next]));
  }

  function moveHigh(stop: number) {
    const next = Math.max(stop, lowStop + 1);
    setMaxText(next >= lastStop ? "" : writeAmount(sliderStops[next]));
  }

  const handles = [
    { name: "Lowest price", stop: lowStop, move: moveLow, isFree: lowStop === 0 },
    { name: "Highest price", stop: highStop, move: moveHigh, isFree: highStop === lastStop },
  ];

  let boxLabelStyles = labelStyles;
  if (hideLabels || sliderStops.length > 0) {
    boxLabelStyles = "sr-only";
  }

  return (
    <div className={className}>
      {sliderStops.length > 1 && (
        <div className={sliderAreaStyles}>
          <span aria-hidden="true" className={`${sliderLineStyles} bg-border`} />
          <span
            aria-hidden="true"
            className={`${sliderLineStyles} bg-forest`}
            // The line is 8px in from each side, and its green part runs
            // from one handle to the other.
            style={{
              left: `calc(0.5rem + (100% - 1rem) * ${lowStop / lastStop})`,
              right: `calc(0.5rem + (100% - 1rem) * ${1 - highStop / lastStop})`,
            }}
          />
          {handles.map(({ name, stop, move, isFree }) => (
            <input
              key={name}
              type="range"
              min={0}
              max={lastStop}
              step={1}
              value={stop}
              aria-label={name}
              aria-valuetext={isFree ? "No limit" : `GH₵${sliderStops[stop]}`}
              onChange={(event) => move(Number(event.target.value))}
              onPointerUp={handleLeave}
              onBlur={handleLeave}
              onKeyDown={handleKeyDown}
              className={sliderInputStyles}
            />
          ))}
        </div>
      )}

      <div className={rowStyles}>
        <div>
          <label htmlFor={minId} className={boxLabelStyles}>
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
              onBlur={handleLeave}
              onKeyDown={handleKeyDown}
              aria-invalid={minMarked || undefined}
              aria-describedby={minMarked ? errorId : undefined}
              className={fieldClasses(minMarked)}
            />
          </div>
        </div>

        <div>
          <label htmlFor={maxId} className={boxLabelStyles}>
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
              onBlur={handleLeave}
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

      {applyButton && (
        <button type="button" onClick={finishTyping} className={applyStyles}>
          Apply<span className="sr-only"> price</span>
        </button>
      )}
    </div>
  );
}
