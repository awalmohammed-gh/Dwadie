import { useState } from "react";
import { cartItemId } from "@/lib/cart";
import { mostToChoose, stockLeft, stockNote, type StockNote } from "@/lib/product-stock";
import {
  firstSelection,
  isValueAvailable,
  productPhotos,
  productPrice,
  variantForSelection,
  type OptionSelection,
} from "@/lib/storefront";
import type { CartItem, VendorProduct } from "@/lib/types";

// What a shopper has chosen on a product's page: its options and how many
// (10.29). Shared by the page every template uses (ProductDetailsAssembly) and
// the Beauty one (BeautyProductView, 17.35).
//
// A React hook, used by Client Components.

export type ProductChoice = {
  selection: OptionSelection;
  chooseValue: (groupName: string, value: string) => void;
  /** Whether a value can still be bought, given the other choices. */
  canChoose: (groupName: string, value: string) => boolean;
  quantity: number;
  setQuantity: (quantity: number) => void;
  /** The most that can be chosen: what is left (18.3). */
  mostToChoose: number;
  /** "Only 4 left in this size" (18.3). Left out when it can't be bought, or
      when the vendor doesn't count stock. */
  stock?: StockNote;
  photos: string[];
  price: { current: number; original?: number };
  /** The item as it would go in the cart. */
  line: CartItem;
  /** Why it can't be bought (SV16). Left out when it can. */
  unavailableReason?: string;
};

export function useProductChoice(product: VendorProduct): ProductChoice {
  const [selection, setSelection] = useState<OptionSelection>(() => firstSelection(product));
  const [chosenQuantity, setChosenQuantity] = useState(1);

  const hasOptions = product.optionGroups.length > 0;
  const variant = variantForSelection(product, selection);
  const price = productPrice(product, variant);
  const photos = productPhotos(product);

  // Another size can have fewer left than the shopper already chose.
  const left = stockLeft(product, variant);
  const most = mostToChoose(left);
  const quantity = Math.min(chosenQuantity, most);

  // The option's name in the cart: the variant's own name, or the chosen
  // values when no variant matches (it then can't be bought anyway).
  let variantName = "";
  if (hasOptions) {
    variantName =
      variant?.name ?? product.optionGroups.map((group) => selection[group.name]).join(" / ");
  }

  let unavailableReason: string | undefined;
  if (product.availability === "out_of_stock") {
    unavailableReason = "Out of stock";
  } else if (hasOptions && (variant === undefined || !variant.available)) {
    unavailableReason = "This option is unavailable. Choose another.";
  }

  const line: CartItem = {
    id: cartItemId(product.slug, variantName),
    productSlug: product.slug,
    productName: product.name,
    variantName,
    unitPrice: price.current,
    quantity,
    imageSrc: photos[0],
  };

  return {
    selection,
    chooseValue: (groupName, value) => setSelection({ ...selection, [groupName]: value }),
    canChoose: (groupName, value) => isValueAvailable(product, selection, groupName, value),
    quantity,
    setQuantity: setChosenQuantity,
    mostToChoose: most,
    stock: unavailableReason === undefined ? stockNote(product, left, quantity) : undefined,
    photos,
    price,
    line,
    unavailableReason,
  };
}
