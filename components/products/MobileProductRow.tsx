import Link from "next/link";
import { ProductActionsMenu } from "@/components/products/ProductActionsMenu";
import { ProductStatusBadge } from "@/components/products/ProductStatusBadge";
import { ProductTableThumbnail } from "@/components/products/ProductTableThumbnail";
import { formatCedis } from "@/lib/format-price";
import { productAvailabilityLabels } from "@/lib/products";
import type { VendorProduct } from "@/lib/types";

// 8.14 MobileProductRow: Thumbnail, name, price, status and actions in compact responsive layout.

type MobileProductRowProps = {
  product: VendorProduct;
  onTogglePublish?: (productId: string) => void;
  onDeleteRequest?: (productId: string) => void;
};

export function MobileProductRow({
  product,
  onTogglePublish,
  onDeleteRequest,
}: MobileProductRowProps) {
  const primaryImage =
    product.images.find((img) => img.isPrimary) ?? product.images[0];
  const hasDiscount =
    product.discountPrice !== undefined &&
    product.discountPrice < product.price;
  const displayPrice = hasDiscount
    ? (product.discountPrice ?? product.price)
    : product.price;

  return (
    <div className="flex items-start gap-3.5 p-4">
      <ProductTableThumbnail src={primaryImage?.url} alt="" />

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link
              href={`/dashboard/products/${product.id}/edit`}
              className="block truncate rounded-xs text-sm font-semibold text-foreground hover:text-primary hover:underline"
            >
              {product.name}
            </Link>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              {product.category}
            </p>
          </div>

          <ProductActionsMenu
            productId={product.id}
            productName={product.name}
            productSlug={product.slug}
            status={product.status}
            onTogglePublish={onTogglePublish}
            onDeleteRequest={onDeleteRequest}
          />
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="tabular-nums">
            <span className="text-sm font-bold text-foreground">
              {formatCedis(displayPrice)}
            </span>
            {hasDiscount && (
              <span className="ml-1.5 text-xs text-muted-foreground line-through">
                {formatCedis(product.price)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">
              {productAvailabilityLabels[product.availability]}
            </span>
            <ProductStatusBadge status={product.status} />
          </div>
        </div>
      </div>
    </div>
  );
}
