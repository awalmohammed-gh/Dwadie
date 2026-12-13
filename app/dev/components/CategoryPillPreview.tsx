"use client";

// Preview only, not part of the component library.
// It's a Client Component because the pills need onSelect functions and a
// remembered choice, which the Server Component preview page can't give.

import { useState } from "react";
import { CategoryPill } from "@/components/marketplace/CategoryPill";
import { sampleCategories } from "@/lib/categories";

// "All" first, then the existing sample category names.
const pillLabels = ["All", ...sampleCategories.map((category) => category.name)];

export function CategoryPillPreview() {
  const [chosen, setChosen] = useState("All");

  return (
    <>
      <h3 className="mt-6 text-sm font-semibold text-foreground">
        Click one to select it
      </h3>
      <div className="mt-3 flex flex-wrap gap-2 rounded-xl border border-border bg-background p-6">
        {pillLabels.map((label) => (
          <CategoryPill
            key={label}
            label={label}
            selected={label === chosen}
            onSelect={() => setChosen(label)}
          />
        ))}
      </div>

      <h3 className="mt-6 text-sm font-semibold text-foreground">
        Selected and not selected, on white
      </h3>
      <div className="mt-3 flex flex-wrap gap-2 rounded-xl border border-border bg-surface p-6">
        <CategoryPill label="Fashion" selected />
        <CategoryPill label="Beauty" />
      </div>
    </>
  );
}
