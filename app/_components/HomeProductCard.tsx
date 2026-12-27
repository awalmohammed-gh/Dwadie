import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { StoreWishlistButton } from "@/components/store-website/StoreWishlistButton";
import type { HomeProduct, QuickAdd } from "@/lib/types";
import { CardCartButton } from "./CardCartButton";
import { WhatsAppIcon } from "./WhatsAppIcon";

// A product on the marketplace homepage (17.42): photo, name, store, price
// and a full width button. The photo and name open the product's marketplace
// page, the store name opens the store's website, and the heart saves the
// product to that store's wishlist.
//
// The button is one of two:
//   "Add to cart"         puts it in the cart
//   "Order on WhatsApp"   opens a message to the store, ready to send. Also
//                         used where the cart needs a size or colour first:
//                         the message asks the store about them

type HomeProductCardProps = {
  product: HomeProduct;
  /** Without it, the button is always "Order on WhatsApp". */
  onAddToCart?: (quickAdd: QuickAdd) => void;
  /** Shows the store's town in a small green label. */
  showTown?: boolean;
  /** Shows "New" on the photo. */
  isNew?: boolean;
};

// ── Styles ───────────────────────────────────────────────────

const cardStyles =
  "relative flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-surface hover:shadow-md";

const photoLinkStyles = "relative block aspect-square overflow-hidden bg-[#f7f7f5]";

// The photo zooms in a little on hover, unless the device asks for less motion.
const photoStyles =
  "object-cover transition-transform duration-200 hover:scale-105 motion-reduce:transform-none";

const badgeStyles = "absolute top-2.5 left-2.5 rounded-md px-2 py-1 text-xs leading-none font-bold text-surface";

const nameLinkStyles =
  "line-clamp-2 rounded-xs text-sm leading-snug font-semibold text-foreground hover:underline hover:underline-offset-2";
const storeLinkStyles =
  "mt-1 block truncate rounded-xs text-xs text-muted-foreground hover:text-forest hover:underline";
const townStyles =
  "mt-2 inline-flex max-w-full items-center gap-1 self-start rounded-md bg-primary-soft px-2 py-1 text-xs leading-none font-medium text-forest";

// Green, the same size as CardCartButton.
const whatsAppStyles =
  "relative inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-lg px-1 " +
  "bg-order text-[13px] font-bold whitespace-nowrap text-surface hover:bg-order-hover " +
  "before:absolute before:-inset-0.5 max-sm:text-xs max-[359px]:text-[11px] lg:max-xl:text-[11px]";

export function HomeProductCard({ product, onAddToCart, showTown = false, isNew = false }: HomeProductCardProps) {
  const canAdd = onAddToCart !== undefined && product.quickAdd !== undefined;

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
            sizes="(min-width: 1024px) 200px, (min-width: 640px) 32vw, 48vw"
            className={photoStyles}
          />
        </Link>
        {isNew && <span className={`${badgeStyles} bg-forest`}>New</span>}
        {!isNew && product.discountPercent !== undefined && (
          <span className={`${badgeStyles} bg-sale`}>
            <span className="sr-only">Discount </span>-{product.discountPercent}%
          </span>
        )}
        <div className="absolute top-2 right-2">
          {/* The ! overrides the heart button's own larger size. */}
          <StoreWishlistButton
            storeSlug={product.vendorSlug}
            productSlug={product.productSlug}
            productName={product.name}
            className="size-8! [&>svg]:size-4"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-2.5 sm:p-3">
        <h3>
          <Link href={product.productHref} className={nameLinkStyles}>{product.name}</Link>
        </h3>
        <Link href={product.vendorHref} className={storeLinkStyles}>{product.vendorName}</Link>

        {/* mt-auto keeps the price at the bottom when names differ in length.
            An old price sits above it (col-reverse), so prices line up in a
            row; screen readers hear the price to pay first. */}
        <p className="mt-auto flex flex-col-reverse pt-2.5 leading-tight whitespace-nowrap">
          <span className="text-base font-extrabold text-foreground">{product.price}</span>
          {product.originalPrice && (
            <del className="text-xs text-muted-foreground">{product.originalPrice}</del>
          )}
        </p>
        {showTown && (
          <p className={townStyles}>
            <MapPin aria-hidden="true" className="size-3 shrink-0" />
            <span className="truncate">{product.location}</span>
          </p>
        )}

        <div className="mt-3">
          {canAdd && (
            <CardCartButton productName={product.name} quickAdd={product.quickAdd} onAdd={onAddToCart} />
          )}
          {!canAdd && product.whatsAppHref !== undefined && (
            <a
              href={product.whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Order ${product.name} on WhatsApp`}
              className={whatsAppStyles}
            >
              <WhatsAppIcon className="size-4 shrink-0 max-sm:hidden lg:max-xl:hidden" /> Order on WhatsApp
            </a>
          )}
          {!product.inStock && <p className="flex min-h-10 items-center text-sm text-muted-foreground">Out of stock</p>}
        </div>
      </div>
    </article>
  );
}
