import Image from "next/image";
import Link from "next/link";
import { StoreWishlistButton } from "@/components/store-website/StoreWishlistButton";
import type { HomeProduct, QuickAdd } from "@/lib/types";
import { CardCartButton, outlinedCardButton } from "./CardCartButton";
import { WhatsAppIcon } from "./WhatsAppIcon";

// A product on the marketplace homepage (17.63): photo, name, store and town,
// price and one outlined button, with no box round them. The photo and name
// open the product's marketplace page, the store name opens the store's
// website, and the heart saves the product to that store's wishlist.
//
// The button follows one rule in every row:
//   nothing to choose      "Add to cart"
//   a size or colour       "Order on WhatsApp": a message, ready to send,
//                          that asks the store about them
//   out of stock           no button, the words "Out of stock"

type HomeProductCardProps = {
  product: HomeProduct;
  onAddToCart: (quickAdd: QuickAdd) => void;
};

// ── Styles ───────────────────────────────────────────────────

const photoLinkStyles = "group relative block aspect-square overflow-hidden rounded-md bg-[#f7f7f5]";

const nameLinkStyles =
  "line-clamp-2 rounded-xs text-sm leading-snug font-medium text-foreground hover:underline hover:underline-offset-2";
// relative keeps the hidden words inside the card, so they can't widen a page
// whose cards scroll sideways.
const storeStyles = "relative mt-1 truncate text-xs text-muted-foreground";

export function HomeProductCard({ product, onAddToCart }: HomeProductCardProps) {
  const hasChoice = product.inStock && product.quickAdd === undefined;

  return (
    <article className="relative flex h-full min-w-0 flex-col">
      <div className="relative">
        {/* Hidden from screen readers and the keyboard: the name below is
            the same link, so it would be heard twice. */}
        <Link href={product.productHref} tabIndex={-1} aria-hidden="true" className={photoLinkStyles}>
          <Image
            src={product.imageSrc}
            alt=""
            fill
            sizes="(min-width: 1024px) 200px, (min-width: 640px) 32vw, 48vw"
            className="object-cover transition-opacity duration-150 group-hover:opacity-90"
          />
        </Link>
        <StoreWishlistButton
          storeSlug={product.vendorSlug}
          productSlug={product.productSlug}
          productName={product.name}
          size="small"
          className="absolute! top-2 right-2"
        />
      </div>

      <h3 className="mt-3">
        <Link href={product.productHref} className={nameLinkStyles}>{product.name}</Link>
      </h3>
      <p className={storeStyles}>
        <span className="sr-only">Sold by </span>
        <Link href={product.vendorHref} className="rounded-xs hover:text-forest hover:underline">{product.vendorName}</Link>
        , {product.location}
      </p>

      {/* mt-auto keeps the price and button at the bottom when names differ in
          length. The old price and the saving are above the price
          (col-reverse), so prices line up across a row; screen readers hear
          the price to pay first. */}
      <p className="mt-auto flex flex-col-reverse pt-2.5 leading-tight whitespace-nowrap">
        <span className="text-base font-bold text-foreground">{product.price}</span>
        {product.discountPercent !== undefined && (
          <span className="mb-0.5 text-xs">
            <span className="sr-only">Was </span>
            <del className="text-muted-foreground">{product.originalPrice}</del>{" "}
            <span className="ml-0.5 font-semibold text-sale">-{product.discountPercent}%</span>
          </span>
        )}
      </p>

      <div className="mt-3">
        {product.quickAdd !== undefined && (
          <CardCartButton productName={product.name} quickAdd={product.quickAdd} onAdd={onAddToCart} />
        )}
        {hasChoice && product.whatsAppHref !== undefined && (
          <a
            href={product.whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${product.name} on WhatsApp`}
            className={outlinedCardButton}
          >
            <WhatsAppIcon className="size-4 shrink-0 text-order max-sm:hidden lg:max-xl:hidden" /> Order on WhatsApp
          </a>
        )}
        {!product.inStock && <p className="flex min-h-10 items-center text-sm text-muted-foreground">Out of stock</p>}
      </div>
    </article>
  );
}
