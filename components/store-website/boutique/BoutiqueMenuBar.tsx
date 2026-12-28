"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { StoreCategoriesMenu } from "@/components/store-website/StoreCategoriesMenu";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { pickBySlug } from "@/lib/store-catalog";
import { menuBarLinks, severalKinds } from "@/lib/store-kinds";
import { isCurrentLink, storeAboutHref, storeShopHref } from "@/lib/store-website";
import type { StoreCategoryLink, StorefrontStore } from "@/lib/types";

// The menu under a Boutique store's header: every product, the categories the
// vendor shows on the homepage, the offers in the store's colour, and About.
//
//   from 1024px  centred, with a "Collections" button that opens every
//                category when there are more than fit
//   smaller      one row to swipe, beside the menu drawer (StorePhoneMenu)
//
// A store that sells several kinds of products shows its kinds instead.
//
// Client Component: it reads the address to mark the current page.

type BoutiqueMenuBarProps = {
  store: StorefrontStore;
  categories: StoreCategoryLink[];
  /** The categories the vendor shows on the homepage, by slug. */
  featuredSlugs: string[];
  /** The offers page. Left out when nothing is discounted. */
  offersHref?: string;
};

const mostInBar = 6;

// ── Styles ───────────────────────────────────────────────────

// relative: the wide list of categories hangs from it.
const barStyles = "relative z-30 border-b border-foreground/10 bg-store-page";
const rowStyles =
  "flex items-center gap-6 text-sm max-lg:-mx-4 max-lg:overflow-x-auto max-lg:px-4 " +
  "max-lg:[scrollbar-width:none] sm:max-lg:-mx-5 sm:max-lg:px-5 " +
  "lg:justify-center lg:gap-7 xl:gap-9";
const listStyles = "contents";
// Beside "Collections", the sixth shows from 1280px.
const sixthStyles = "lg:max-xl:hidden";

const linkStyles =
  "relative inline-flex min-h-11 shrink-0 items-center gap-1 font-medium whitespace-nowrap " +
  "text-foreground -outline-offset-2 transition-colors duration-150 hover:text-store-action";
// The line stands on the bar's own bottom line.
const currentStyles =
  "text-store-action after:absolute after:-inset-x-2.5 after:bottom-0 after:h-[3px] " +
  "after:bg-store-action";
const offersStyles = "font-semibold text-store-action";

export function BoutiqueMenuBar({
  store,
  categories,
  featuredSlugs,
  offersHref,
}: BoutiqueMenuBarProps) {
  const pathname = usePathname();

  const featured = pickBySlug(categories, featuredSlugs);
  const showsFeatured = featured.length > 0 && severalKinds(store, categories).length === 0;
  const links = showsFeatured ? featured : menuBarLinks(store, categories);
  const inBar = links.slice(0, mostInBar);
  const hasMenu = inBar.length < categories.length;

  function renderLink(href: string, label: string, look = "") {
    const isCurrent = isCurrentLink(store, pathname, href);
    return (
      <Link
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
          {renderLink(storeShopHref(store), "All products")}

          <ul role="list" className={listStyles}>
            {inBar.map(({ href, name }, index) => (
              <li key={href} className={hasMenu && index === 5 ? sixthStyles : undefined}>
                {renderLink(href, name)}
              </li>
            ))}
          </ul>

          {hasMenu && (
            <div className="max-lg:hidden">
              <StoreCategoriesMenu
                store={store}
                categories={categories}
                templateId="boutique"
                label="Collections"
                buttonStyles={linkStyles}
                currentStyles="text-store-action"
              />
            </div>
          )}

          {offersHref !== undefined && renderLink(offersHref, "Offers", offersStyles)}
          {renderLink(storeAboutHref(store), "About")}
        </div>
      </StoreContainer>
    </nav>
  );
}
