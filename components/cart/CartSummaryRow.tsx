// One line of the order summary (11.11): what it is on the left, the
// amount on the right, both 14px, e.g. "Subtotal ....... GH₵636.00".
//
// A pair in a description list (<dt> and <dd>), so screen readers read
// the label with its amount. CartSummary (11.13) puts these in its <dl>.
//
// Server Component: no state.

type CartSummaryRowProps = {
  /** What the amount is, e.g. "Subtotal (3 items)". */
  label: string;
  /** The amount or short note, already written out, e.g. "GH₵636.00" or
      "Not included". */
  value: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The label and the amount at either end of one line, lined up on their
// text, 16px apart at the least.
const rowStyles = "flex items-baseline justify-between gap-4 text-sm";

const labelStyles = "text-muted-foreground";

// The amount: medium weight, numbers of equal width, right aligned.
const valueStyles = "text-right font-medium text-foreground tabular-nums";

export function CartSummaryRow({ label, value, className }: CartSummaryRowProps) {
  let rowClasses = rowStyles;
  if (className !== undefined) {
    rowClasses = `${rowStyles} ${className}`;
  }

  return (
    <div className={rowClasses}>
      <dt className={labelStyles}>{label}</dt>
      <dd className={valueStyles}>{value}</dd>
    </div>
  );
}
