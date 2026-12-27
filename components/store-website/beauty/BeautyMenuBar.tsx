"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tag } from "lucide-react";
import { StoreCategoriesMenu } from "@/components/store-website/StoreCategoriesMenu";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { menuBarLinks } from "@/lib/store-kinds";
import { isCurrentLink, storeAboutHref, storeShopHref } from "@/lib/store-website";
import type { StoreCategoryLink, StorefrontStore } from "@/lib/types";

// The menu under a Beauty store's header from 1024px (17.35), centred: every
// product, each category, the offers, then About. Phones and tablets have the
// same links in the menu drawer (StorePhoneMenu).
//
// A store with many categories, or several kinds of products, has a button that
// opens them all, and its kinds in the bar (17.38).
//
// Client Component: it reads the address to mark the current page.

type BeautyMenuBarProps = {
  store: StorefrontStore;
  categories: StoreCategoryLink[];
  /** The offers page. Left out when nothing is discounted. */
  offersHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const barStyles = "relative z-30 border-b border-store-primary/12 bg-store-page max-lg:hidden";
const rowStyles = "flex h-12 items-center justify-center gap-8 text-[15px] xl:gap-11";

// px-1 leaves room for the focus outline at the ends.
const categoriesStyles =
  "relative flex min-w-0 items-center gap-8 overflow-x-auto px-1 [scrollbar-width:none] xl:gap-11";

// Beside the "Categories" button, the fifth shows from 1280px.
const fifthStyles = "max-xl:[&>li:nth-child(5)]:hidden";

const linkStyles =
  "inline-flex h-12 items-center gap-2 border-y-2 border-transparent font-medium " +
  "whitespace-nowrap text-foreground -outline-offset-2 transition-colors duration-150 " +
  "hover:text-store-primary";
const currentStyles = "border-b-store-primary text-store-primary";

export function BeautyMenuBar({ store, categories, offersHref }: BeautyMenuBarProps) {
  const pathname = usePathname();
  const inBar = menuBarLinks(store, categories);
  const hasMenu = inBar.length < categories.length;

  function renderLink(href: string, words: ReactNode) {
    const isCurrent = isCurrentLink(store, pathname, href);
    return (
      <Link
        href={href}
        aria-current={isCurrent ? "page" : undefined}
        className={isCurrent ? `${linkStyles} ${currentStyles}` : linkStyles}
      >
        {words}
      </Link>
    );
  }

  return (
    <nav aria-label={`${store.name} main navigation`} className={barStyles}>
      <StoreContainer>
        <div className={rowStyles}>
          {renderLink(storeShopHref(store), "All products")}

          {hasMenu && (
            <StoreCategoriesMenu
              store={store}
              categories={categories}
              templateId="beauty"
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
            renderLink(
              offersHref,
              <>
                <Tag aria-hidden="true" strokeWidth={1.75} className="size-4" />
                Offers
              </>,
            )}
          {renderLink(storeAboutHref(store), "About")}
        </div>
      </StoreContainer>
    </nav>
  );
}
