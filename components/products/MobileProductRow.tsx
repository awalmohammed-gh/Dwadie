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

// One product in the list on phones (8.14, rebuilt in 18.1): the photo, name
// and menu, then the price beside the stock, then the status and when it was
// last changed. Where it is sold is only said when it isn't everywhere.

type MobileProductRowProps = {
  product: VendorProduct;
  isSelected: boolean;
  actions: ProductListActions;
};

const rowStyles = "flex items-start gap-1 py-3 pr-2 pl-1 text-sm";
const nameStyles =
  "line-clamp-2 rounded-xs text-[15px] leading-5 font-semibold text-foreground hover:underline";

export function MobileProductRow({ product, isSelected, actions }: MobileProductRowProps) {
  const dashboardHref = useDashboardHref();
  let lastLine = `Updated ${updatedOnText(product.updatedAt)}`;
  if (product.soldIn !== "everywhere") {
    lastLine = `${productPlaceLabels[product.soldIn]}, updated ${updatedOnText(product.updatedAt)}`;
  }

  return (
    <li className={`${rowStyles} ${isSelected ? "bg-primary-soft/60" : ""}`}>
      <ProductSelectBox
        label={`Select ${product.name}`}
        checked={isSelected}
        onChange={(selected) => actions.onSelect(product, selected)}
      />
      <ProductTableThumbnail src={mainPhoto(product)} alt="" />

      <div className="ml-2 min-w-0 flex-1">
        <div className="flex items-start justify-between gap-1">
          <div className="min-w-0 pt-0.5">
            <Link href={dashboardHref(`/products/${product.id}/edit`)} className={nameStyles}>
              {product.name}
            </Link>
            <p className="mt-0.5 truncate text-[13px] text-muted-foreground">
              {product.category || "No category yet"}
            </p>
          </div>
          <ProductActionsMenu product={product} actions={actions} />
        </div>

        <div className="mt-2.5 grid grid-cols-2 gap-3 pr-2">
          <ProductPriceLabel product={product} />
          <ProductStockLabel product={product} />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 pr-2">
          <ProductStatusBadge status={product.status} />
          <span className="text-[13px] text-muted-foreground">{lastLine}</span>
        </div>
      </div>
    </li>
  );
}
