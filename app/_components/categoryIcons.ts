import {
  CookingPot,
  House,
  Laptop,
  Palette,
  Shirt,
  ShoppingBasket,
  SprayCan,
  type LucideIcon,
} from "lucide-react";
import type { HomeCategoryId } from "@/lib/types";

/** The icon for each marketplace category, the same in the category bar and
    on the store cards. */
export const categoryIcons: Record<Exclude<HomeCategoryId, "All">, LucideIcon> = {
  Fashion: Shirt,
  Beauty: SprayCan,
  "Food & Drinks": CookingPot,
  Groceries: ShoppingBasket,
  Electronics: Laptop,
  "Home & Living": House,
  "Arts & Crafts": Palette,
};
