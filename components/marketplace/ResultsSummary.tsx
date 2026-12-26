// How many products are showing (4.24): "8 products", "8 of 10 products" or
// "3 products for "kente"". 14px muted text above the product grid.
//
// Server-compatible (RS4): no state. The page passes the real count of the
// filtered list, so the number is never made up (RS1).

type ResultsSummaryProps = {
  /** How many products are showing after every filter. */
  count: number;
  /** How many there are before filtering. When larger than `count`, the text
      reads "8 of 10 products". */
  total?: number;
  /** The search text, when there is one: adds 'for "kente"'. */
  query?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// 14px muted (RS2), 5.57:1 on white and 5.22:1 on the page background.
const summaryStyles = "text-sm wrap-anywhere text-muted-foreground";

// The count stands out a little: near black, medium weight.
const numberStyles = "font-medium text-foreground";

// Commas in large numbers: 1250 → "1,250".
const numberFormat = new Intl.NumberFormat("en-GB");

// "product" or "products".
function productWord(count: number): string {
  if (count === 1) {
    return "product";
  }
  return "products";
}

export function ResultsSummary({ count, total, query, className }: ResultsSummaryProps) {
  // Only show "of 10" when filtering really hid something.
  const showTotal = total !== undefined && total > count;
  const search = query?.trim() ?? "";

  // The word follows the last number said: "1 of 10 products", "1 product".
  let wordCount = count;
  if (showTotal) {
    wordCount = total;
  }

  const summaryClasses = [summaryStyles, className].filter(Boolean).join(" ");

  // role="status" (RS3): screen readers announce the new count, politely,
  // whenever a filter, search or category changes it.
  return (
    <p role="status" className={summaryClasses}>
      <span className={numberStyles}>{numberFormat.format(count)}</span>
      {showTotal && ` of ${numberFormat.format(total)}`} {productWord(wordCount)}
      {search !== "" && ` for "${search}"`}
    </p>
  );
}
