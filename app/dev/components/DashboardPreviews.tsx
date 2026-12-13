"use client";

// Preview only, not part of the component library.
// The date range selector reports changes with a function, so it needs a
// Client Component to hold its value here.

import { useState } from "react";
import { DateRangeSelector } from "@/components/dashboard/DateRangeSelector";
import type { DateRangeKey } from "@/lib/dashboard";

export function DateRangeSelectorPreview() {
  const [range, setRange] = useState<DateRangeKey>("30d");

  return (
    <div className="mt-6 flex flex-wrap items-center gap-4">
      <DateRangeSelector value={range} onChange={setRange} />
      <p className="text-sm text-muted-foreground">Chosen: {range}</p>
    </div>
  );
}
