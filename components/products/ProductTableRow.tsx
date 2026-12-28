"use client";

import Link from "next/link";
import { useDashboardHref } from "@/components/dashboard/VendorDashboardProvider";
import { ProductActionsMenu } from "@/components/products/ProductActionsMenu";
import { ProductPriceLabel } from "@/components/products/ProductPriceLabel";
import { ProductSelectBox } from "@/components/products/ProductSelectBox";
import { ProductStatusBadge } from "@/components/products/ProductStatusBadge";
import { ProductStockLabel } from "@/components/products/ProductStockLabel";
import { ProductTableThumbnail } from "@/components/products/ProductTableThumbnail";
import { mainPhoto, productPlaceLabels, updatedOnText } from "@/lib/product-list";
import type { ProductListActions, VendorProduct } from "@/lib/types";

// One product in the list, from tablets up (8.12, new columns in 18.1).
// Phones have MobileProductRow.

type ProductTableRowProps = {
  product: VendorProduct;
  isSelected: boolean;
  actions: ProductListActions;
};

// ── Styles ───────────────────────────────────────────────────

const rowBase =
  "border-b border-border transition-colors duration-150 last:border-b-0";
const selectedRow = "bg-primary-soft/60";
const otherRow = "hover:bg-muted/40";

const cellStyles = "px-3 py-3 align-middle text-sm text-foreground";

// The name takes the width that is left and ends in "…" when it is too long.
const nameCellStyles = "w-full max-w-0 px-3 py-3 align-middle";
const nameStyles =
  "block truncate rounded-xs text-sm font-semibold text-foreground transition-colors " +
  "hover:text-primary hover:underline";

export function ProductTableRow({ product, isSelected, actions }: ProductTableRowProps) {
  const dashboardHref = useDashboardHref();
  return (
    <tr className={`${rowBase} ${isSelected ? selectedRow : otherRow}`}>
      <td className="pl-2 align-middle">
        <ProductSelectBox
          label={`Select ${product.name}`}
          checked={isSelected}
          onChange={(selected) => actions.onSelect(product, selected)}
        />
      </td>

      <td className={nameCellStyles}>
        <div className="flex items-center gap-3">
          <ProductTableThumbnail src={mainPhoto(product)} alt="" />
          <div className="min-w-0">
            <Link href={dashboardHref(`/products/${product.id}/edit`)} className={nameStyles}>
              {product.name}
            </Link>
            <p className="mt-0.5 truncate text-[13px] text-muted-foreground">
              {product.category || "No category yet"}
              {/* While the "Sold in" column has no room. */}
              {product.soldIn !== "everywhere" && (
                <span className="@[50rem]:hidden">
                  , {productPlaceLabels[product.soldIn].toLowerCase()}
                </span>
              )}
            </p>
          </div>
        </div>
      </td>

      <td className={`${cellStyles} whitespace-nowrap`}>
        <ProductPriceLabel product={product} />
      </td>
      <td className={`${cellStyles} whitespace-nowrap`}>
        <ProductStockLabel product={product} />
      </td>
      <td className={cellStyles}>
        <ProductStatusBadge status={product.status} />
      </td>
      <td className={`${cellStyles} hidden whitespace-nowrap @[50rem]:table-cell`}>
        {productPlaceLabels[product.soldIn]}
      </td>
      <td
        className={`${cellStyles} hidden whitespace-nowrap text-muted-foreground tabular-nums @[58rem]:table-cell`}
      >
        {updatedOnText(product.updatedAt)}
      </td>

      <td className="pr-2 text-right align-middle">
        <ProductActionsMenu product={product} actions={actions} />
      </td>
    </tr>
  );
}
