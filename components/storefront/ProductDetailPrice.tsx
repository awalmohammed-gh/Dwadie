import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import { formatCedis } from "@/lib/format-price";

// The price on a product page (10.19, SV14): 28px extra-bold dark green,
// with the original price crossed out beside it when there is a real
// discount. The same rule as the approved price and badge (PP2): a saving
// of 1% or more, so no discount is ever made up.
//
// Server Component: no state.

type ProductDetailPriceProps = {
  /** The price now, in cedis. */
  currentPrice: number;
  /** The price before the discount, in cedis. */
  originalPrice?: number;
  /** Quieter, in the body font, for the Boutique design (17.32). */
  isEditorial?: boolean;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The two prices in a row, their text lines lined up, 10px apart.
const lineStyles = "flex flex-wrap items-baseline gap-x-2.5";

// 28px extra-bold dark green, equal-width digits.
const currentPriceStyles =
  "font-heading text-[1.75rem] font-extrabold leading-tight tabular-nums text-primary";

// 16px grey with a line through it.
const editorialPriceStyles = "text-xl font-semibold leading-7 tabular-nums text-primary";

const originalPriceStyles = "text-base tabular-nums text-muted-foreground line-through";

export function ProductDetailPrice({
  currentPrice,
  originalPrice,
  isEditorial = false,
  className,
}: ProductDetailPriceProps) {
  const showOriginalPrice =
    originalPrice !== undefined &&
    discountPercentage(originalPrice, currentPrice) >= 1;

  let lineClasses = lineStyles;
  if (className) {
    lineClasses = `${lineStyles} ${className}`;
  }

  let priceClasses = currentPriceStyles;
  if (isEditorial) {
    priceClasses = editorialPriceStyles;
  }

  return (
    <p className={lineClasses}>
      <span className={priceClasses}>{formatCedis(currentPrice)}</span>

      {showOriginalPrice && (
        <span className={originalPriceStyles}>
          {/* A line through text isn't read out, so screen readers hear
              "GH₵140.00, was GH₵160.00" (PP5). */}
          <span className="sr-only">, was </span>
          {formatCedis(originalPrice)}
        </span>
      )}
    </p>
  );
}
