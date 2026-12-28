import type { StoreCategoryLink } from "@/lib/types";

// Words that name groceries only in a store that sells nothing else (17.38):
// any store can choose the Fresh design, and a craft store has no "groceries".

type FreshWords = {
  featured: string;
  /** Ends "Send us a message to place ...". */
  order: string;
};

const groceryWords: FreshWords = {
  featured: "Fresh Picks for Your Home",
  order: "your grocery order",
};

const otherWords: FreshWords = {
  featured: "Popular in the Shop",
  order: "your order",
};

export function freshWords(categories: StoreCategoryLink[]): FreshWords {
  const sellsOnlyGroceries =
    categories.length > 0 && categories.every(({ kind }) => kind === "Groceries");
  return sellsOnlyGroceries ? groceryWords : otherWords;
}
