import Link from "next/link";
import { severalKinds } from "@/lib/store-kinds";
import { storeShopHref } from "@/lib/store-website";
import type { StoreCategoryLink, StorefrontStore, StoreKind } from "@/lib/types";

// The categories beside the products of a Beauty (17.35), Fragrance, Fresh or
// Boutique shop, with a dot filled for the one being shown. Every category is a
// page of its own, so these are links. A store with several kinds of products
// lists those, and the categories of the kind being shown (17.38).
//
// Plain links, for the server or the browser.

export type StoreShopCategoryListProps = {
  store: StorefrontStore;
  categories: StoreCategoryLink[];
  /** How many products the whole shop has. */
  shopCount: number;
  /** The kind being shown, in a store with several. */
  currentKind?: StoreKind;
  /** The category being shown. Left out on the shop page. */
  currentSlug?: string;
  /** The number of products beside each. Defaults to shown. */
  showCounts?: boolean;
  /** Runs when a category is pressed, e.g. to close the filters on a phone. */
  onChoose?: () => void;
};

// ── Styles ───────────────────────────────────────────────────

const categoryStyles =
  "group flex min-h-10 items-center pointer-coarse:min-h-11 gap-3 rounded-sm text-[15px] leading-5 text-foreground/85 " +
  "hover:text-store-primary aria-[current=page]:font-semibold " +
  "aria-[current=page]:text-foreground";
// The dot beside a category, filled for the one being shown.
const dotStyles =
  "grid size-4.5 shrink-0 place-items-center rounded-full border-[1.5px] border-input bg-surface " +
  "transition-colors duration-150 group-hover:border-store-primary " +
  "group-aria-[current=page]:border-store-primary group-aria-[current=page]:bg-store-primary " +
  "after:size-1.5 after:rounded-full after:bg-surface";
const countStyles = "ml-auto text-sm font-normal text-muted-foreground tabular-nums";

type ShopLink = { name: string; href: string; productCount: number };

export function StoreShopCategoryList({
  store,
  categories,
  shopCount,
  currentKind,
  currentSlug,
  showCounts = true,
  onChoose,
}: StoreShopCategoryListProps) {
  const kinds = severalKinds(store, categories);
  const shopHref = storeShopHref(store);
  const currentCategory = categories.find(({ slug }) => slug === currentSlug);
  const currentHref = currentCategory?.href ?? currentKind?.href ?? shopHref;

  function renderLink({ name, href, productCount }: ShopLink) {
    return (
      <Link
        href={href}
        onClick={onChoose}
        aria-current={href === currentHref ? "page" : undefined}
        className={categoryStyles}
      >
        <span aria-hidden="true" className={dotStyles} />
        {name}
        {showCounts && (
          <span className={countStyles}>
            {productCount}
            <span className="sr-only"> products</span>
          </span>
        )}
      </Link>
    );
  }

  return (
    <ul role="list">
      <li>{renderLink({ name: "All products", href: shopHref, productCount: shopCount })}</li>
      {kinds.length === 0 &&
        categories.map((category) => <li key={category.slug}>{renderLink(category)}</li>)}
      {kinds.map((kind) => (
        <li key={kind.slug}>
          {renderLink(kind)}
          {kind.slug === currentKind?.slug && (
            <ul role="list" aria-label={kind.name} className="pl-7">
              {kind.categories.map((category) => (
                <li key={category.slug}>{renderLink(category)}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}
