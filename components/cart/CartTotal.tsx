import { formatCedis } from "@/lib/format-price";

// The order's total (11.12): a light line above, "Total" on the left and
// the amount on the right in 24px semibold, the largest number on the page.
//
// Like CartSummaryRow (11.11) it is a <dt> and <dd> pair for the summary's
// description list.
//
// Server Component: no state.

type CartTotalProps = {
  /** The total in cedis. */
  amount: number;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// A light line above, 16px of space under it.
const rowStyles =
  "flex items-baseline justify-between gap-4 border-t border-border pt-4";

// "Total": 16px semibold.
const labelStyles = "text-base font-semibold text-foreground";

// The amount: 24px semibold, numbers of equal width.
const amountStyles = "text-2xl font-semibold text-foreground tabular-nums";

export function CartTotal({ amount, className }: CartTotalProps) {
  let rowClasses = rowStyles;
  if (className !== undefined) {
    rowClasses = `${rowStyles} ${className}`;
  }

  return (
    <div className={rowClasses}>
      <dt className={labelStyles}>Total</dt>
      <dd className={amountStyles}>{formatCedis(amount)}</dd>
    </div>
  );
}
