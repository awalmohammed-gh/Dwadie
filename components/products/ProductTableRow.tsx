import Link from "next/link";
import { ProductActionsMenu } from "@/components/products/ProductActionsMenu";
import { ProductStatusBadge } from "@/components/products/ProductStatusBadge";
import { ProductTableCell } from "@/components/products/ProductTableCell";
import { ProductTableThumbnail } from "@/components/products/ProductTableThumbnail";
import { formatCedis } from "@/lib/format-price";
import { productAvailabilityLabels } from "@/lib/products";
import type { VendorProduct } from "@/lib/types";

// 8.12 ProductTableRow: 64-72px height, neutral divider, assembled approved cells.

type ProductTableRowProps = {
  product: VendorProduct;
  onTogglePublish?: (productId: string) => void;
  onDeleteRequest?: (productId: string) => void;
};

export function ProductTableRow({
  product,
  onTogglePublish,
  onDeleteRequest,
}: ProductTableRowProps) {
  const primaryImage =
    product.images.find((img) => img.isPrimary) ?? product.images[0];
  const hasDiscount =
    product.discountPrice !== undefined &&
    product.discountPrice < product.price;
  const displayPrice = hasDiscount
    ? (product.discountPrice ?? product.price)
    : product.price;
  const inStock = product.availability === "in_stock";

  return (
    <tr className="h-17 border-b border-border transition-colors last:border-b-0 hover:bg-muted/30">
      <ProductTableCell>
        <div className="flex items-center gap-3">
          <ProductTableThumbnail src={primaryImage?.url} alt="" />
          <div className="min-w-0">
            <Link
              href={`/dashboard/products/${product.id}/edit`}
              className="block truncate rounded-xs font-semibold text-foreground transition-colors hover:text-primary hover:underline"
            >
              {product.name}
            </Link>
            {product.variants.length > 0 && (
              <p className="mt-0.5 text-xs text-muted-foreground">
                {product.variants.length}{" "}
                {product.variants.length === 1 ? "variant" : "variants"}
              </p>
            )}
          </div>
        </div>
      </ProductTableCell>

      <ProductTableCell className="text-muted-foreground">
        {product.category}
      </ProductTableCell>

      <ProductTableCell className="tabular-nums">
        <span className="font-semibold text-foreground">
          {formatCedis(displayPrice)}
        </span>
        {hasDiscount && (
          <span className="ml-2 text-xs text-muted-foreground line-through">
            {formatCedis(product.price)}
          </span>
        )}
      </ProductTableCell>

      <ProductTableCell>
        <ProductStatusBadge status={product.status} />
      </ProductTableCell>

      <ProductTableCell>
        <span
          className={
            inStock
              ? "inline-flex items-center gap-1.5 text-sm font-medium text-success-strong"
              : "inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground"
          }
        >
          <span
            aria-hidden="true"
            className={
              inStock
                ? "size-2 rounded-full bg-success"
                : "size-2 rounded-full bg-input"
            }
          />
          {productAvailabilityLabels[product.availability]}
        </span>
      </ProductTableCell>

      <ProductTableCell align="right">
        <ProductActionsMenu
          productId={product.id}
          productName={product.name}
          productSlug={product.slug}
          status={product.status}
          onTogglePublish={onTogglePublish}
          onDeleteRequest={onDeleteRequest}
        />
      </ProductTableCell>
    </tr>
  );
}
