"use client";

// Preview only, not part of the component library.
// It's a Client Component because MarketplaceCategories needs an
// onCategoryChange function, which the Server Component preview page can't pass.
//
// MarketplaceCategories must sit directly inside PageContainer (MC2). The
// preview page is itself inside one, so the first two rows sit straight in
// the section. The narrow example gives the row its own PageContainer.

import { useState } from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { MarketplaceCategories } from "@/components/marketplace/MarketplaceCategories";

export function MarketplaceCategoriesPreview() {
  // Shows the last choice, so you can see onCategoryChange work.
  const [lastChosen, setLastChosen] = useState("nothing yet");

  return (
    <>
      <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">
        Last chosen: <span className="font-medium text-foreground">{lastChosen}</span>
      </p>

      <h3 className="mt-6 text-sm font-semibold text-foreground">Starting on All</h3>
      <MarketplaceCategories onCategoryChange={setLastChosen} className="mt-3" />

      <h3 className="mt-6 text-sm font-semibold text-foreground">Starting on Groceries</h3>
      <MarketplaceCategories
        defaultCategory="Groceries"
        onCategoryChange={setLastChosen}
        className="mt-3"
      />

      <h3 className="mt-6 text-sm font-semibold text-foreground">
        In a narrow 360px box, to show the scrolling
      </h3>
      <div className="mt-3 w-90 max-w-full rounded-xl border border-border bg-surface">
        <PageContainer className="py-4">
          <MarketplaceCategories onCategoryChange={setLastChosen} />
        </PageContainer>
      </div>
    </>
  );
}
