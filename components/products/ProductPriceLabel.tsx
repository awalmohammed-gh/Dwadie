import { formatCedis } from "@/lib/format-price";
import type { VendorProduct } from "@/lib/types";

// A product's price in the list (18.1), with the full price crossed out when
// it is on sale. A draft may not have a price yet.

export function ProductPriceLabel({ product }: { product: VendorProduct }) {
  const { price, discountPrice } = product;
  if (!(price > 0)) {
    return <span className="text-muted-foreground">No price yet</span>;
  }

  return (
    <span className="block tabular-nums">
      <span className="font-semibold text-foreground">{formatCedis(discountPrice ?? price)}</span>
      {discountPrice !== undefined && (
        <span className="block text-xs text-muted-foreground">
          <span className="sr-only">Full price </span>
          <s>{formatCedis(price)}</s>
        </span>
      )}
    </span>
  );
}
