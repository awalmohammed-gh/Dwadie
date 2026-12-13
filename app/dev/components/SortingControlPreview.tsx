"use client";

// Preview only, not part of the component library.
// A Client Component because the control reports the choice with a function.
// The list under it is the sample products' prices in the chosen order.

import { useState } from "react";
import { SortingControl } from "@/components/marketplace/SortingControl";
import { formatCedis } from "@/lib/format-price";
import { sortProducts } from "@/lib/marketplace-filters";
import { sampleMarketplaceProducts } from "@/lib/sample-marketplace";
import type { ProductSort } from "@/lib/types";

export function SortingControlPreview() {
  const [sort, setSort] = useState<ProductSort>("recommended");
  const sorted = sortProducts(sampleMarketplaceProducts, sort);

  return (
    <>
      <h3 className="mt-6 text-sm font-semibold text-foreground">
        Pick an order: the sample prices below follow it
      </h3>
      <SortingControl value={sort} onSortChange={setSort} className="mt-3" />
      <p className="mt-3 text-sm text-muted-foreground">
        {sorted.map((product) => formatCedis(product.price)).join(", ")}
      </p>
    </>
  );
}
