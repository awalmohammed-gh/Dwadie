"use client";

// The marketplace's full cart page, /cart (rebuilt in 17.27): everything the
// shopper has added in one list, whichever shops it is from (17.28), beside a
// summary with one checkout button.
//
// Phones and tablets have one column, the summary last. From 1024px the
// summary is on the right and stays in view.
//
// Client Component: the saved carts are in the shopper's browser.

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MarketplaceCategoryBar } from "@/app/_components/MarketplaceCategoryBar";
import { MarketplaceFooter } from "@/app/_components/MarketplaceFooter";
import { MarketplaceHeader } from "@/app/_components/MarketplaceHeader";
import { useAllCarts, useCartRestored, type AllCarts } from "@/components/cart/useCart";
import { summaryPanelStyles } from "@/components/checkout/CheckoutSection";
import { PageContainer } from "@/components/layout/PageContainer";
import {
  CartItemList,
  EmptyMarketplaceCart,
  cartSolidButton,
  itemCountText,
} from "@/components/marketplace/MarketplaceCartParts";
import { Spinner } from "@/components/ui/Spinner";
import { MobileBottomNavigation } from "@/components/marketplace/MobileBottomNavigation";
import { formatCedis } from "@/lib/format-price";
import { allOfGhana } from "@/lib/locations";
import { checkoutPageHref, marketplaceCategoryHref, marketplacePageHref } from "@/lib/marketplace";
import type { CartShop, HomeCategoryId } from "@/lib/types";

type CartViewProps = {
  /** Every store (cartShops). */
  shops: CartShop[];
};

// ── Styles ───────────────────────────────────────────────────

const layoutStyles =
  "mt-5 grid grid-cols-1 gap-8 lg:mt-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-12 xl:gap-16";

// 160px from the top: clear of the sticky header.
const summaryStyles = `${summaryPanelStyles} p-5 sm:p-6 lg:sticky lg:top-40`;

const rowStyles = "flex items-baseline justify-between gap-4";

// Over the items: how many, and "Clear cart" at the end of the line.
const listTopStyles = "flex min-h-11 items-center justify-between gap-4 border-b border-border";
const clearStyles =
  "inline-flex min-h-11 items-center rounded-xs text-sm text-muted-foreground " +
  "underline underline-offset-4 hover:text-error";

// "Continue shopping": only words, under the one button that matters.
const continueStyles =
  "inline-flex min-h-11 items-center justify-center rounded-xs text-[15px] font-semibold text-forest " +
  "hover:underline hover:underline-offset-4";

export function CartView({ shops }: CartViewProps) {
  const router = useRouter();
  const cart = useAllCarts(shops);
  const cartIsRead = useCartRestored();
  const [location, setLocation] = useState<string>(allOfGhana);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // What screen readers are told after a removal.
  const [announcement, setAnnouncement] = useState("");

  const isEmpty = cart.lines.length === 0;

  // The button is gone with its item, so the keyboard moves to the heading
  // instead of being lost.
  function announce(message: string) {
    setAnnouncement(message);
    headingRef.current?.focus({ preventScroll: true });
  }

  function clearCart() {
    cart.clearAll();
    announce("Your cart is now empty.");
  }

  // This page already is the cart, so "Cart" in the header goes to its top.
  function goToTop() {
    window.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }

  function openCategory(category: HomeCategoryId) {
    router.push(marketplaceCategoryHref(category));
  }

  let content: ReactNode;
  if (!cartIsRead) {
    content = (
      <div className="flex justify-center py-20">
        <Spinner label="Loading your cart" />
      </div>
    );
  } else if (isEmpty) {
    content = <EmptyMarketplaceCart />;
  } else {
    content = (
      <div className={layoutStyles}>
        <div className="min-w-0">
          <div className={listTopStyles}>
            <p className="text-sm text-muted-foreground">{itemCountText(cart.itemCount)}</p>
            <button type="button" onClick={clearCart} className={clearStyles}>Clear cart</button>
          </div>
          <section aria-label="Cart items">
            <CartItemList
              lines={cart.lines}
              large
              onRemoved={(name) => announce(`Removed ${name} from your cart.`)}
            />
          </section>
        </div>

        <CartSummary cart={cart} />
      </div>
    );
  }

  return (
    <div className="flex min-h-full flex-1 flex-col bg-surface">
      <MarketplaceHeader
        selectedLocation={location}
        onLocationChange={setLocation}
        bagCount={cart.itemCount}
        onOpenBag={goToTop}
      >
        <MarketplaceCategoryBar selectedCategory="All" onSelectCategory={openCategory} />
      </MarketplaceHeader>

      <main className="flex-1 [--radius-control:0.375rem]">
        <PageContainer className="pt-6 pb-12 lg:pt-8 lg:pb-20">
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="font-heading text-2xl leading-tight font-bold tracking-[-0.015em] focus:outline-none sm:text-[1.75rem]"
          >
            Your cart
          </h1>

          {content}

          {/* Always on the page, so screen readers read each new message. */}
          <p role="status" className="sr-only">{announcement}</p>
        </PageContainer>
      </main>

      <MarketplaceFooter />
      <MobileBottomNavigation
        activeItem="cart"
        cartCount={cart.itemCount}
        onOpenCart={goToTop}
        onSelectCategory={openCategory}
      />
    </div>
  );
}

function CartSummary({ cart }: { cart: AllCarts }) {
  return (
    <section aria-labelledby="cart-summary-title" className={summaryStyles}>
      <h2 id="cart-summary-title" className="font-heading text-lg font-semibold">
        Summary
      </h2>

      <dl className="mt-4 space-y-3 text-[15px]">
        <div className={rowStyles}>
          <dt>Items total</dt>
          <dd className="text-xl font-bold whitespace-nowrap">{formatCedis(cart.total)}</dd>
        </div>
        <div className={rowStyles}>
          <dt>Delivery</dt>
          <dd className="text-right text-muted-foreground">Agreed after you order</dd>
        </div>
      </dl>

      <div className="mt-6 grid gap-1.5">
        <Link href={checkoutPageHref} className={cartSolidButton}>Checkout</Link>
        <Link href={marketplacePageHref} className={continueStyles}>Continue shopping</Link>
      </div>

      <p className="mt-3 border-t border-border pt-4 text-[13px] leading-5 text-muted-foreground">
        You pay sellers directly. Dwadie doesn&apos;t take payments.
      </p>
    </section>
  );
}
