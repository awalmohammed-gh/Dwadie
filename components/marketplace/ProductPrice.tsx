import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import { formatCedis } from "@/lib/format-price";

// A product's price line (4.12): the current price, and the old price crossed
// out beside it when there is a real discount, e.g. "GH₵248.00 GH₵310.00".
//
// Server Component (PP4): no state. Prices use the approved formatCedis, so
// they read the same as on the homepage (PP3).
//
// The old price shows by exactly the same rule as the DiscountBadge (PP2): it
// calls the badge's own discountPercentage, so the badge and the crossed-out
// price can never disagree.
//
// priceColour (16.49): a store website shows the current price in the
// store's accent colour, which lib/store-colours.ts has checked for text
// (4.5 to 1 or more on white and cream). Everywhere else keeps near black.

type ProductPriceProps = {
  /** The price now, in cedis. */
  currentPrice: number;
  /** The price before the discount, in cedis. Shown crossed out only when
      the saving is real (1% or more). */
  originalPrice?: number;
  /** The current price's colour: near black (the default), or the
      store's accent colour on a store website (16.49). */
  priceColour?: PriceColour;
  /** For layout only (outer spacing). */
  className?: string;
};

type PriceColour = "foreground" | "store-accent";

// ── Styles ───────────────────────────────────────────────────

// The line (PP1): current price first, the old price 8px after it, sharing a
// baseline. flex-wrap lets the old price drop to the next line on a very
// narrow card instead of squeezing.
const lineStyles = "flex flex-wrap items-baseline gap-x-2";

// Current price (PP1): semibold, 16px on phones and 18px from 768px.
const currentPriceStyles = "text-base leading-6 font-semibold md:text-lg md:leading-7";

// Its colour: near black (16.36:1 on white), or the store's accent.
const priceColours: Record<PriceColour, string> = {
  foreground: "text-foreground",
  "store-accent": "text-store-accent",
};

// Old price (PP1): 14px regular, muted green grey (5.57:1 on white), crossed out.
const originalPriceStyles = "text-sm leading-5 text-muted-foreground line-through";

// ── Component ────────────────────────────────────────────────

export function ProductPrice({
  currentPrice,
  originalPrice,
  priceColour = "foreground",
  className,
}: ProductPriceProps) {
  // Not a real number, or negative: show nothing rather than "GH₵NaN" (PP4).
  // Zero is allowed and shows "GH₵0.00".
  if (!Number.isFinite(currentPrice) || currentPrice < 0) {
    return null;
  }

  // The same rule as the badge: a saving of 1% or more (PP2).
  const showOriginalPrice =
    originalPrice !== undefined &&
    discountPercentage(originalPrice, currentPrice) >= 1;

  const lineClasses = [lineStyles, className].filter(Boolean).join(" ");

  return (
    <p className={lineClasses}>
      <span className={`${currentPriceStyles} ${priceColours[priceColour]}`}>
        {formatCedis(currentPrice)}
      </span>

      {showOriginalPrice && (
        <span className={originalPriceStyles}>
          {/* A line through text isn't read out, so screen readers hear
              "GH₵248.00, was GH₵310.00" instead of two prices (PP5). */}
          <span className="sr-only">, was </span>
          {formatCedis(originalPrice)}
        </span>
      )}
    </p>
  );
}
