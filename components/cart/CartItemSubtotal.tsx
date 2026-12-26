import { formatCedis } from "@/lib/format-price";

// What one cart item costs altogether (11.8): the price of one times the
// quantity, 16px semibold, e.g. "GH₵496.00". Screen readers hear "Item total,
// GH₵496.00", because the number alone doesn't say what it is.
//
// Server Component: no state.

type CartItemSubtotalProps = {
  /** The amount in cedis. */
  amount: number;
  /** For layout only (outer spacing, alignment). */
  className?: string;
};

// 16px semibold, numbers of equal width so amounts line up.
const amountStyles = "text-base font-semibold text-foreground tabular-nums";

export function CartItemSubtotal({ amount, className }: CartItemSubtotalProps) {
  let amountClasses = amountStyles;
  if (className !== undefined) {
    amountClasses = `${amountStyles} ${className}`;
  }

  return (
    <p className={amountClasses}>
      <span className="sr-only">Item total, </span>
      {formatCedis(amount)}
    </p>
  );
}
