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

// The row under a Fresh store's header (17.61), like the signs over a
// supermarket's aisles: every product, then the store's categories (or its
// kinds of products, when it sells several), and the offers. About and Contact
// are on the right. With more categories than fit, "Categories" opens them all.
//
// Names too long for one row go on to a second one, so nothing is cut off.
// Below 1024px it is one row to swipe, beside the menu drawer (StorePhoneMenu).
//
// Client Component: it reads the address to mark the current page.

type FreshMenuBarProps = {
  store: StorefrontStore;
  categories: StoreCategoryLink[];
  /** The offers page. Left out when nothing is discounted. */
  offersHref?: string;
};

const mostInBar = 6;

// ── Styles ───────────────────────────────────────────────────

// relative: the wide list of categories hangs from it.
const barStyles = "relative z-30 bg-store-band";
const rowStyles =
  "flex items-center gap-1 max-lg:-mx-4 max-lg:overflow-x-auto max-lg:overscroll-x-none " +
  "max-lg:px-2 max-lg:[scrollbar-width:none] sm:max-lg:-mx-5 sm:max-lg:px-3 lg:-mx-3 lg:flex-wrap";

const linkStyles =
  "inline-flex min-h-12 shrink-0 items-center gap-1.5 px-3.5 text-[15px] font-semibold " +
  "whitespace-nowrap text-foreground -outline-offset-2 transition-colors duration-150 " +
  "hover:text-store-primary max-lg:px-3";
// On smaller computers there is room for one less. "Categories" still has it.
const lastLinkStyles = "lg:max-xl:hidden";
const currentStyles =
  "text-store-primary shadow-[inset_0_-3px_0_var(--color-store-primary)]";

export function FreshMenuBar({ store, categories, offersHref }: FreshMenuBarProps) {
  const pathname = usePathname();
  const allLinks = menuBarLinks(store, categories);
  const links = allLinks.slice(0, mostInBar);
  const hasMenu = categories.length > links.length;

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
          {hasMenu && (
            <div className="max-lg:hidden">
              <StoreCategoriesMenu
                store={store}
                categories={categories}
                templateId="fresh"
                label="Categories"
                buttonStyles={linkStyles}
                currentStyles={currentStyles}
              />
            </div>
          )}
          {renderLink(storeShopHref(store), "All products")}
          {links.map(({ href, name }, index) => {
            const isLast = index === links.length - 1;
            return renderLink(href, name, hasMenu && isLast ? lastLinkStyles : "");
          })}
          {offersHref !== undefined && renderLink(offersHref, "Offers", "text-store-accent")}
          {renderLink(storeAboutHref(store), "About", "lg:ml-auto")}
          {renderLink(storeContactHref(store), "Contact")}
        </div>
      </StoreContainer>
    </nav>
  );
}
