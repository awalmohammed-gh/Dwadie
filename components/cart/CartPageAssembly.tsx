"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CartItem } from "@/components/cart/CartItem";
import { CartItemList } from "@/components/cart/CartItemList";
import { CartSummary } from "@/components/cart/CartSummary";
import { EmptyCart } from "@/components/cart/EmptyCart";
import { useCart, useCartRestored } from "@/components/cart/useCart";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Spinner } from "@/components/ui/Spinner";
import { storeCheckoutHref } from "@/lib/store-website";
import {
  cartOptionText,
  storefrontHref,
  storefrontProductHref,
} from "@/lib/storefront";
import type { StorefrontStore, VendorProduct } from "@/lib/types";

// A store's cart page, e.g. /amasfashion/cart (11.23, CA2): the approved
// cart parts in order, and nothing new.
//
//   Breadcrumbs      Home (the store's homepage), then "Cart"
//   "Your cart"      the page's heading
//   then one of:
//     waiting        a spinner, while the saved cart is read (11.21)
//     EmptyCart      nothing in the cart (11.22)
//     the cart       the items (11.10) beside the summary from 1024px:
//                    totals (11.13) and the way to the store's own
//                    checkout (17.41), where the order is sent from
//
// Phase 16 (16.34): the store's header (with its cart count) and footer now
// come from the store website's frame (app/[storeSlug]/layout.tsx), and the
// page sets the width. "Home" in the breadcrumbs is the store's homepage.
//
// Only this store's items are here (CA1).
//
// Client Component: it reads the cart.

type CartPageAssemblyProps = {
  store: StorefrontStore;
  /** The store's visible products, to link items to their pages and name
      their options (storefrontProducts). */
  products: VendorProduct[];
  /** What the store calls it: "bag" in a Boutique store (17.56). */
  place: "cart" | "bag";
};

// ── Styles ───────────────────────────────────────────────────

// 16px above the breadcrumbs, 16px under them.
const breadcrumbSpacing = "pt-4 pb-4";

// "Your cart": 24px, 28px from 640px. No outline when the page moves the
// focus here after a removal: it isn't something to click.
const headingStyles =
  "font-heading text-2xl font-bold text-foreground sm:text-[1.75rem] focus:outline-none";

// The spinner while the saved cart is read: centred, 64px of space.
const waitingStyles = "flex justify-center py-16";

// The items and the summary: stacked, side by side from 1024px with the
// summary 384px wide, 32px apart, their tops lined up.
const cartLayout =
  "mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-start";

// From 1024px the summary stays in view while the items scroll, below the
// 68px navbar.
const summaryPosition = "lg:sticky lg:top-24";

// "Checkout", in the store's colour, and the words under it.
const checkoutLinkStyles =
  "inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-store-action px-5 text-base " +
  "font-bold text-surface transition-colors duration-150 hover:bg-store-action-hover";
const checkoutNote = "mt-3 text-sm leading-5.5 text-muted-foreground";

// Under the items: "Continue shopping" and "Clear cart", side by side.
const listActions = "mt-4 flex flex-wrap items-center justify-between gap-3";

export function CartPageAssembly({ store, products, place }: CartPageAssemblyProps) {
  const cart = useCart(store.slug);
  const restored = useCartRestored();

  // What screen readers are told after a removal or clearing.
  const [announcement, setAnnouncement] = useState("");

  // The heading, where the focus goes when the focused button disappears.
  const headingRef = useRef<HTMLHeadingElement>(null);

  const storeHref = storefrontHref(store);

  // The product behind an item, when it is still in the store.
  function productFor(productSlug: string): VendorProduct | undefined {
    return products.find((product) => product.slug === productSlug);
  }

  // The remove button is gone with its item, so the focus moves to the
  // heading instead of being lost, and screen readers hear what happened.
  function handleRemoved(name: string) {
    setAnnouncement(`Removed ${name} from your ${place}.`);
    headingRef.current?.focus();
  }

  function clearCart() {
    cart.clearCart();
    setAnnouncement(`Your ${place} is now empty.`);
    headingRef.current?.focus();
  }

  // What shows under the heading: waiting, empty, or the cart.
  let content: ReactNode;
  if (!restored) {
    content = (
      <div className={waitingStyles}>
        <Spinner label={`Loading your ${place}`} />
      </div>
    );
  } else if (cart.items.length === 0) {
    content = <EmptyCart storeName={store.name} storeHref={storeHref} place={place} />;
  } else {
    content = (
      <div className={cartLayout}>
        <div>
          <CartItemList
            storeSlug={store.slug}
            storeName={store.name}
            storeLogoSrc={store.logoSrc}
            storeHref={storeHref}
            itemCount={cart.itemCount}
          >
            {cart.items.map((item) => {
              const product = productFor(item.productSlug);
              let href: string | undefined;
              if (product !== undefined) {
                href = storefrontProductHref(store, product.slug);
              }
              return (
                <CartItem
                  key={item.id}
                  storeSlug={store.slug}
                  item={item}
                  href={href}
                  optionText={cartOptionText(product, item.variantName)}
                  onRemoved={handleRemoved}
                  place={place}
                />
              );
            })}
          </CartItemList>

          <div className={listActions}>
            <ButtonLink href={storeHref} variant="ghost">
              Continue shopping
            </ButtonLink>
            <Button variant="ghost" onClick={clearCart}>
              Clear {place}
            </Button>
          </div>
        </div>

        <CartSummary
          itemCount={cart.itemCount}
          subtotal={cart.subtotal}
          className={summaryPosition}
        >
          <Link href={storeCheckoutHref(store)} className={checkoutLinkStyles}>
            Checkout
            <ArrowRight aria-hidden="true" className="size-4.5" />
          </Link>
          <p className={checkoutNote}>
            Choose delivery or pickup next. Nothing is paid on this website.
          </p>
        </CartSummary>
      </div>
    );
  }

  return (
    <>
      <Breadcrumbs
        items={[{ label: "Home", href: storeHref }]}
        current={place === "bag" ? "Bag" : "Cart"}
        className={breadcrumbSpacing}
      />

      <h1 ref={headingRef} tabIndex={-1} className={headingStyles}>
        Your {place}
      </h1>

      {content}

      {/* Always on the page, so screen readers read each new message. */}
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </>
  );
}
