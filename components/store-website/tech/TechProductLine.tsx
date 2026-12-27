import Image from "next/image";
import Link from "next/link";
import { ProductPrice } from "@/components/marketplace/ProductPrice";
import type { StoreProductCard } from "@/lib/types";

// A small product on a Tech homepage (17.33): the photo on the left, the name
// and price on the right, all one link. For the departments, the deals and
// the low prices, where the full card (TechProductCard) would be too much.
//
// Server Component: no client state.

type TechProductLineProps = {
  card: StoreProductCard;
  /** "large" has a photo of 112px instead of 64px. */
  size?: "small" | "large";
  /** Words above the name, e.g. "30% off". */
  label?: string;
  /** Show the product's first two specifications. */
  showSpecs?: boolean;
};

// ── Styles ───────────────────────────────────────────────────

const lineStyles = "group flex min-w-0 rounded-control";
const smallGap = "gap-3";
const largeGap = "gap-4";

const photoFrameStyles = "relative size-16 shrink-0 overflow-hidden rounded-lg bg-store-band";
const largePhotoFrameStyles = "relative size-28 shrink-0 overflow-hidden rounded-lg bg-store-band";

const labelStyles = "text-[13px] leading-5 font-semibold text-store-action";
const nameStyles =
  "line-clamp-2 text-sm leading-5 font-semibold text-foreground transition-colors " +
  "duration-150 group-hover:text-store-action";
const specificationsStyles = "mt-1.5 text-[13px] leading-[1.125rem] text-muted-foreground";
const outOfStockStyles = "text-[13px] leading-5 font-semibold text-error";

export function TechProductLine({
  card,
  size = "small",
  label,
  showSpecs = false,
}: TechProductLineProps) {
  const isLarge = size === "large";
  const specifications = showSpecs ? (card.specs ?? []).slice(0, 2) : [];

  // Beside a longer text, the photo stands level with the name.
  const alignment = specifications.length > 0 ? "items-start" : "items-center";
  const lineClasses = [lineStyles, alignment, isLarge ? largeGap : smallGap].join(" ");

  return (
    <Link href={card.href} className={lineClasses}>
      <span className={isLarge ? largePhotoFrameStyles : photoFrameStyles}>
        {card.imageSrc !== undefined && (
          <Image
            src={card.imageSrc}
            alt=""
            fill
            sizes={isLarge ? "112px" : "64px"}
            className="object-cover"
          />
        )}
      </span>

      <span className="min-w-0">
        {label !== undefined && <span className={`block ${labelStyles}`}>{label}</span>}
        <span className={nameStyles}>{card.name}</span>
        <ProductPrice
          currentPrice={card.price}
          originalPrice={card.originalPrice}
          className="mt-0.5 [&>span:first-child]:text-[15px]! [&>span:first-child]:font-bold"
        />
        {card.outOfStock && <span className={`block ${outOfStockStyles}`}>Out of stock</span>}
        {specifications.map((specification) => (
          <span key={specification} className={`block ${specificationsStyles}`}>
            {specification}
          </span>
        ))}
      </span>
    </Link>
  );
}
