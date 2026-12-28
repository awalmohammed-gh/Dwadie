"use client";

// The parts shared by the marketplace's cart window (MarketplaceCartWindow)
// and its full cart page, /cart (17.27), so the two always look and work the
// same: the list of items, the buttons and the empty cart.
//
// Client Components: their buttons change the saved cart.

import Image from "next/image";
import Link from "next/link";
import { ImageOff } from "lucide-react";
import { CartQuantityControl } from "@/components/cart/CartQuantityControl";
import { CartRemoveButton } from "@/components/cart/CartRemoveButton";
import { itemTotal } from "@/lib/cart";
import { shortOptionText } from "@/lib/checkout";
import { formatCedis } from "@/lib/format-price";
import { marketplaceDealsHref, marketplacePageHref } from "@/lib/marketplace";
import type { CartItem, CartLine, CartShop } from "@/lib/types";

// ── Buttons ──────────────────────────────────────────────────

// Every cart button: 48px tall, with 15px words that may wrap.
const buttonShape =
  "inline-flex min-h-12 items-center justify-center rounded-md px-5 py-2.5 " +
  "text-center text-[15px] leading-tight font-semibold transition-colors";

export const cartSolidButton = `${buttonShape} bg-forest text-surface hover:bg-primary-hover`;
export const cartOutlineButton =
  `${buttonShape} border border-forest/45 bg-surface text-forest hover:border-forest hover:bg-primary-soft`;

/** "1 item", "4 items". */
export function itemCountText(count: number): string {
  return count === 1 ? "1 item" : `${count} items`;
}

// ── The items ────────────────────────────────────────────────

type CartItemListProps = {
  lines: CartLine[];
  /** Larger photos, for the full cart page. */
  large?: boolean;
  /** Called after an item is removed, with its name. */
  onRemoved: (name: string) => void;
  /** Called on the way to a product, e.g. to close the cart window. */
  onLeave?: () => void;
};

/** Everything in the cart as one list, whichever shops it is from (17.28).
    Each item names its vendor, and a line above the list says so when there
    is more than one. */
export function CartItemList({ lines, ...rowProps }: CartItemListProps) {
  const vendorCount = new Set(lines.map(({ shop }) => shop.slug)).size;

  return (
    <>
      {vendorCount > 1 && (
        <p className="pt-4 text-sm text-muted-foreground">Your items are from {vendorCount} different vendors.</p>
      )}
      <ul role="list" className="divide-y divide-border">
        {lines.map(({ shop, item }) => (
          // Two shops can sell a product with the same address name.
          <CartItemRow key={`${shop.slug}/${item.id}`} shop={shop} item={item} {...rowProps} />
        ))}
      </ul>
    </>
  );
}

// ── One item ─────────────────────────────────────────────────

type CartItemRowProps = {
  shop: CartShop;
  item: CartItem;
  large?: boolean;
  onRemoved: (name: string) => void;
  onLeave?: () => void;
};

// The photo on the left. On its right the name with the cost at the end of the
// line, then the quantity and the bin.
const photoStyles =
  "relative grid shrink-0 place-items-center overflow-hidden rounded-md bg-[#f7f7f5]";

function CartItemRow({ shop, item, large = false, onRemoved, onLeave }: CartItemRowProps) {
  const optionText = shortOptionText(undefined, item.variantName);
  const photoSize = large ? "size-22 max-[359px]:size-16 sm:size-28" : "size-22 max-[359px]:size-16";

  return (
    <li className="flex gap-4 py-5 max-[359px]:gap-3 sm:gap-5">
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

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
        <div className="flex items-start justify-between gap-3 sm:gap-4">
          <div className="min-w-0">
            <Link
              href={`/marketplace/${shop.slug}/${item.productSlug}`}
              onClick={onLeave}
              className="rounded-xs text-[15px] leading-snug font-medium wrap-anywhere hover:underline hover:underline-offset-2"
            >
              {item.productName}
            </Link>
            <p className="mt-0.5 text-[13px] leading-5 text-muted-foreground">
              Sold by{" "}
              <Link href={shop.href} onClick={onLeave} className="rounded-xs hover:text-forest hover:underline">
                {shop.name}
              </Link>
            </p>
            {optionText !== "" && <p className="text-[13px] leading-5 text-muted-foreground">{optionText}</p>}
          </div>
          <p className="shrink-0 text-right text-[15px] leading-snug font-semibold whitespace-nowrap">
            {formatCedis(itemTotal(item))}
            {item.quantity > 1 && (
              <span className="mt-0.5 block text-xs leading-5 font-normal text-muted-foreground">
                {formatCedis(item.unitPrice)} each
              </span>
            )}
          </p>
        </div>

        <div className="flex items-center gap-1">
          <CartQuantityControl storeSlug={shop.slug} item={item} />
          <CartRemoveButton storeSlug={shop.slug} item={item} onRemoved={onRemoved} />
        </div>
      </div>
    </li>
  );
}

// ── The empty cart ───────────────────────────────────────────

export function EmptyMarketplaceCart({ onLeave }: { onLeave?: () => void }) {
  return (
    <div className="py-8 sm:py-10">
      <p className="font-heading text-lg font-semibold">Your cart is empty</p>
      <p className="mt-1.5 text-[15px] text-muted-foreground">Products you add from any shop show here.</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link href={marketplacePageHref} onClick={onLeave} className={cartSolidButton}>Browse products</Link>
        <Link href={marketplaceDealsHref} onClick={onLeave} className={cartOutlineButton}>See today&apos;s deals</Link>
      </div>
    </div>
  );
}
