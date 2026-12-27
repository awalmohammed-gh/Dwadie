import type { StockNote } from "@/lib/product-stock";

// How many are left of what the shopper chose, on a product's page (18.3):
// "In stock" or "Only 4 left in this size".
//
// The box is always on the page, so screen readers read the words again when
// another size is chosen.

type ProductStockNoteProps = {
  /** Leave out when there is nothing to say. */
  stock?: StockNote;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

const noteStyles = "flex items-center gap-2 text-sm leading-5 font-semibold";
const dotStyles = "size-2 shrink-0 rounded-full";

const lowColours = { text: "text-warning-strong", dot: "bg-warning" };
const inStockColours = { text: "text-success-strong", dot: "bg-success" };

export function ProductStockNote({ stock, className = "" }: ProductStockNoteProps) {
  const colours = stock?.isLow ? lowColours : inStockColours;

  return (
    <div aria-live="polite">
      {stock !== undefined && (
        <p className={`${noteStyles} ${colours.text} ${className}`}>
          <span aria-hidden="true" className={`${dotStyles} ${colours.dot}`} />
          {stock.text}
        </p>
      )}
    </div>
  );
}
