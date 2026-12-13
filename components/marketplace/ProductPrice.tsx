import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import { formatCedis } from "@/lib/format-price";

// A product's price line (4.12): the current price, and the old price crossed
// out beside it when there is a real discount, e.g. "GH₵248 GH₵310".
//
// Server Component (PP4): no state. Prices use the approved formatCedis, so
// they read the same as on the homepage (PP3).
//
// The old price shows by exactly the same rule as the DiscountBadge (PP2): it
// calls the badge's own discountPercentage, so the badge and the crossed-out
// price can never disagree.

type ProductPriceProps = {
  /** The price now, in cedis. */
  currentPrice: number;
  /** The price before the discount, in cedis. Shown crossed out only when
      the saving is real (1% or more). */
  originalPrice?: number;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The line (PP1): current price first, the old price 8px after it, sharing a
// baseline. flex-wrap lets the old price drop to the next line on a very
// narrow card instead of squeezing.
const lineStyles = "flex flex-wrap items-baseline gap-x-2";

// Current price (PP1): semibold near black (16.36:1 on white), 16px on
// phones and 18px from 768px.
const currentPriceStyles =
  "text-base leading-6 font-semibold text-foreground md:text-lg md:leading-7";

// Old price (PP1): 14px regular, muted green grey (5.57:1 on white), crossed out.
const originalPriceStyles = "text-sm leading-5 text-muted-foreground line-through";

// ── Component ────────────────────────────────────────────────

export function ProductPrice({
  currentPrice,
  originalPrice,
  className,
}: ProductPriceProps) {
  // Not a real number, or negative: show nothing rather than "GH₵NaN" (PP4).
  // Zero is allowed and shows "GH₵0".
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
      <span className={currentPriceStyles}>{formatCedis(currentPrice)}</span>

      {showOriginalPrice && (
        <span className={originalPriceStyles}>
          {/* A line through text isn't read out, so screen readers hear
              "GH₵248, was GH₵310" instead of two prices (PP5). */}
          <span className="sr-only">, was </span>
          {formatCedis(originalPrice)}
        </span>
      )}
    </p>
  );
}
