"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { StoreCategoriesMenu } from "@/components/store-website/StoreCategoriesMenu";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { menuBarLinks } from "@/lib/store-kinds";
import { isCurrentLink, storeShopHref } from "@/lib/store-website";
import type { StoreCategoryLink, StorefrontStore } from "@/lib/types";

// The menu under a Fragrance store's header from 1024px, centred on the dark
// colour: every product, each collection, then the offers in bronze. Phones and
// tablets have the same links in the menu drawer (StorePhoneMenu).
//
// A store with many categories, or several kinds of products, has a button that
// opens them all, and its kinds in the bar (17.38).
//
// Client Component: it reads the address to mark the current page.

type FragranceMenuBarProps = {
  store: StorefrontStore;
  categories: StoreCategoryLink[];
  /** e.g. "All fragrances". */
  allLabel: string;
  /** The offers page. Left out when nothing is discounted. */
  offersHref?: string;
  /** The vendor chose a main colour, so bronze may not be readable on it. */
  hasOwnColour: boolean;
};

// ── Styles ───────────────────────────────────────────────────

const barStyles =
  "relative z-30 border-t border-surface/12 bg-store-primary text-surface max-lg:hidden " +
  "[&_a:focus-visible]:outline-surface";
const rowStyles = "flex h-13 items-center justify-center gap-8 text-[15px] xl:gap-12";

// px-1 leaves room for the focus outline at the ends.
const categoriesStyles =
  "relative flex min-w-0 items-center gap-8 overflow-x-auto px-1 [scrollbar-width:none] xl:gap-12";
// Beside the "Categories" button, the fifth shows from 1280px.
const fifthStyles = "max-xl:[&>li:nth-child(5)]:hidden";

const linkStyles =
  "inline-flex h-13 items-center gap-2 border-y-2 border-transparent font-medium " +
  "whitespace-nowrap -outline-offset-2 transition-colors duration-150 hover:border-b-surface/40";
const currentStyles = "border-b-surface!";
const offersColour = "text-store-highlight";

export function FragranceMenuBar({
  store,
  categories,
  allLabel,
  offersHref,
  hasOwnColour,
}: FragranceMenuBarProps) {
  const pathname = usePathname();
  const inBar = menuBarLinks(store, categories);
  const hasMenu = inBar.length < categories.length;

  function renderLink(href: string, label: string, colour = "") {
    const isCurrent = isCurrentLink(store, pathname, href);
    return (
      <Link
        href={href}
        aria-current={isCurrent ? "page" : undefined}
        className={`${linkStyles} ${colour} ${isCurrent ? currentStyles : ""}`}
      >
        {label}
      </Link>
    );
  }

  return (
    <nav aria-label={`${store.name} main navigation`} className={barStyles}>
      <StoreContainer>
        <div className={rowStyles}>
          {renderLink(storeShopHref(store), allLabel)}

          {hasMenu && (
            <StoreCategoriesMenu
              store={store}
              categories={categories}
              templateId="fragrance"
              label="Categories"
              buttonStyles={linkStyles}
              currentStyles={currentStyles}
            />
          )}

          {inBar.length > 0 && (
            <ul
              role="list"
              className={hasMenu ? `${categoriesStyles} ${fifthStyles}` : categoriesStyles}
            >
              {inBar.map(({ name, href }) => (
                <li key={href}>{renderLink(href, name)}</li>
              ))}
            </ul>
          )}

          {offersHref !== undefined &&
            renderLink(offersHref, "Offers", hasOwnColour ? "" : offersColour)}
        </div>
      </StoreContainer>
    </nav>
  );
}
