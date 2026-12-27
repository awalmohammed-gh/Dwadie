import { largestQuantity } from "@/lib/cart";
import type { VendorProduct, VendorProductVariant } from "@/lib/types";

// What shoppers are told about a product's stock on its page (18.3). The
// vendor counts it in the product form (18.2), for each option or for the
// whole product. The product form marks an option sold out at 0, so the
// options here can all be bought.

/** With this many left or fewer, stock is low: shoppers see the number, and
    the vendor is told. */
export const lowStockLimit = 5;

type StockedProduct = Pick<VendorProduct, "optionGroups" | "stock">;

/** How many are left of the chosen option, or of a product without options.
    Undefined when the vendor doesn't count them. */
export function stockLeft(
  product: StockedProduct,
  variant: VendorProductVariant | undefined,
): number | undefined {
  return product.optionGroups.length > 0 ? variant?.stock : product.stock;
}

/** The most a shopper can choose: what is left, and never more than the
    cart takes. */
export function mostToChoose(left: number | undefined): number {
  if (left === undefined) {
    return largestQuantity;
  }
  return Math.min(Math.max(left, 1), largestQuantity);
}

export type StockNote = { text: string; isLow: boolean };

/** "In stock", or "Only 4 left in this size". Undefined when the vendor
    doesn't count, so the page never guesses.

    The number shows when only a few are left. It also shows when the shopper
    has chosen all of them, to explain why the quantity stops there. */
export function stockNote(
  product: StockedProduct,
  left: number | undefined,
  quantity: number,
): StockNote | undefined {
  if (left === undefined || left < 1) {
    return undefined;
  }
  if (left > lowStockLimit && quantity < left) {
    return { text: "In stock", isLow: false };
  }
  return { text: `Only ${left} left${optionWords(product)}`, isLow: true };
}

/** " in this size", after the number. Nothing for a product without options. */
function optionWords({ optionGroups }: StockedProduct): string {
  if (optionGroups.length === 0) {
    return "";
  }
  const [onlyGroup] = optionGroups;
  if (optionGroups.length === 1 && onlyGroup !== undefined && /size$/i.test(onlyGroup.name.trim())) {
    return " in this size";
  }
  return " of this option";
}
