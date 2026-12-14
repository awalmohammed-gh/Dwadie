"use client";

import { useEffect, useId, useRef, useState, type FocusEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { isCurrentLink, storeCollectionsHref, storeMenuLinks } from "@/lib/store-website";
import type { StoreCategoryLink, StorefrontStore } from "@/lib/types";

// A store website's main links in the header (16.8), from 1024px:
//
//   Home   Shop   Collections ▾   About   Contact
//
// The page being shown is marked in the store's primary colour with a
// line under it, and named "current page" for screen readers.
// "Collections" opens a small list of the store's categories. It is a
// plain disclosure (a button that shows and hides a list of links): it
// closes with Esc, a click elsewhere, moving focus away, or choosing a link.
// Below 1024px the phone menu (16.10) shows the same links.
//
// Client Component: it reads the address to mark the current page, and
// remembers whether the Collections list is open.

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

// The chevron turns over while the list is open.
const chevronStyles = "size-4 transition-transform duration-150";
const chevronOpenStyles = "rotate-180";

// The Collections list: a white card under the button, 240px wide, above
// the page, with a light shadow (menus are the only shadows, VS18).
const panelStyles =
  "absolute top-full left-0 z-50 mt-1 w-60 rounded-xl border border-border " +
  "bg-surface p-2 shadow-[0_12px_32px_-12px_rgb(23_34_30/0.25)]";

// Each category in the list: 44px tall, 14px, grey hover.
const panelLinkStyles =
  "flex min-h-11 items-center justify-between gap-3 rounded-control px-3 " +
  "text-sm text-foreground transition-colors duration-150 hover:bg-muted";
const panelCountStyles = "text-[13px] text-muted-foreground tabular-nums";

// "Shop all" at the bottom of the list, after a line.
const panelFooterStyles = "mt-1 border-t border-border pt-1";

export function StoreMainNavigation({
  store,
  categories,
  className,
}: StoreMainNavigationProps) {
  const pathname = usePathname();
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const panelId = useId();
  const wrapperRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const [homeLink, shopLink, ...otherLinks] = storeMenuLinks(store);
  const collectionsAreCurrent = isCurrentLink(
    store,
    pathname,
    storeCollectionsHref(store),
  );

  // While the list is open: a press outside it, or Esc, closes it. Esc
  // puts the keyboard back on the button, so the shopper isn't lost.
  useEffect(() => {
    if (!collectionsOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      const wrapper = wrapperRef.current;
      if (wrapper !== null && !wrapper.contains(event.target as Node)) {
        setCollectionsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setCollectionsOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [collectionsOpen]);

  // Focus moving out of the button and its list (Tab past the last
  // link) closes the list.
  function handleBlur(event: FocusEvent<HTMLLIElement>) {
    const next = event.relatedTarget as Node | null;
    if (next === null || !event.currentTarget.contains(next)) {
      setCollectionsOpen(false);
    }
  }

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

  let buttonClasses = itemStyles;
  if (collectionsAreCurrent) {
    buttonClasses = `${itemStyles} ${currentItemStyles}`;
  }

  let chevronClasses = chevronStyles;
  if (collectionsOpen) {
    chevronClasses = `${chevronStyles} ${chevronOpenStyles}`;
  }

  return (
    <nav aria-label={`${store.name} main`} className={className}>
      <ul role="list" className={listStyles}>
        {homeLink !== undefined && renderLink(homeLink)}
        {shopLink !== undefined && renderLink(shopLink)}

        {categories.length > 0 && (
          <li ref={wrapperRef} className="relative" onBlur={handleBlur}>
            <button
              ref={buttonRef}
              type="button"
              aria-expanded={collectionsOpen}
              aria-controls={panelId}
              onClick={() => setCollectionsOpen(!collectionsOpen)}
              className={buttonClasses}
            >
              Collections
              <ChevronDown aria-hidden="true" className={chevronClasses} />
            </button>

            <div id={panelId} hidden={!collectionsOpen} className={panelStyles}>
              <ul role="list">
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={category.href}
                      onClick={() => setCollectionsOpen(false)}
                      className={panelLinkStyles}
                    >
                      {category.name}
                      <span className={panelCountStyles}>
                        {category.productCount}
                        <span className="sr-only"> products</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              {shopLink !== undefined && (
                <div className={panelFooterStyles}>
                  <Link
                    href={shopLink.href}
                    onClick={() => setCollectionsOpen(false)}
                    className={panelLinkStyles}
                  >
                    Shop all
                  </Link>
                </div>
              )}
            </div>
          </li>
        )}

        {otherLinks.map((link) => renderLink(link))}
      </ul>
    </nav>
  );
}
