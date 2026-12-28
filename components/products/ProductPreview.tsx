"use client";

import Image from "next/image";
import { MessageCircle, Package } from "lucide-react";
import { useVendorDashboard } from "@/components/dashboard/VendorDashboardProvider";
import { ProductStatusBadge } from "@/components/products/ProductStatusBadge";
import { formatCedis } from "@/lib/format-price";
import { productFromForm } from "@/lib/product-form";
import { productPlaceLabels, stockLevel, stockText } from "@/lib/product-list";
import { productAddress } from "@/lib/products";
import type { ProductFormValues } from "@/lib/types";

// 8.30 ProductPreview: Read-only view of current mock product information.

type ProductPreviewProps = {
  values: ProductFormValues;
};

export function ProductPreview({ values }: ProductPreviewProps) {
  const { storeLink } = useVendorDashboard();
  const primaryImage =
    values.images.find((img) => img.isPrimary) ?? values.images[0];
  const isLocalUrl =
    primaryImage !== undefined &&
    (primaryImage.url.startsWith("blob:") ||
      primaryImage.url.startsWith("data:"));

  const parsedPrice = Number(values.price);
  const hasValidPrice =
    values.price.trim() !== "" && !Number.isNaN(parsedPrice) && parsedPrice > 0;

  const parsedDiscount = Number(values.discountPrice);
  const hasValidDiscount =
    hasValidPrice &&
    values.discountPrice.trim() !== "" &&
    !Number.isNaN(parsedDiscount) &&
    parsedDiscount > 0 &&
    parsedDiscount < parsedPrice;

  const shownPrice = hasValidDiscount
    ? parsedDiscount
    : hasValidPrice
      ? parsedPrice
      : 0;

  // What would be saved, so the preview and the list say the same.
  const product = productFromForm(values, "preview", "");
  const inStock = stockLevel(product) !== "out";
  const details = product.details ?? [];

  return (
    <section
      aria-label="Storefront product preview"
      className="overflow-hidden rounded-xl border border-border bg-surface"
    >
      <div className="flex items-center justify-between border-b border-border bg-muted/50 px-4 py-3">
        <h2 className="font-heading text-sm font-bold text-foreground">
          Storefront preview
        </h2>
        <ProductStatusBadge status={values.status} />
      </div>

      <div className="p-4">
        {/* Square image preview */}
        <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl border border-border/70 bg-muted text-muted-foreground">
          {primaryImage ? (
            <Image
              src={primaryImage.url}
              alt={values.name || "Product preview"}
              fill
              sizes="(min-width: 1024px) 320px, 100vw"
              unoptimized={isLocalUrl}
              className="object-cover"
            />
          ) : (
            <div className="flex flex-col items-center gap-1.5 text-center">
              <Package aria-hidden="true" className="size-8" />
              <span className="text-xs font-medium">No photo uploaded yet</span>
            </div>
          )}

          {hasValidDiscount && (
            <span className="absolute top-2.5 left-2.5 rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold text-primary shadow-2xs">
              Sale
            </span>
          )}
        </div>

        {/* Category + Name */}
        <div className="mt-3.5">
          <p className="text-xs font-medium text-muted-foreground">
            {values.category || "Uncategorized"}
          </p>
          <h3 className="mt-0.5 font-heading text-base font-bold text-foreground">
            {values.name.trim() || "Untitled product"}
          </h3>
        </div>

        {/* Price + Availability */}
        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
          <div className="tabular-nums">
            <span className="font-heading text-lg font-extrabold text-foreground">
              {formatCedis(shownPrice > 0 ? shownPrice : 0)}
            </span>
            {hasValidDiscount && (
              <span className="ml-2 text-xs text-muted-foreground line-through">
                {formatCedis(parsedPrice)}
              </span>
            )}
          </div>

          <span
            className={
              inStock
                ? "text-xs font-semibold text-success-strong"
                : "text-xs font-semibold text-muted-foreground"
            }
          >
            {stockText(product)}
          </span>
        </div>

        {/* Description preview */}
        {values.description.trim() !== "" && (
          <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
            {values.description}
          </p>
        )}

        {/* Details (18.2) */}
        {details.length > 0 && (
          <dl className="mt-3 flex flex-col gap-1.5 border-t border-border/75 pt-3 text-xs">
            {details.map(({ name, value }) => (
              <div key={name} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-2">
                <dt className="wrap-anywhere text-muted-foreground">{name}</dt>
                <dd className="line-clamp-2 wrap-anywhere text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        )}

        {/* Options summary */}
        {product.variants.length > 0 && (
          <div className="mt-3 border-t border-border/75 pt-3">
            <p className="text-xs font-medium text-muted-foreground">
              Options ({product.variants.length})
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {product.variants.map((variant) => (
                <span
                  key={variant.id}
                  className={
                    variant.available
                      ? "rounded-md border border-border bg-surface px-2 py-0.5 text-xs font-medium text-foreground"
                      : "rounded-md border border-border bg-muted px-2 py-0.5 text-xs text-muted-foreground line-through"
                  }
                >
                  {variant.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Mock WhatsApp CTA + Public URL */}
        <div
          aria-hidden="true"
          className={`mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-control text-xs font-semibold ${
            inStock
              ? "bg-primary text-surface"
              : "bg-muted text-muted-foreground"
          }`}
        >
          <MessageCircle className="size-4" />
          {inStock ? "Order on WhatsApp" : "Currently unavailable"}
        </div>

        <p className="mt-2.5 truncate text-xs text-muted-foreground">
          {productAddress(storeLink, values.slug)}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Sold in: {productPlaceLabels[values.soldIn].toLowerCase()}
        </p>
      </div>
    </section>
  );
}
