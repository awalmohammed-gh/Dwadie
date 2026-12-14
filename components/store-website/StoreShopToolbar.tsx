import { SortingControl } from "@/components/marketplace/SortingControl";
import type { ProductSort } from "@/lib/types";

// The row above a store's product grid (16.21): how many products show on
// the left, and the order on the right, using the approved sorting control
// (4.21): Recommended, Price low to high, Price high to low.
//
// No state of its own: the listing that places it keeps the order.

type StoreShopToolbarProps = {
  /** How many products show. */
  count: number;
  sort: ProductSort;
  onSortChange: (sort: ProductSort) => void;
  /** For layout only (outer spacing). */
  className?: string;
};

// Count left, order right; the order drops under the count on narrow
// phones. A line under the row sets it apart from the grid.
const rowStyles =
  "flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4";

// "6 products": 14px grey.
const countStyles = "text-sm text-muted-foreground";

/** "1 product" or "6 products". */
function countText(count: number): string {
  if (count === 1) {
    return "1 product";
  }
  return `${count} products`;
}

export function StoreShopToolbar({ count, sort, onSortChange, className }: StoreShopToolbarProps) {
  let rowClasses = rowStyles;
  if (className !== undefined) {
    rowClasses = `${rowStyles} ${className}`;
  }

  return (
    <div className={rowClasses}>
      <p className={countStyles}>{countText(count)}</p>
      <SortingControl value={sort} onSortChange={onSortChange} />
    </div>
  );
}
