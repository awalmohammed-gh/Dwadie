// Turns a catalog listing (lib/marketplace-listings.ts) into the shape a
// MarketplaceProductCard shows: prices formatted as cedis, the discount
// worked out, and in or out of stock.

import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import { isOutOfStock } from "@/components/marketplace/ProductAvailability";
import { formatCedis } from "@/lib/format-price";
import type { MarketplaceCardProduct, MarketplaceListing } from "@/lib/types";

export function toMarketplaceCard(product: MarketplaceListing): MarketplaceCardProduct {
  const discount = discountPercentage(product.originalPrice, product.price);

  let highlight: MarketplaceCardProduct["highlight"];
  if (product.isBestSeller) {
    highlight = "Best seller";
  } else if (product.isNewArrival) {
    highlight = "New";
  }
  return {
    id: product.id,
    name: product.name,
    vendorName: product.businessName,
    vendorHref: product.vendorHref,
    vendorSlug: product.vendorSlug,
    productSlug: product.productSlug,
    productHref: product.href,
    price: formatCedis(product.price),
    originalPrice: discount > 0 && product.originalPrice !== undefined ? formatCedis(product.originalPrice) : undefined,
    discountPercent: discount,
    inStock: !isOutOfStock(product.stockCount),
    quickAdd: product.quickAdd,
    imageSrc: product.imageSrc,
    town: product.town,
    highlight,
  };
}
