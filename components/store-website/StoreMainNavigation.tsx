"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { StoreCategoriesMenu } from "@/components/store-website/StoreCategoriesMenu";
import { isCurrentLink, storeMenuLinks } from "@/lib/store-website";
import type { StoreCategoryLink, StorefrontStore } from "@/lib/types";

// A store website's main links in the header (16.8), from 1024px:
//
//   Home   Shop   Collections ▾   About   Contact
//
// The page being shown is marked in the store's primary colour with a
// line under it, and named "current page" for screen readers.
// "Collections" opens the store's categories (StoreCategoriesMenu).
// Below 1024px the phone menu (16.10) shows the same links.
//
// Client Component: it reads the address to mark the current page.

type StoreMainNavigationProps = {
  store: StorefrontStore;
  /** The store's categories, for the Collections list. */
  categories: StoreCategoryLink[];
  /** For layout only (visibility, outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The links in a row, 4px apart.
const listStyles = "flex items-center gap-1";

// Each link and the Collections button: 44px tall, 15px medium text,
// 12px either side, the store's colour on hover. relative: the current
// page's line sits inside it.
const itemStyles =
  "relative inline-flex min-h-11 items-center gap-1 rounded-control px-3 " +
  "text-[15px] font-medium text-foreground transition-colors duration-150 " +
  "hover:text-store-primary";

// The current page: the store's colour, and a 2px line under the words.
const currentItemStyles =
  "text-store-primary after:absolute after:inset-x-3 after:bottom-1.5 " +
  "after:h-0.5 after:rounded-full after:bg-store-primary";

export function StoreMainNavigation({
  store,
  categories,
  className,
}: StoreMainNavigationProps) {
  const pathname = usePathname();
  const [homeLink, shopLink, ...otherLinks] = storeMenuLinks(store);

  // A link and its marking when it is the current page.
  function renderLink(link: { label: string; href: string }) {
    const isCurrent = isCurrentLink(store, pathname, link.href);
    let classes = itemStyles;
    if (isCurrent) {
      classes = `${itemStyles} ${currentItemStyles}`;
    }
    return (
      <li key={link.href}>
        <Link
          href={link.href}
          aria-current={isCurrent ? "page" : undefined}
          className={classes}
        >
          {link.label}
        </Link>
      </li>
    );
  }

  return (
    <nav aria-label={`${store.name} main`} className={className}>
      <ul role="list" className={listStyles}>
        {homeLink !== undefined && renderLink(homeLink)}
        {shopLink !== undefined && renderLink(shopLink)}

        {categories.length > 0 && (
          <li>
            <StoreCategoriesMenu
              store={store}
              categories={categories}
              templateId="artisan"
              label="Collections"
              buttonStyles={itemStyles}
              currentStyles={currentItemStyles}
            />
          </li>
        )}

        {otherLinks.map((link) => renderLink(link))}
      </ul>
    </nav>
  );
}
