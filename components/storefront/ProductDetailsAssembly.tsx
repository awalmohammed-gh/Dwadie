"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart/useCart";
import { ProductAvailability } from "@/components/marketplace/ProductAvailability";
import { ProductDetailActions } from "@/components/storefront/ProductDetailActions";
import { ProductDetailDescription } from "@/components/storefront/ProductDetailDescription";
import { ProductDetailPrice } from "@/components/storefront/ProductDetailPrice";
import { ProductDetailTitle } from "@/components/storefront/ProductDetailTitle";
import { ProductGallery } from "@/components/storefront/ProductGallery";
import { QuantityControl } from "@/components/storefront/QuantityControl";
import { RelatedProducts } from "@/components/storefront/RelatedProducts";
import { VariantSelector } from "@/components/storefront/VariantSelector";
import { StoreWishlistButton } from "@/components/store-website/StoreWishlistButton";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { cartItemId, largestQuantity } from "@/lib/cart";
import {
  firstSelection,
  isValueAvailable,
  productForCard,
  productPhotos,
  productPrice,
  singleCartItem,
  toProductCard,
  variantForSelection,
  type OptionSelection,
} from "@/lib/storefront";
import type {
  MarketplaceProduct,
  CartItem,
  StorefrontStore,
  StoreMenuLink,
  VendorProduct,
} from "@/lib/types";

// A product's page in a store (10.29, SV19): the approved product parts in
// order.
//
//   Breadcrumbs        the levels above, then this product (16.25)
//   ProductGallery     photos (10.15 to 10.17), beside the details from 1024px
//   details            category, title with the wishlist heart (16.27),
//                      price, stock, options, quantity, actions
//                      (10.18 to 10.24), an extra part when given (the
//                      marketplace's "Sold by", 16.39), then the
//                      description (10.20)
//   RelatedProducts    more from the same store (10.25)
//
// Phase 16 (16.34): the store's header and footer now come from the store
// website's frame (app/[storeSlug]/layout.tsx), and the page around this
// sets the width, so the same parts also serve the marketplace's product
// page (16.39).
//
// Client Component: it keeps the chosen options and quantity.
// The page gives it a key per product, so moving to another product starts
// fresh instead of keeping the last product's size.

type ProductDetailsAssemblyProps = {
  store: StorefrontStore;
  product: VendorProduct;
  /** Other products from the store (relatedProducts). */
  related: VendorProduct[];
  /** The levels above this product, top first, e.g. Home, then its
      category (16.25). */
  breadcrumbItems: StoreMenuLink[];
  /** Shown under the buttons, e.g. the marketplace's "Sold by" panel. */
  extraDetails?: ReactNode;
};

// ── Styles ───────────────────────────────────────────────────

// 16px above the breadcrumbs, 24px under them.
const breadcrumbSpacing = "pt-4 pb-6";

// Photos and details: stacked, side by side in two equal columns from
// 1024px with 40px between them, their tops lined up.
const productLayout = "grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-10";

// The details column, its parts spaced by the margins below.
const detailsColumn = "flex flex-col";

// The category above the title: 13px semibold grey.
const categoryStyles = "text-[13px] font-semibold text-muted-foreground";

// The title with the wishlist heart on its right, lined up at the top.
const titleRowStyles = "flex items-start justify-between gap-4";

// Spacing between the details' parts.
const titleSpacing = "mt-1";
const priceSpacing = "mt-3";
const stockSpacing = "mt-1";
const optionsSpacing = "mt-6";
const quantityBlock = "mt-6";
const actionsSpacing = "mt-6";
const descriptionSpacing = "mt-8 border-t border-border pt-6";

// The quantity's label above its control.
const quantityLabelStyles = "mb-2.5 text-sm font-semibold text-foreground";

// The extra part, 24px under the buttons.
const extraSpacing = "mt-6";

// "More from..." 64px under the product.
const relatedSpacing = "mt-16";

export function ProductDetailsAssembly({
  store,
  product,
  related,
  breadcrumbItems,
  extraDetails,
}: ProductDetailsAssemblyProps) {
  const router = useRouter();
  const cart = useCart(store.slug);

  const [selection, setSelection] = useState<OptionSelection>(() =>
    firstSelection(product),
  );
  const [quantity, setQuantity] = useState(1);

  const hasOptions = product.optionGroups.length > 0;
  const variant = variantForSelection(product, selection);
  const price = productPrice(product, variant);
  const photos = productPhotos(product);

  // The option's name in the cart: the variant's own name, or the chosen
  // values when no variant matches (it then can't be bought anyway).
  let variantName = "";
  if (hasOptions) {
    variantName =
      variant?.name ??
      product.optionGroups.map((group) => selection[group.name]).join(" / ");
  }

  // Why it can't be bought, if it can't (SV16).
  let unavailableReason: string | undefined;
  if (product.availability === "out_of_stock") {
    unavailableReason = "Out of stock";
  } else if (hasOptions && (variant === undefined || !variant.available)) {
    unavailableReason = "This option is unavailable. Choose another.";
  }

  // The item as it would go in the cart.
  const line: CartItem = {
    id: cartItemId(product.slug, variantName),
    productSlug: product.slug,
    productName: product.name,
    variantName,
    unitPrice: price.current,
    quantity,
    imageSrc: photos[0],
  };

  // The stock label (4.13) shows only "Out of stock": the dashboard doesn't
  // count stock, so there is no number to show otherwise.
  let stockCount: number | undefined;
  if (product.availability === "out_of_stock") {
    stockCount = 0;
  }

  function chooseValue(groupName: string, value: string) {
    setSelection({ ...selection, [groupName]: value });
  }

  // A related card's add to cart button: the same rule as the store page
  // (SV9). A product with options opens its page; any other goes in.
  function handleAddRelated(card: MarketplaceProduct) {
    const relatedProduct = productForCard(store, related, card);
    if (relatedProduct === undefined) {
      return;
    }
    if (relatedProduct.optionGroups.length > 0 && card.href !== undefined) {
      router.push(card.href);
      return;
    }
    cart.addItem(singleCartItem(relatedProduct));
  }

  return (
    <>
      <Breadcrumbs
        items={breadcrumbItems}
        current={product.name}
        className={breadcrumbSpacing}
      />

      <div className={productLayout}>
        <ProductGallery photos={photos} productName={product.name} />

        <div className={detailsColumn}>
          <p className={categoryStyles}>{product.category}</p>
          <div className={`${titleRowStyles} ${titleSpacing}`}>
            <ProductDetailTitle>{product.name}</ProductDetailTitle>
            <StoreWishlistButton
              storeSlug={store.slug}
              productSlug={product.slug}
              productName={product.name}
              className="shrink-0"
            />
          </div>
          <ProductDetailPrice
            currentPrice={price.current}
            originalPrice={price.original}
            className={priceSpacing}
          />
          <ProductAvailability stockCount={stockCount} className={stockSpacing} />

          <VariantSelector
            groups={product.optionGroups}
            selection={selection}
            onSelect={chooseValue}
            isValueAvailable={(groupName, value) =>
              isValueAvailable(product, selection, groupName, value)
            }
            className={optionsSpacing}
          />

          <div className={quantityBlock}>
            {/* Seen only: the control is already named "Quantity" for
                screen readers, so this would be read twice. */}
            <p aria-hidden="true" className={quantityLabelStyles}>
              Quantity
            </p>
            <QuantityControl
              value={quantity}
              onChange={setQuantity}
              max={largestQuantity}
              label="Quantity"
            />
          </div>

          <ProductDetailActions
            store={store}
            line={line}
            unavailableReason={unavailableReason}
            className={actionsSpacing}
          />

          {extraDetails !== undefined && (
            <div className={extraSpacing}>{extraDetails}</div>
          )}

          <ProductDetailDescription className={descriptionSpacing}>
            {product.description}
          </ProductDetailDescription>
        </div>
      </div>

      <RelatedProducts
        products={related.map((relatedProduct) => toProductCard(store, relatedProduct))}
        storeName={store.name}
        onAddProduct={handleAddRelated}
        className={relatedSpacing}
      />
    </>
  );
}
