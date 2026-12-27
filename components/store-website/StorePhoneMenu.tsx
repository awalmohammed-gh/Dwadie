"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MobileSidebarDrawer } from "@/components/dashboard/MobileSidebarDrawer";
import { isCurrentLink, storeFaqHref, storeMenuLinks } from "@/lib/store-website";
import type { StoreCategoryLink, StorefrontStore } from "@/lib/types";

// A store website's menu below 1024px (16.10): the header's menu button
// opens a white drawer from the left with the same links as the main
// navigation (16.8), the categories listed in full, and the FAQ.
//
// It reuses the approved MobileSidebarDrawer (7.7): the browser's own
// dialog, so Esc, the overlay and the close button all close it, focus
// moves in and back out, and choosing a link closes it (MD3). It is named
// after the store, e.g. "Ama's Fashion menu".
//
// Client Component: it reads the address to mark the current page.

type StorePhoneMenuProps = {
  store: StorefrontStore;
  categories: StoreCategoryLink[];
  /** The deals page, for a template that has one in its menu (17.34). */
  dealsHref?: string;
  /** What that page is called. Beauty says "Offers" (17.35). */
  dealsLabel?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The store's name at the top, level with the close button (24px down),
// leaving room for it on the right.
const nameStyles =
  "flex min-h-11 items-center pr-14 pl-5 pt-6 font-heading text-lg font-bold " +
  "text-foreground";

// The link groups, 16px under the name and 8px between groups.
const groupStyles = "px-3 pt-4";
const groupHeadingStyles =
  "px-2 pb-1 pt-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase";

// Each link: 48px tall, 16px, grey hover.
const linkStyles =
  "flex min-h-12 items-center rounded-control px-2 text-base text-foreground " +
  "transition-colors duration-150 hover:bg-muted";

// The current page: the store's colour, bold, on its pale tint.
const currentLinkStyles = "bg-store-primary-soft font-semibold text-store-primary";

export function StorePhoneMenu({
  store,
  categories,
  dealsHref,
  dealsLabel = "Deals",
}: StorePhoneMenuProps) {
  const pathname = usePathname();

  const mainLinks = [
    ...storeMenuLinks(store),
    { label: "Questions and answers", href: storeFaqHref(store) },
  ];
  if (dealsHref !== undefined) {
    mainLinks.splice(2, 0, { label: dealsLabel, href: dealsHref });
  }

  // A link and its marking when it is the current page.
  function renderLink(link: { label: string; href: string }) {
    const isCurrent = isCurrentLink(store, pathname, link.href);
    let classes = linkStyles;
    if (isCurrent) {
      classes = `${linkStyles} ${currentLinkStyles}`;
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
    <MobileSidebarDrawer label={`${store.name} menu`}>
      <p className={nameStyles}>{store.name}</p>

      <nav aria-label={`${store.name} menu links`} className={groupStyles}>
        <ul role="list">{mainLinks.map((link) => renderLink(link))}</ul>

        {categories.length > 0 && (
          <>
            <h2 className={groupHeadingStyles}>Collections</h2>
            <ul role="list">
              {categories.map((category) =>
                renderLink({ label: category.name, href: category.href }),
              )}
            </ul>
          </>
        )}
      </nav>
    </MobileSidebarDrawer>
  );
}
