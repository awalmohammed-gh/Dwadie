"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart/useCart";
import { AddToCartButton } from "@/components/marketplace/AddToCartButton";
import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import { formatCedis } from "@/lib/format-price";
import type { StoreProductCard } from "@/lib/types";

// The shop's best offer, beside the hero of a Tech homepage (17.33): the
// product in stock with the largest discount (storeDeals). Its saving is worked out from
// the vendor's own two prices, so nothing here is claimed for them.
//
// A shop with no discounts has no offer, and its hero takes the whole width.
//
// Client Component: it adds to the store's cart.

type TechOfferProps = {
  card: StoreProductCard;
  storeSlug: string;
};

// ── Styles ───────────────────────────────────────────────────

// On phones and tablets the photo is on the left; from 1024px it is on top
// and takes the height that is left over.
const tileStyles =
  "group relative grid grid-cols-[2fr_3fr] overflow-hidden rounded-xl bg-surface " +
  "sm:grid-cols-[1fr_2fr] lg:flex lg:flex-col";
const photoFrameStyles =
  "relative min-h-44 bg-store-band lg:min-h-52 lg:flex-1";
const photoStyles =
  "object-cover transition-transform duration-300 group-hover:scale-[1.03] " +
  "motion-reduce:transition-none motion-reduce:group-hover:scale-100";

const wordsStyles = "flex flex-col justify-center p-4 lg:p-5";
const labelStyles = "text-[13px] leading-5 font-semibold text-store-action";
const nameStyles =
  "mt-0.5 line-clamp-2 font-heading text-[17px] leading-6 font-bold tracking-[-0.01em] text-foreground";
// The name's link covers the whole tile; the button stands above it.
const nameLinkStyles = "after:absolute after:inset-0";

const priceRowStyles = "mt-1.5 flex flex-wrap items-baseline gap-x-2";
const priceStyles = "font-heading text-xl font-bold tabular-nums text-foreground";
const oldPriceStyles = "text-sm text-muted-foreground line-through";
const savingStyles = "text-[13px] leading-5 font-medium text-success-strong";

const chooseStyles =
  "relative z-10 mt-3 inline-flex h-10 w-full max-w-72 items-center justify-center rounded-control " +
  "bg-store-action px-3 text-sm font-semibold text-surface transition-colors duration-150 " +
  "hover:bg-store-action-hover";

export function TechOffer({ card, storeSlug }: TechOfferProps) {
  const cart = useCart(storeSlug);
  const oldPrice = card.originalPrice ?? card.price;
  const percentage = discountPercentage(oldPrice, card.price);

  return (
    <section aria-label="Best offer" className={tileStyles}>
      <div className={photoFrameStyles}>
        {card.imageSrc !== undefined && (
          <Image
            src={card.imageSrc}
            alt=""
            fill
            sizes="(min-width: 1024px) 300px, 40vw"
            className={photoStyles}
          />
        )}
      </div>

      <div className={wordsStyles}>
        <p className={labelStyles}>Best offer: {percentage}% off</p>
        <h2 className={nameStyles}>
          <Link href={card.href} className={nameLinkStyles}>
            {card.name}
          </Link>
        </h2>
        <p className={priceRowStyles}>
          <span className={priceStyles}>{formatCedis(card.price)}</span>
          <span className={oldPriceStyles}>
            <span className="sr-only">, was </span>
            {formatCedis(oldPrice)}
          </span>
        </p>
        <p className={savingStyles}>You save {formatCedis(oldPrice - card.price)}</p>

        {card.hasOptions ? (
          <Link
            href={card.href}
            aria-label={`Choose options, ${card.name}`}
            className={chooseStyles}
          >
            Choose options
          </Link>
        ) : (
          <AddToCartButton
            productName={card.name}
            onAdd={() => cart.addItem(card.cartItem)}
            className="z-10 mt-3 max-w-72"
          />
        )}
      </div>
    </section>
  );
}
