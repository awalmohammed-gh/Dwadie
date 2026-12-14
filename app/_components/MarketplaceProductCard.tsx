"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, ShoppingBag } from "lucide-react";
import type { HomeProduct } from "@/lib/types";

type MarketplaceProductCardProps = {
  product: HomeProduct;
  onAddToBag: (product: HomeProduct) => void;
  onSelectVendor?: (vendorName: string) => void;
};

export function MarketplaceProductCard({
  product,
  onAddToBag,
  onSelectVendor,
}: MarketplaceProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  function handleAdd() {
    onAddToBag(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition-shadow hover:shadow-xs">
      {/* Square Product Image */}
      <div className="relative aspect-square w-full overflow-hidden bg-muted">
        <Image
          src={product.imageSrc}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 196px, (min-width: 640px) 31vw, 46vw"
          className="object-cover"
        />
      </div>

      {/* Product Info + Add to Bag */}
      <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-3">
        <div>
          <h3 className="truncate font-heading text-xs font-bold text-foreground sm:text-[13px]">
            {product.name}
          </h3>
          <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
            By{" "}
            <button
              type="button"
              onClick={() => onSelectVendor?.(product.vendorName)}
              className="rounded-xs font-medium text-primary/85 underline decoration-primary/35 underline-offset-2 transition-colors hover:text-primary"
            >
              {product.vendorName}
            </button>
          </p>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <span className="font-heading text-sm font-extrabold text-foreground">
            {product.price}
          </span>

          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Add ${product.name} to bag`}
            className="inline-flex size-7.5 shrink-0 items-center justify-center rounded-md bg-primary text-surface transition-colors hover:bg-primary-hover"
          >
            {justAdded ? (
              <Check aria-hidden="true" className="size-3.5" />
            ) : (
              <ShoppingBag aria-hidden="true" className="size-3.5" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
