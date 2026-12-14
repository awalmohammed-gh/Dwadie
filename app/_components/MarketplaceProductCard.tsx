"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ShoppingBag } from "lucide-react";
import type { HomeProduct } from "@/lib/types";

// A product on the marketplace homepage. Phase 16 (16.40): the photo and
// the name open the product's marketplace page, and "By ..." opens the
// store's own website. The bag button still adds it to the bag.

type MarketplaceProductCardProps = {
  product: HomeProduct;
  onAddToBag: (product: HomeProduct) => void;
};

export function MarketplaceProductCard({
  product,
  onAddToBag,
}: MarketplaceProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  function handleAdd() {
    onAddToBag(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition-shadow hover:shadow-xs">
      {/* Square Product Image: opens the product. Left out of the keyboard
          order and hidden from screen readers, because the name below is
          the same link. */}
      <Link
        href={product.productHref}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-square w-full overflow-hidden bg-muted"
      >
        <Image
          src={product.imageSrc}
          alt=""
          fill
          sizes="(min-width: 1024px) 196px, (min-width: 640px) 31vw, 46vw"
          className="object-cover"
        />
      </Link>

      {/* Product Info + Add to Bag */}
      <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-3">
        <div>
          <h3 className="truncate font-heading text-xs font-bold text-foreground sm:text-[13px]">
            <Link
              href={product.productHref}
              className="rounded-xs hover:underline hover:underline-offset-2"
            >
              {product.name}
            </Link>
          </h3>
          <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
            By{" "}
            <Link
              href={product.vendorHref}
              className="rounded-xs font-medium text-primary/85 underline decoration-primary/35 underline-offset-2 transition-colors hover:text-primary"
            >
              {product.vendorName}
            </Link>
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
