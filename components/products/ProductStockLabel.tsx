import { soldOutOptionsText, stockLevel, stockText } from "@/lib/product-list";
import type { ProductStockLevel, VendorProduct } from "@/lib/types";

// How many are left (18.1): "19 in stock", "Only 4 left" or "Out of stock",
// and any option that ran out. The words say it too, not only the colour.

const levelStyles: Record<ProductStockLevel, string> = {
  in: "text-foreground",
  low: "font-semibold text-warning-strong",
  out: "font-semibold text-error-hover",
};

export function ProductStockLabel({ product }: { product: VendorProduct }) {
  const soldOutOptions = soldOutOptionsText(product);

  return (
    <span className="block tabular-nums">
      <span className={levelStyles[stockLevel(product)]}>{stockText(product)}</span>
      {soldOutOptions !== undefined && (
        <span className="block text-xs text-muted-foreground">{soldOutOptions}</span>
      )}
    </span>
  );
}
