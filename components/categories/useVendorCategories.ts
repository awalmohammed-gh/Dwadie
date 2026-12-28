import { useSyncExternalStore } from "react";
import { useVendorDashboard } from "@/components/dashboard/VendorDashboardProvider";
import { useVendorProducts } from "@/components/products/useVendorProducts";
import type { CategoryKinds } from "@/lib/product-details";
import { createShopLists } from "@/lib/shop-lists";
import type { CategoryFormValues, VendorCategory } from "@/lib/types";
import { categoryChangesFrom, moveProducts } from "@/lib/vendor-categories";

const categoryLists = createShopLists<VendorCategory>();

/** The open shop's categories as they are now, each with how many products it
    has, and how to change them (18.9). The Categories page, the product form
    and the product list all read them here.

    A product names its category, so renaming or deleting one changes its
    products too. */
export function useVendorCategories() {
  const { business, categories: startingCategories, categoryKinds } = useVendorDashboard();
  const { products, readProducts, setProducts } = useVendorProducts();
  const { storeSlug } = business;

  function readCategories(): VendorCategory[] {
    return categoryLists.read(storeSlug, startingCategories);
  }

  const kept = useSyncExternalStore(
    categoryLists.subscribe,
    readCategories,
    // The server, and the browser until it takes over.
    () => startingCategories,
  );
  const categories = kept.map((category) => ({
    ...category,
    productCount: products.filter((product) => product.category === category.name).length,
  }));

  function addCategory(values: CategoryFormValues): void {
    const added: VendorCategory = {
      id: `cat-${Date.now()}`,
      ...categoryChangesFrom(values),
      productCount: 0,
    };
    categoryLists.set(storeSlug, [added, ...readCategories()]);
  }

  function saveCategory(categoryId: string, values: CategoryFormValues): void {
    const before = readCategories().find(({ id }) => id === categoryId);
    if (before === undefined) {
      return;
    }
    const saved = { ...before, ...categoryChangesFrom(values) };
    setProducts(moveProducts(readProducts(), before.name, saved.name));
    categoryLists.set(
      storeSlug,
      readCategories().map((category) => (category.id === categoryId ? saved : category)),
    );
  }

  /** Its products stay, without a category. */
  function deleteCategory(categoryId: string): void {
    const deleted = readCategories().find(({ id }) => id === categoryId);
    if (deleted === undefined) {
      return;
    }
    setProducts(moveProducts(readProducts(), deleted.name, ""));
    categoryLists.set(
      storeSlug,
      readCategories().filter(({ id }) => id !== categoryId),
    );
  }

  /** What the product form asks about each category. */
  const kinds: CategoryKinds = { mainKind: categoryKinds.mainKind, categories };

  return { categories, categoryKinds: kinds, addCategory, saveCategory, deleteCategory };
}
