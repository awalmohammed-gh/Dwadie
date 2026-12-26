"use client";

import { useRef, useState, type ReactNode } from "react";
import { ShoppingBag } from "lucide-react";
import { CartItem } from "@/components/cart/CartItem";
import { CartItemList } from "@/components/cart/CartItemList";
import { useAllCarts, useCartRestored } from "@/components/cart/useCart";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { Spinner } from "@/components/ui/Spinner";
import { formatCedis } from "@/lib/format-price";
import type { CartShop } from "@/lib/types";

// The content of the marketplace's cart page (/cart): one card per shop with
// its items (the approved cart parts), its subtotal and a button to that
// shop's checkout, where the shopper adds their details and sends the order.
//
// Client Component: it reads the saved carts.

type AllCartsViewProps = {
  /** Every store (cartShops). */
  shops: CartShop[];
};

// ── Styles ───────────────────────────────────────────────────

// No outline when the page moves the focus here after a removal: it isn't
// something to click.
const headingStyles =
  "font-heading text-2xl font-bold text-foreground sm:text-[1.75rem] focus:outline-none";
const introStyles = "mt-2 text-sm text-muted-foreground";
const waitingStyles = "flex justify-center py-16";

// The shops, one under another, at most 896px wide.
const shopsStyles = "mt-6 flex max-w-4xl flex-col gap-8";

// Under a shop's items: the subtotal and the button; stacked on phones.
const shopFooterStyles =
  "mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between";
const subtotalStyles = "text-sm text-muted-foreground";
const subtotalAmountStyles = "ml-2 text-lg font-bold text-foreground";

export function AllCartsView({ shops }: AllCartsViewProps) {
  const { shopCarts } = useAllCarts(shops);
  const restored = useCartRestored();
  const headingRef = useRef<HTMLHeadingElement>(null);

  // What screen readers are told after a removal.
  const [announcement, setAnnouncement] = useState("");

  // The remove button is gone with its item, so the focus moves to the
  // heading instead of being lost.
  function handleRemoved(name: string) {
    setAnnouncement(`Removed ${name} from your cart.`);
    headingRef.current?.focus();
  }

  let content: ReactNode;
  if (!restored) {
    content = (
      <div className={waitingStyles}>
        <Spinner label="Loading your cart" />
      </div>
    );
  } else if (shopCarts.length === 0) {
    content = (
      <EmptyState
        icon={<ShoppingBag />}
        title="Your cart is empty"
        description="Products you add from any shop will show here."
        action={<ButtonLink href="/marketplace">Browse the marketplace</ButtonLink>}
      />
    );
  } else {
    content = (
      <>
        <p className={introStyles}>
          Each shop gets its own order on WhatsApp. Choose a shop to finish its order.
        </p>

        <div className={shopsStyles}>
          {shopCarts.map(({ shop, items, itemCount, subtotal }) => (
            <div key={shop.slug}>
              <CartItemList
                storeSlug={shop.slug}
                storeName={shop.name}
                storeLogoSrc={shop.logoSrc}
                storeHref={shop.href}
                itemCount={itemCount}
              >
                {items.map((item) => (
                  <CartItem
                    key={item.id}
                    storeSlug={shop.slug}
                    item={item}
                    href={`${shop.href}/products/${item.productSlug}`}
                    optionText={item.variantName}
                    onRemoved={handleRemoved}
                  />
                ))}
              </CartItemList>

              <div className={shopFooterStyles}>
                <p className={subtotalStyles}>
                  Subtotal
                  <span className={subtotalAmountStyles}>{formatCedis(subtotal)}</span>
                </p>
                <ButtonLink href={shop.checkoutHref}>Order from {shop.name}</ButtonLink>
              </div>
            </div>
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <h1 ref={headingRef} tabIndex={-1} className={headingStyles}>
        Your cart
      </h1>

      {content}

      {/* Always on the page, so screen readers read each new message. */}
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </>
  );
}
