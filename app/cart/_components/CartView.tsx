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
import { ShieldCheck } from "lucide-react";
import { MarketplaceCategoryBar } from "@/app/_components/MarketplaceCategoryBar";
import { MarketplaceFooter } from "@/app/_components/MarketplaceFooter";
import { MarketplaceHeader } from "@/app/_components/MarketplaceHeader";
import { useAllCarts, useCartRestored, type AllCarts } from "@/components/cart/useCart";
import { PageContainer } from "@/components/layout/PageContainer";
import {
  CartItemList,
  EmptyMarketplaceCart,
  cartOutlineButton,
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
  "mt-6 grid grid-cols-1 gap-5 lg:mt-8 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:items-start lg:gap-8";

// White boxes on the page's warm off-white.
const cardStyles = "rounded-2xl border border-border bg-surface px-4 sm:px-6";

// 160px from the top: clear of the sticky header.
const summaryStyles = `${cardStyles} py-5 sm:py-6 lg:sticky lg:top-40`;

const rowStyles = "flex items-baseline justify-between gap-4";

const clearStyles =
  "inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-muted-foreground " +
  "underline underline-offset-4 hover:text-error";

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
    content = (
      <div className={`mt-6 ${cardStyles}`}>
        <EmptyMarketplaceCart />
      </div>
    );
  } else {
    content = (
      <div className={layoutStyles}>
        <div className="min-w-0 space-y-3">
          <section aria-label="Cart items" className={`py-1 ${cardStyles}`}>
            <CartItemList
              lines={cart.lines}
              large
              onRemoved={(name) => announce(`Removed ${name} from your cart.`)}
            />
          </section>
          <button type="button" onClick={clearCart} className={clearStyles}>Clear cart</button>
        </div>

        <CartSummary cart={cart} />
      </div>
    );
  }

  return (
    <div className="flex min-h-full flex-1 flex-col bg-[#fbfbf8]">
      <MarketplaceHeader
        selectedLocation={location}
        onLocationChange={setLocation}
        bagCount={cart.itemCount}
        onOpenBag={goToTop}
      >
        <MarketplaceCategoryBar selectedCategory="All" onSelectCategory={openCategory} />
      </MarketplaceHeader>

      <main className="flex-1">
        <PageContainer className="pt-7 pb-14 lg:pt-10 lg:pb-20">
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="font-heading text-[1.75rem] leading-tight font-extrabold tracking-tight focus:outline-none lg:text-[2.25rem]"
          >
            Your cart
          </h1>
          {!isEmpty && (
            <p className="mt-1 text-[15px] text-muted-foreground">{itemCountText(cart.itemCount)}</p>
          )}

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
      <h2 id="cart-summary-title" className="font-heading text-xl font-extrabold tracking-tight">
        Summary
      </h2>

      <dl className="mt-4 space-y-3 border-t border-border pt-4 text-[15px]">
        <div className={rowStyles}>
          <dt>{itemCountText(cart.itemCount)}</dt>
          <dd className="whitespace-nowrap">{formatCedis(cart.total)}</dd>
        </div>
        <div className={rowStyles}>
          <dt>Delivery</dt>
          <dd className="text-right text-muted-foreground">Confirmed after you order</dd>
        </div>
      </dl>

      <p className={`mt-4 border-t border-border pt-4 font-heading text-lg font-extrabold ${rowStyles}`}>
        <span>Items total</span>
        <span className="text-2xl tracking-tight whitespace-nowrap text-forest">{formatCedis(cart.total)}</span>
      </p>

      <div className="mt-5 grid gap-3">
        <Link href={checkoutPageHref} className={cartSolidButton}>Checkout</Link>
        <Link href={marketplacePageHref} className={cartOutlineButton}>Continue shopping</Link>
      </div>

      <p className="mt-4 flex items-start gap-2 text-[13px] leading-5 text-muted-foreground">
        <ShieldCheck aria-hidden="true" className="size-5 shrink-0 text-forest" />
        You pay sellers directly. Dwadie doesn&apos;t take payments.
      </p>
    </section>
  );
}
