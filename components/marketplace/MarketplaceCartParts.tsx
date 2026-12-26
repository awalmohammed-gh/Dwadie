"use client";

// The parts shared by the marketplace's cart window (MarketplaceCartWindow)
// and its full cart page, /cart (17.27), so the two always look and work the
// same: a shop's heading, one item, a checkout button and the empty cart.
//
// Client Components: their buttons change the saved cart.

import Image from "next/image";
import Link from "next/link";
import { ImageOff, ShoppingCart } from "lucide-react";
import { CartQuantityControl } from "@/components/cart/CartQuantityControl";
import { CartRemoveButton } from "@/components/cart/CartRemoveButton";
import type { ShopCart } from "@/components/cart/useCart";
import { StoreAvatar } from "@/components/store-website/StoreAvatar";
import { itemTotal } from "@/lib/cart";
import { shortOptionText } from "@/lib/checkout";
import { formatCedis } from "@/lib/format-price";
import { marketplaceDealsHref, marketplacePageHref } from "@/lib/marketplace";
import { formatWhatsAppNumber } from "@/lib/whatsapp";
import type { CartItem, CartShop } from "@/lib/types";

// ── Buttons ──────────────────────────────────────────────────

// Every cart button: 48px tall, rounded, bold 15px words that may wrap.
const buttonShape =
  "inline-flex min-h-12 items-center justify-center rounded-xl px-5 py-2.5 " +
  "text-center text-[15px] leading-tight font-bold transition-colors";

export const cartSolidButton = `${buttonShape} bg-forest text-surface hover:bg-primary-hover`;
export const cartOutlineButton =
  `${buttonShape} border-[1.5px] border-forest bg-surface text-forest hover:bg-primary-soft`;

/** "1 item", "4 items". */
export function itemCountText(count: number): string {
  return count === 1 ? "1 item" : `${count} items`;
}

// ── One shop's checkout ──────────────────────────────────────

type CartCheckoutLinkProps = {
  shop: CartShop;
  /** Shows only "Check out". Screen readers still hear the shop's name. */
  short?: boolean;
  /** Called on the way to the checkout, e.g. to close the cart window. */
  onLeave?: () => void;
};

/** To one shop's checkout, because each shop gets its own order. A shop with
    no usable WhatsApp number can't be sent one, so a short note shows. */
export function CartCheckoutLink({ shop, short = false, onLeave }: CartCheckoutLinkProps) {
  if (formatWhatsAppNumber(shop.whatsAppNumber) === undefined) {
    return (
      <p className="rounded-xl bg-warning-soft px-4 py-3 text-sm text-warning-strong">
        {shop.name} hasn&apos;t added a WhatsApp number yet, so this order can&apos;t be sent.
      </p>
    );
  }

  return (
    <Link href={shop.checkoutHref} onClick={onLeave} className={cartSolidButton}>
      {/* One text, so the words keep their spaces between them. */}
      <span>
        Check out <span className={short ? "sr-only" : ""}>with {shop.name}</span>
      </span>
    </Link>
  );
}

// ── A shop's heading ─────────────────────────────────────────

type CartShopHeadingProps = {
  shopCart: ShopCart;
  onLeave?: () => void;
};

export function CartShopHeading({ shopCart, onLeave }: CartShopHeadingProps) {
  const { shop, itemCount } = shopCart;
  return (
    <div className="flex items-center gap-3">
      <StoreAvatar storeSlug={shop.slug} name={shop.name} logoSrc={shop.logoSrc} size="sm" />
      <h3 className="min-w-0 font-heading font-extrabold">
        <Link href={shop.href} onClick={onLeave} className="rounded-sm hover:text-forest hover:underline">
          {shop.name}
        </Link>
      </h3>
      <span className="ml-auto shrink-0 text-sm text-muted-foreground">{itemCountText(itemCount)}</span>
    </div>
  );
}

// ── One item ─────────────────────────────────────────────────

type CartItemRowProps = {
  shop: CartShop;
  item: CartItem;
  /** A larger photo, for the full cart page. */
  large?: boolean;
  /** Called after the item is removed, with its name. */
  onRemoved: (name: string) => void;
  onLeave?: () => void;
};

// The photo on the left. On its right the name and the bin, then the
// quantity and what the item costs; the cost drops below when it is long.
const photoStyles =
  "relative grid shrink-0 place-items-center overflow-hidden rounded-xl bg-muted";

export function CartItemRow({ shop, item, large = false, onRemoved, onLeave }: CartItemRowProps) {
  const optionText = shortOptionText(undefined, item.variantName);
  const photoSize = large ? "size-18 sm:size-28" : "size-18 sm:size-22";

  return (
    <li className="flex gap-3.5 py-4 sm:gap-5">
      <div className={`${photoStyles} ${photoSize}`}>
        {item.imageSrc !== undefined && (
          <Image
            src={item.imageSrc}
            alt=""
            fill
            sizes="112px"
            // The window is on every page, so its photos load once it opens.
            loading={large ? "eager" : "lazy"}
            className="object-cover"
          />
        )}
        {item.imageSrc === undefined && (
          <ImageOff aria-hidden="true" className="size-6 text-muted-foreground" />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2.5">
        <div className="flex items-start gap-2">
          <div className="min-w-0 flex-1">
            <Link
              href={`/marketplace/${shop.slug}/${item.productSlug}`}
              onClick={onLeave}
              className="rounded-sm text-[15px] leading-snug font-bold hover:text-forest hover:underline"
            >
              {item.productName}
            </Link>
            {optionText !== "" && <p className="mt-0.5 text-sm text-muted-foreground">{optionText}</p>}
            {item.quantity > 1 && (
              <p className="mt-0.5 text-sm text-muted-foreground">{formatCedis(item.unitPrice)} each</p>
            )}
          </div>
          {/* Pulled into the corner, so the icon lines up with the name. */}
          <CartRemoveButton
            storeSlug={shop.slug}
            item={item}
            onRemoved={onRemoved}
            className="-mt-3 -mr-3"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <CartQuantityControl storeSlug={shop.slug} item={item} />
          <span className="ml-auto font-heading text-[15px] font-extrabold sm:text-base whitespace-nowrap text-forest">
            {formatCedis(itemTotal(item))}
          </span>
        </div>
      </div>
    </li>
  );
}

// ── The empty cart ───────────────────────────────────────────

export function EmptyMarketplaceCart({ onLeave }: { onLeave?: () => void }) {
  return (
    <div className="flex flex-col items-center px-4 py-8 text-center sm:py-10">
      <span className="grid size-18 place-items-center rounded-full bg-sand text-forest">
        <ShoppingCart aria-hidden="true" className="size-8" strokeWidth={1.75} />
      </span>
      <p className="mt-5 font-heading text-xl font-extrabold tracking-tight">Your cart is empty</p>
      <p className="mt-1.5 max-w-[34ch] text-[15px] text-muted-foreground">
        Products you add from any shop will wait for you here.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href={marketplacePageHref} onClick={onLeave} className={cartSolidButton}>Browse products</Link>
        <Link href={marketplaceDealsHref} onClick={onLeave} className={cartOutlineButton}>See today&apos;s deals</Link>
      </div>
    </div>
  );
}
