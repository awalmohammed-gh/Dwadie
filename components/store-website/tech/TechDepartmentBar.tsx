import Link from "next/link";
import { Search } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import type { StoreCategoryLink } from "@/lib/types";

// The bar under the header on a Tech homepage (17.33): a search box always in
// view, and every category one tap away, as a marketplace has.
//
//   phones and tablets  the search box, then the categories in a row to swipe
//   from 1024px         the categories on the left, the search on the right
//
// The search box is a plain form that opens the store's search page, so it
// works before the page's scripts have loaded.
//
// Server Component: no client state.

type TechDepartmentBarProps = {
  storeName: string;
  categories: StoreCategoryLink[];
  shopHref: string;
  searchHref: string;
};

// ── Styles ───────────────────────────────────────────────────

const barStyles = "border-b border-border bg-surface";
const rowStyles =
  "flex flex-col gap-1 pt-3 pb-1 lg:flex-row-reverse lg:items-center lg:justify-between lg:gap-8 lg:py-2.5";

const formStyles =
  "flex h-11 w-full items-center rounded-control border border-input bg-surface " +
  "focus-within:border-store-action lg:w-90 lg:shrink-0";
const inputStyles =
  "h-full min-w-0 flex-1 rounded-control bg-transparent px-3.5 text-base text-foreground " +
  "placeholder:text-muted-foreground lg:text-sm";
const submitStyles =
  "flex size-11 shrink-0 items-center justify-center rounded-control text-store-action " +
  "transition-colors duration-150 hover:text-store-action-hover";

// The row runs to the edges of the screen, so links slide away under the
// edge and not before it.
const linkListStyles =
  "relative -mx-4 flex gap-5 overflow-x-auto px-4 sm:-mx-5 sm:px-5 lg:mx-0 lg:gap-7 lg:px-0";
const linkStyles =
  "inline-flex min-h-11 items-center text-sm font-medium whitespace-nowrap text-foreground " +
  "transition-colors duration-150 hover:text-store-action";
const allLinkStyles = `${linkStyles} font-semibold`;

export function TechDepartmentBar({
  storeName,
  categories,
  shopHref,
  searchHref,
}: TechDepartmentBarProps) {
  return (
    <div className={barStyles}>
      <StoreContainer>
        <div className={rowStyles}>
          <form role="search" action={searchHref} className={formStyles}>
            <input
              type="search"
              name="q"
              required
              aria-label={`Search ${storeName}`}
              placeholder="Search products"
              className={inputStyles}
            />
            <button type="submit" aria-label="Search products" className={submitStyles}>
              <Search aria-hidden="true" className="size-5" />
            </button>
          </form>

          <nav aria-label="Departments" className="min-w-0">
            <ul role="list" className={linkListStyles}>
              <li>
                <Link href={shopHref} className={allLinkStyles}>
                  All products
                </Link>
              </li>
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link href={category.href} className={linkStyles}>
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </StoreContainer>
    </div>
  );
}
