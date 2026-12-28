"use client";

import { usePathname } from "next/navigation";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StorePhoneMenu } from "@/components/store-website/StorePhoneMenu";
import { TechBrand } from "@/components/store-website/tech/TechBrand";
import { TechHeaderIcons } from "@/components/store-website/tech/TechHeaderIcons";
import { TechMenuBar } from "@/components/store-website/tech/TechMenuBar";
import { TechSearch } from "@/components/store-website/tech/TechSearch";
import { TechTopBar } from "@/components/store-website/tech/TechTopBar";
import { storeSearchHref } from "@/lib/store-website";
import type { StoreCategoryLink, StorefrontStore } from "@/lib/types";

// The top of every page of a Tech store (17.34), set out like a large
// electronics shop:
//
//   top bar     the vendor's message and a WhatsApp chat
//   main row    logo and name, the search box, Account, Wishlist and Cart
//   menu bar    products, categories, deals, About and Contact (from 1024px)
//
// Below 1024px the menu is a drawer and the search box has a row of its own.
//
// Only the main row stays at the top while the page scrolls, so the products
// keep the screen. "contents" lets it do that: a sticky row stays inside its
// parent, and without a box of its own the header's parent is the whole page.
//
// Client Component: it reads the address.

type TechHeaderProps = {
  store: StorefrontStore;
  /** The store's categories that have products. */
  categories: StoreCategoryLink[];
  announcement?: string;
  whatsAppHref?: string;
  /** The deals page. Left out when nothing is discounted. */
  dealsHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const mainRowStyles = "sticky top-0 z-40 border-border bg-surface max-lg:border-b lg:pt-1";
// Taller only for a very long shop name on the narrowest phones.
const rowStyles =
  "flex min-h-16 items-center justify-between gap-2 py-1 lg:min-h-20 lg:gap-10 xl:gap-16";
const brandStyles = "flex min-w-0 items-center gap-1.5 lg:max-w-80 lg:shrink-0";
const phoneSearchStyles = "border-b border-border bg-surface py-2.5 lg:hidden";

export function TechHeader({
  store,
  categories,
  announcement,
  whatsAppHref,
  dealsHref,
}: TechHeaderProps) {
  // The search page has a search box of its own.
  const isSearchPage = usePathname() === storeSearchHref(store);

  return (
    <header className="contents">
      <TechTopBar message={announcement} whatsAppHref={whatsAppHref} />

      <div className={mainRowStyles}>
        <StoreContainer>
          <div className={rowStyles}>
            <div className={brandStyles}>
              <StorePhoneMenu store={store} categories={categories} dealsHref={dealsHref} />
              <TechBrand store={store} place="header" />
            </div>
            <TechSearch store={store} className="max-w-160 max-lg:hidden" />
            <TechHeaderIcons store={store} />
          </div>
        </StoreContainer>
      </div>

      {!isSearchPage && (
        <div className={phoneSearchStyles}>
          <StoreContainer>
            <TechSearch store={store} />
          </StoreContainer>
        </div>
      )}

      <TechMenuBar store={store} categories={categories} dealsHref={dealsHref} />
    </header>
  );
}
