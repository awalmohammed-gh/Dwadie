import Image from "next/image";
import Link from "next/link";
import { StoreWishlistButton } from "@/components/store-website/StoreWishlistButton";
import type { HomeProduct } from "@/lib/types";
import { WhatsAppIcon } from "./WhatsAppIcon";

// A product on the marketplace homepage: photo, name, store, price and a
// green WhatsApp button. The photo and name open the product's marketplace
// page, the store name opens the store's website, and the heart saves the
// product to that store's wishlist.
//
// The WhatsApp button opens a message to the store, ready to send. When the
// product has sizes or colours, the message asks about them. An out of stock
// product has no button. The cart is filled on the product page and in the
// catalog (MarketplaceProductCard).

// ── Styles ───────────────────────────────────────────────────

const cardStyles =
  "flex h-full min-w-0 flex-col rounded-xl border border-border bg-surface shadow-xs hover:shadow-md";

const photoLinkStyles = "relative block aspect-[1.15] overflow-hidden rounded-t-xl bg-sand";

// The photo zooms in a little on hover, unless the device asks for less motion.
const photoStyles =
  "object-cover transition-transform duration-200 hover:scale-105 motion-reduce:transform-none";

const discountStyles =
  "absolute top-2 left-2 rounded-full bg-accent px-2 py-0.5 text-xs font-extrabold text-forest";

const nameLinkStyles =
  "line-clamp-2 rounded-xs text-sm leading-snug font-bold text-foreground hover:underline hover:underline-offset-2";

const storeLinkStyles =
  "mt-1 block truncate rounded-xs text-xs text-muted-foreground hover:text-primary hover:underline";

// The prices, one above the other in every card: two don't fit on one line in
// a narrow card. The price to pay comes first for screen readers, and shows
// last (col-reverse), so it lines up across a row where only some cards have
// an old price. A price never wraps or gets cut, so it is smaller where the
// cards are narrowest: below 360px, and six in a row from 1024px to 1279px.
const pricesStyles = "flex flex-col-reverse whitespace-nowrap leading-tight";
const priceStyles =
  "text-xs font-extrabold text-foreground min-[360px]:text-[15px] lg:max-xl:text-[13px]";

// The WhatsApp button: a 34px green square, with an invisible 44px tap area
// round it (before:). -mt-4 lets it stand beside the store's name as well as
// the price, so it doesn't make the card taller.
const whatsAppStyles =
  "relative -mt-4 grid size-8.5 shrink-0 place-items-center rounded-lg " +
  "bg-[#1c7925] text-surface hover:bg-[#155f1c] before:absolute before:-inset-1.25";

export function HomeProductCard({ product }: { product: HomeProduct }) {
  return (
    <article className={cardStyles}>
      <div className="relative">
        {/* Hidden from screen readers and the keyboard: the name below is
            the same link, so it would be heard twice. */}
        <Link href={product.productHref} tabIndex={-1} aria-hidden="true" className={photoLinkStyles}>
          <Image
            src={product.imageSrc}
            alt=""
            fill
            sizes="(min-width: 1280px) 200px, (min-width: 1024px) 16vw, (min-width: 640px) 32vw, 48vw"
            className={photoStyles}
          />
        </Link>
        {product.discountPercent !== undefined && (
          <span className={discountStyles}>
            <span className="sr-only">Discount </span>-{product.discountPercent}%
          </span>
        )}
        <div className="absolute top-1.5 right-1.5">
          {/* The ! overrides the heart button's own larger size. */}
          <StoreWishlistButton
            storeSlug={product.vendorSlug}
            productSlug={product.productSlug}
            productName={product.name}
            className="size-8! [&>svg]:size-4"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-2 pt-3 pb-3 min-[360px]:px-2.5">
        <h3>
          <Link href={product.productHref} className={nameLinkStyles}>{product.name}</Link>
        </h3>
        <Link href={product.vendorHref} className={storeLinkStyles}>{product.vendorName}</Link>

        {/* mt-auto keeps the price at the bottom when names differ in length. */}
        <div className="mt-auto flex items-end justify-between gap-1 pt-4">
          <p className={pricesStyles}>
            <span className={priceStyles}>{product.price}</span>
            {product.originalPrice && (
              <del className="text-xs text-muted-foreground">{product.originalPrice}</del>
            )}
          </p>
          {!product.inStock && <p className="text-xs text-muted-foreground">Out of stock</p>}
          {product.whatsAppHref && (
            <a
              href={product.whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Order ${product.name} on WhatsApp`}
              className={whatsAppStyles}
            >
              <WhatsAppIcon className="size-5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
