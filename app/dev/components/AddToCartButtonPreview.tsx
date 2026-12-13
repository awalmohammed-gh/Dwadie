"use client";

// Preview only, not part of the component library.
// It's a Client Component because the button needs an onAdd function, which
// the Server Component preview page can't give. A tap counter shows that
// onAdd fires once per tap (AC6).

import { useState } from "react";
import { AddToCartButton } from "@/components/marketplace/AddToCartButton";
import { sampleProducts } from "@/lib/sample-store";

const productName = sampleProducts.ankaraDress.name;

export function AddToCartButtonPreview() {
  const [tapCount, setTapCount] = useState(0);

  return (
    <>
      <h3 className="mt-6 text-sm font-semibold text-foreground">
        Tap it: it shows Added for 2 seconds
      </h3>
      <div className="mt-3 max-w-60 rounded-xl border border-border bg-surface p-3">
        <AddToCartButton
          productName={productName}
          onAdd={() => setTapCount(tapCount + 1)}
        />
        <p className="mt-3 text-sm text-muted-foreground">
          onAdd called {tapCount} {tapCount === 1 ? "time" : "times"}
        </p>
      </div>

      <h3 className="mt-6 text-sm font-semibold text-foreground">
        Disabled, out of stock
      </h3>
      <div className="mt-3 max-w-60 rounded-xl border border-border bg-surface p-3">
        <AddToCartButton productName={sampleProducts.kenteTunic.name} disabled />
      </div>

      <h3 className="mt-6 text-sm font-semibold text-foreground">
        On a 156px box, the narrowest phone card
      </h3>
      <div className="mt-3 w-39 rounded-xl border border-border bg-surface p-3">
        <AddToCartButton productName={sampleProducts.kenteTop.name} />
      </div>
    </>
  );
}
