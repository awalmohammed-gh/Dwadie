import { Badge } from "@/components/ui/Badge";

// A small pill at the top left of a product photo saying how much cheaper the
// product is, e.g. "20% off" (4.11). It goes in ProductImage's children slot.
//
// Server Component (DB5): no state. It wraps the approved Badge (2.9) in its
// "brand" colour, lime with dark green text (9.45:1), unchanged (DB1).
//
// No fabricated discounts (DB2): it never takes a percentage. It works the
// percentage out from the two real prices, rounds it down so it never claims
// more than the real saving, and shows nothing when there is no real saving.

type DiscountBadgeProps = {
  /** The price before the discount, in cedis. Leave out when the product has
      no original price: nothing is shown. */
  originalPrice?: number;
  /** The price now, in cedis. */
  currentPrice: number;
  /** Replaces the default top left position if a layout needs another,
      e.g. "absolute top-3 right-3" (DB4). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// 8px in from the top left corner of the photo (DB4). ProductImage is
// relative, so absolute places the badge on the photo.
const positionStyles = "absolute top-2 left-2";

// ── Percentage (DB2, DB3) ────────────────────────────────────

// Whole pesewas (1 cedi = 100 pesewas), so the sums use whole numbers and
// decimals can't nudge the result: 24.5 → 2450.
function toPesewas(cedis: number): number {
  return Math.round(cedis * 100);
}

// A usable price: a real number above zero.
function isValidPrice(price: number | undefined): price is number {
  return price !== undefined && Number.isFinite(price) && price > 0;
}

// The saving as a whole percentage, rounded down, or 0 when there is none.
// GH₵310.00 to GH₵248.00 → 20. GH₵175.00 to GH₵158.00 (9.7%) → 9.
export function discountPercentage(
  originalPrice: number | undefined,
  currentPrice: number,
): number {
  if (!isValidPrice(originalPrice) || !isValidPrice(currentPrice)) {
    return 0;
  }

  const original = toPesewas(originalPrice);
  const saving = original - toPesewas(currentPrice);

  // Same price or a higher one: no discount.
  if (saving <= 0) {
    return 0;
  }

  return Math.floor((saving * 100) / original);
}

// ── Component ────────────────────────────────────────────────

export function DiscountBadge({
  originalPrice,
  currentPrice,
  className,
}: DiscountBadgeProps) {
  const percentage = discountPercentage(originalPrice, currentPrice);

  // Under 1%, no saving, or a missing price: show nothing at all (DB2).
  if (percentage < 1) {
    return null;
  }

  // A given className replaces the default position, so the two never clash.
  const badgeClasses = className ?? positionStyles;

  // "20% off" rather than "-20%" (DB3): clearer, and screen readers read it
  // as written.
  return (
    <Badge variant="brand" className={badgeClasses}>
      {`${percentage}% off`}
    </Badge>
  );
}
