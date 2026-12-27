"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { MobileSidebarDrawer } from "@/components/dashboard/MobileSidebarDrawer";
import { mostInPlainMenu, severalKinds } from "@/lib/store-kinds";
import {
  isCurrentLink,
  storeCollectionsHref,
  storeFaqHref,
  storeMenuLinks,
} from "@/lib/store-website";
import type { StoreCategoryLink, StorefrontStore, StoreKind } from "@/lib/types";

// A store website's menu below 1024px (16.10): the header's menu button
// opens a white drawer from the left with the same links as the main
// navigation (16.8), the categories and the FAQ.
//
// A store with several kinds of products has a row for each kind that opens
// its categories, and a long list ends with "All categories" (17.38).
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

// A kind's row looks like a link and opens the categories under it. The
// browser's own arrow is hidden for the chevron, which turns over.
const kindRowStyles =
  `${linkStyles} cursor-pointer list-none justify-between [&::-webkit-details-marker]:hidden`;
const kindChevronStyles =
  "size-5 text-muted-foreground transition-transform duration-150 group-open:rotate-180";
const kindCategoriesStyles = "mb-2 ml-2 border-l border-border pl-2";

export function StorePhoneMenu({
  store,
  categories,
  dealsHref,
  dealsLabel = "Deals",
}: StorePhoneMenuProps) {
  const pathname = usePathname();
  const kinds = severalKinds(store, categories);
  const isLongList = categories.length > mostInPlainMenu;
  const allCategories = {
    label: `All categories (${categories.length})`,
    href: storeCollectionsHref(store),
  };

  const mainLinks = [
    ...storeMenuLinks(store),
    { label: "Questions and answers", href: storeFaqHref(store) },
  ];
  if (dealsHref !== undefined) {
    mainLinks.splice(2, 0, { label: dealsLabel, href: dealsHref });
  }

  // A link and its marking when it is the current page.
  function renderLink(link: { label: string; href: string }) {
    // "All categories" is marked on its own page, not on each category's.
    const isCurrent =
      link.href === allCategories.href
        ? pathname === link.href
        : isCurrentLink(store, pathname, link.href);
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

  // A kind of product, open when the page being shown is in it.
  function renderKind(kind: StoreKind) {
    const links = [
      { label: `All ${kind.name}`, href: kind.href },
      ...kind.categories.map(({ name, href }) => ({ label: name, href })),
    ];
    const holdsThisPage = links.some(({ href }) => href === pathname);
    return (
      <li key={kind.slug}>
        <details open={holdsThisPage} className="group">
          <summary className={kindRowStyles}>
            {kind.name}
            <ChevronDown aria-hidden="true" className={kindChevronStyles} />
          </summary>
          <ul role="list" className={kindCategoriesStyles}>
            {links.map(renderLink)}
          </ul>
        </details>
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
              {kinds.map(renderKind)}
              {kinds.length === 0 &&
                categories
                  .slice(0, mostInPlainMenu)
                  .map(({ name, href }) => renderLink({ label: name, href }))}
              {(kinds.length > 0 || isLongList) && renderLink(allCategories)}
            </ul>
          </>
        )}
      </nav>
    </MobileSidebarDrawer>
  );
}
