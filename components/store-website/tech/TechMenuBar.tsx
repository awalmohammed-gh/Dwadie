"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Tag } from "lucide-react";
import { StoreCategoriesMenu } from "@/components/store-website/StoreCategoriesMenu";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { menuBarLinks } from "@/lib/store-kinds";
import {
  isCurrentLink,
  storeAboutHref,
  storeContactHref,
  storeShopHref,
} from "@/lib/store-website";
import type { StoreCategoryLink, StorefrontStore } from "@/lib/types";

// The menu under a Tech store's header from 1024px (17.34): every product,
// each category and the deals on the left, then About and Contact. Phones and
// tablets have the same links in the menu drawer (StorePhoneMenu).
//
// A store with many categories, or several kinds of products, has a button that
// opens them all, and its kinds in the bar (17.38).
//
// Client Component: it reads the address to mark the current page.

type TechMenuBarProps = {
  store: StorefrontStore;
  categories: StoreCategoryLink[];
  /** The deals page. Left out when nothing is discounted. */
  dealsHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const barStyles = "relative z-30 border-b border-border bg-surface max-lg:hidden";
const rowStyles = "flex h-12 items-center gap-6 text-[15px] xl:gap-8";

// px-1 leaves room for the focus outline at the ends.
const categoriesStyles =
  "relative flex min-w-0 items-center gap-6 overflow-x-auto px-1 [scrollbar-width:none] xl:gap-8";

// Beside the "Categories" button, the fifth shows from 1280px.
const fifthStyles = "max-xl:[&>li:nth-child(5)]:hidden";

const linkStyles =
  "inline-flex h-11 items-center gap-2 border-y-2 border-transparent whitespace-nowrap " +
  "-outline-offset-2 transition-colors duration-150 hover:text-store-action";
const currentStyles = "border-b-store-action text-store-action";
const dividerStyles = "ml-auto h-5 w-px shrink-0 bg-border";

export function TechMenuBar({ store, categories, dealsHref }: TechMenuBarProps) {
  const pathname = usePathname();
  const inBar = menuBarLinks(store, categories);
  const hasMenu = inBar.length < categories.length;

  function renderLink(href: string, words: ReactNode, weight = "font-medium") {
    const isCurrent = isCurrentLink(store, pathname, href);
    const classes = [linkStyles, weight, isCurrent ? currentStyles : ""].join(" ");
    return (
      <Link href={href} aria-current={isCurrent ? "page" : undefined} className={classes}>
        {words}
      </Link>
    );
  }

  return (
    <nav aria-label={`${store.name} main navigation`} className={barStyles}>
      <StoreContainer>
        <div className={rowStyles}>
          {renderLink(
            storeShopHref(store),
            <>
              <LayoutGrid aria-hidden="true" className="size-4.5" />
              All products
            </>,
            "font-bold",
          )}

          {hasMenu && (
            <StoreCategoriesMenu
              store={store}
              categories={categories}
              templateId="tech"
              label="Categories"
              buttonStyles={`${linkStyles} font-medium`}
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

          {dealsHref !== undefined &&
            renderLink(
              dealsHref,
              <span className="inline-flex items-center gap-1.5 text-store-action">
                <Tag aria-hidden="true" className="size-4 fill-current" />
                Deals
              </span>,
              "font-semibold",
            )}

          <span aria-hidden="true" className={dividerStyles} />
          {renderLink(storeAboutHref(store), "About")}
          {renderLink(storeContactHref(store), "Contact")}
        </div>
      </StoreContainer>
    </nav>
  );
}
