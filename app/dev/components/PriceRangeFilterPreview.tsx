"use client";

// Preview only, not part of the component library.
// A Client Component because the filter reports changes with a function,
// which the Server Component preview page can't give. The line under the
// boxes shows the range the page would receive (PR3).

import { useState } from "react";
import { PriceRangeFilter } from "@/components/marketplace/PriceRangeFilter";
import type { PriceRange } from "@/lib/types";

// The range in words, for the line under the boxes.
function describeRange(range: PriceRange): string {
  if (range.min === undefined && range.max === undefined) {
    return "Any price";
  }
  const from = range.min === undefined ? "0" : String(range.min);
  const to = range.max === undefined ? "any" : String(range.max);
  return `From ${from} to ${to} cedis`;
}

export function PriceRangeFilterPreview() {
  const [range, setRange] = useState<PriceRange>({});

  return (
    <>
      <h3 className="mt-6 text-sm font-semibold text-foreground">
        Type a price, then press Enter or leave the box. Try 300 and 100, or abc
      </h3>
      <div className="mt-3 w-64 rounded-xl border border-border bg-surface p-4">
        <PriceRangeFilter range={range} onRangeChange={setRange} />
        <p className="mt-3 text-sm text-muted-foreground">
          Applied: {describeRange(range)}
        </p>
      </div>
    </>
  );
}
