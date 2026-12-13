// A small line on a product card saying whether it can be bought (4.13):
// "In stock", "Only 3 left" or "Out of stock".
//
// Server Component (PA5): no state.
//
// No fabricated scarcity (PA3): it never takes a state. It works the state out
// from the real stock count, and "Only 3 left" shows the real count. With no
// count (the seller doesn't track stock) it shows nothing rather than guess.

type ProductAvailabilityProps = {
  /** How many are in stock. Leave out when the seller doesn't track stock:
      nothing is shown. */
  stockCount?: number;
  /** For layout only (outer spacing). */
  className?: string;
};

type AvailabilityState = "inStock" | "lowStock" | "outOfStock";

// Low stock means 5 or fewer (PA2).
const lowStockLimit = 5;

// ── Styles ───────────────────────────────────────────────────

// The line (PA1): 12px medium, on one line, a 6px dot then the words 6px after it.
const lineStyles =
  "flex items-center gap-1.5 text-xs leading-4 font-medium whitespace-nowrap";

// The dot (PA1): 6px circle. Decoration only: the words carry the meaning.
const dotShapeStyles = "size-1.5 shrink-0 rounded-full";

// One colour pair per state (PA1): the darker text shades the approved Badge
// uses (all at least 6.47:1 on white), and the brighter base colour for the dot.
const stateStyles: Record<AvailabilityState, { text: string; dot: string }> = {
  inStock: { text: "text-success-strong", dot: "bg-success" },
  lowStock: { text: "text-warning-strong", dot: "bg-warning" },
  outOfStock: { text: "text-error-hover", dot: "bg-error" },
};

// ── State (PA2, PA3) ─────────────────────────────────────────

// The state for a stock count, or null when nothing should show.
// 6 or more → in stock, 1 to 5 → low stock, 0 or below (oversold) → out of stock.
function getAvailabilityState(
  stockCount: number | undefined,
): AvailabilityState | null {
  // Not tracked, or not a whole number (2.5, a broken value): show nothing.
  if (stockCount === undefined || !Number.isInteger(stockCount)) {
    return null;
  }

  if (stockCount <= 0) {
    return "outOfStock";
  }

  if (stockCount <= lowStockLimit) {
    return "lowStock";
  }

  return "inStock";
}

/** Whether a stock count means out of stock: the same rule the label uses,
    so the product card (4.15) can disable its button exactly when the label
    says "Out of stock" (PC3). */
export function isOutOfStock(stockCount: number | undefined): boolean {
  return getAvailabilityState(stockCount) === "outOfStock";
}

// The words for a state. Low stock shows the real count.
function getAvailabilityWords(
  state: AvailabilityState,
  stockCount: number,
): string {
  if (state === "outOfStock") {
    return "Out of stock";
  }

  if (state === "lowStock") {
    return `Only ${stockCount} left`;
  }

  return "In stock";
}

// ── Component ────────────────────────────────────────────────

export function ProductAvailability({
  stockCount,
  className,
}: ProductAvailabilityProps) {
  const state = getAvailabilityState(stockCount);

  if (state === null || stockCount === undefined) {
    return null;
  }

  const colours = stateStyles[state];
  const lineClasses = [lineStyles, colours.text, className]
    .filter(Boolean)
    .join(" ");

  // Screen readers hear only the words; the dot is hidden (PA4).
  return (
    <p className={lineClasses}>
      <span className={`${dotShapeStyles} ${colours.dot}`} aria-hidden="true" />
      {getAvailabilityWords(state, stockCount)}
    </p>
  );
}
