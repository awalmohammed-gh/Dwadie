"use client";

import { useState } from "react";
import { formatCedis } from "@/lib/format-price";
import type { PriceRange } from "@/lib/types";

// The price slider in the filters of a Beauty (17.35), Fragrance or Boutique shop: one line with a handle
// for the lowest price and one for the highest. The products follow when a
// handle is let go. It works with the arrow keys too: each handle is a real
// range input.
//
// An end left where it started means "no limit".
//
// Client Component: it follows the handles while they move.

type StorePriceSliderProps = {
  range: PriceRange;
  /** The end of the line, in cedis. */
  highest: number;
  onRangeChange: (range: PriceRange) => void;
  /** Defaults to "solid". */
  look?: keyof typeof looks;
};

const step = 5;

// ── Styles ───────────────────────────────────────────────────

const trackStyles =
  "absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full";
const chosenTrackStyles = "absolute inset-y-0 rounded-full";

// Both inputs lie over the line; only their handles take the pointer.
const inputStyles =
  "pointer-events-none absolute inset-0 m-0 h-full w-full appearance-none bg-transparent " +
  "focus-visible:outline-none";
const handleStyles =
  "[&::-webkit-slider-thumb]:pointer-events-auto [&::-moz-range-thumb]:pointer-events-auto " +
  "[&::-webkit-slider-thumb]:size-5 [&::-moz-range-thumb]:size-5 " +
  "[&::-webkit-slider-thumb]:cursor-grab [&::-moz-range-thumb]:cursor-grab " +
  "[&::-webkit-slider-thumb]:rounded-full [&::-moz-range-thumb]:rounded-full " +
  "[&::-webkit-slider-thumb]:appearance-none";

// Chrome and Safari read the first line of each pair, Firefox the second.
const looks = {
  // A full handle in the store's first colour.
  solid: {
    line: "bg-store-primary/15",
    chosenLine: "bg-store-primary",
    handle:
      "[&::-webkit-slider-thumb]:bg-store-primary [&::-webkit-slider-thumb]:ring-4 " +
      "[&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-store-primary " +
      "[&::-webkit-slider-thumb]:ring-surface " +
      "[&:focus-visible::-webkit-slider-thumb]:ring-store-highlight " +
      "[&:focus-visible::-moz-range-thumb]:ring-4 " +
      "[&:focus-visible::-moz-range-thumb]:ring-store-highlight",
  },
  // A ring with a light middle, in the buttons' colour.
  hollow: {
    line: "bg-store-action/20",
    chosenLine: "bg-store-action",
    handle:
      "[&::-webkit-slider-thumb]:border-[1.5px] [&::-webkit-slider-thumb]:border-solid " +
      "[&::-moz-range-thumb]:border-[1.5px] [&::-moz-range-thumb]:border-solid " +
      "[&::-webkit-slider-thumb]:border-store-action [&::-webkit-slider-thumb]:bg-store-page " +
      "[&::-moz-range-thumb]:border-store-action [&::-moz-range-thumb]:bg-store-page " +
      "[&:focus-visible::-webkit-slider-thumb]:ring-4 " +
      "[&:focus-visible::-webkit-slider-thumb]:ring-store-action/30 " +
      "[&:focus-visible::-moz-range-thumb]:ring-4 " +
      "[&:focus-visible::-moz-range-thumb]:ring-store-action/30",
  },
};

export function StorePriceSlider({
  range,
  highest,
  onRangeChange,
  look = "solid",
}: StorePriceSliderProps) {
  const colours = looks[look];
  const chosenLow = Math.min(range.min ?? 0, highest);
  const chosenHigh = Math.min(range.max ?? highest, highest);

  // Where the handles are while one is being moved.
  const [moving, setMoving] = useState<{ low: number; high: number }>();
  const { low, high } = moving ?? { low: chosenLow, high: chosenHigh };

  function finishMoving() {
    if (moving === undefined) {
      return;
    }
    setMoving(undefined);
    onRangeChange({
      min: low > 0 ? low : undefined,
      max: high < highest ? high : undefined,
    });
  }

  const handleProps = {
    min: 0,
    max: highest,
    step,
    onPointerUp: finishMoving,
    onKeyUp: finishMoving,
    onBlur: finishMoving,
  };

  return (
    <div>
      <p className="text-[15px] leading-6 text-foreground/85 tabular-nums">
        {formatCedis(low)} to {formatCedis(high)}
      </p>
      <div className="relative mt-2 h-8">
        <div aria-hidden="true" className={`${trackStyles} ${colours.line}`}>
          <div
            className={`${chosenTrackStyles} ${colours.chosenLine}`}
            style={{ left: `${(low / highest) * 100}%`, right: `${100 - (high / highest) * 100}%` }}
          />
        </div>
        <input
          type="range"
          {...handleProps}
          aria-label="Lowest price"
          aria-valuetext={formatCedis(low)}
          value={low}
          onChange={(event) =>
            setMoving({ low: Math.min(Number(event.target.value), high - step), high })
          }
          // With both handles at the far end, this one must be reachable.
          className={`${inputStyles} ${handleStyles} ${colours.handle} ${low > highest / 2 ? "z-10" : ""}`}
        />
        <input
          type="range"
          {...handleProps}
          aria-label="Highest price"
          aria-valuetext={formatCedis(high)}
          value={high}
          onChange={(event) =>
            setMoving({ low, high: Math.max(Number(event.target.value), low + step) })
          }
          className={`${inputStyles} ${handleStyles} ${colours.handle}`}
        />
      </div>
    </div>
  );
}
