"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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

// The menu under an Artisan store's header (17.59): every category behind
// "Collections", all products, the store's categories (or its kinds of products,
// when it sells several), the offers, and on the right About and Contact.
//
// Below 1024px it is one row to swipe, beside the menu drawer (StorePhoneMenu).
//
// Client Component: it reads the address to mark the current page.

type ArtisanMenuBarProps = {
  store: StorefrontStore;
  categories: StoreCategoryLink[];
  /** The offers page. Left out when nothing is discounted. */
  offersHref?: string;
};

const mostInBar = 5;

// ── Styles ───────────────────────────────────────────────────

// relative: the wide list of categories hangs from it.
const barStyles = "relative z-30 border-y border-foreground/10 bg-store-page";
const rowStyles =
  "flex items-center gap-6 max-lg:-mx-4 max-lg:overflow-x-auto max-lg:overscroll-x-none " +
  "max-lg:px-4 max-lg:[scrollbar-width:none] sm:max-lg:-mx-5 sm:max-lg:px-5 xl:gap-8";

const linkStyles =
  "relative inline-flex min-h-12 shrink-0 items-center gap-1.5 text-[15px] font-medium " +
  "whitespace-nowrap text-foreground -outline-offset-2 transition-colors duration-150 " +
  "hover:text-store-action";
// The line stands on the bar's own bottom line.
const currentStyles =
  "text-store-action after:absolute after:inset-x-0 after:-bottom-px after:h-[3px] " +
  "after:bg-store-accent";
const offersStyles = "font-semibold text-store-accent";
const collectionsStyles = `${linkStyles} pr-6 xl:pr-8 border-r border-foreground/10 font-semibold`;

export function ArtisanMenuBar({ store, categories, offersHref }: ArtisanMenuBarProps) {
  const pathname = usePathname();
  const links = menuBarLinks(store, categories).slice(0, mostInBar);

  function renderLink(href: string, label: string, look = "") {
    const isCurrent = isCurrentLink(store, pathname, href);
    return (
      <Link
        key={href}
        href={href}
        aria-current={isCurrent ? "page" : undefined}
        className={`${linkStyles} ${look} ${isCurrent ? currentStyles : ""}`}
      >
        {label}
      </Link>
    );
  }

  return (
    <nav aria-label={`${store.name} main navigation`} className={barStyles}>
      <StoreContainer>
        <div className={rowStyles}>
          {categories.length > 1 && (
            <div className="max-lg:hidden">
              <StoreCategoriesMenu
                store={store}
                categories={categories}
                templateId="artisan"
                label="Collections"
                buttonStyles={collectionsStyles}
                currentStyles="text-store-action"
              />
            </div>
          )}
          {renderLink(storeShopHref(store), "All products")}
          {links.map(({ href, name }) => renderLink(href, name))}
          {offersHref !== undefined && renderLink(offersHref, "Offers", offersStyles)}
          {renderLink(storeAboutHref(store), "About", "lg:ml-auto")}
          {renderLink(storeContactHref(store), "Contact")}
        </div>
      </StoreContainer>
    </nav>
  );
}
