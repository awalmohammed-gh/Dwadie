"use client";

import { useEffect, useId, useRef, useState, type FocusEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Headphones } from "lucide-react";
import { StoreAnnouncementBar } from "@/components/store-website/StoreAnnouncementBar";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StoreHeaderIcons } from "@/components/store-website/StoreHeaderIcons";
import { StorePhoneMenu } from "@/components/store-website/StorePhoneMenu";
import { Avatar } from "@/components/ui/Avatar";
import {
  isCurrentLink,
  storeCollectionsHref,
  storeMenuLinks,
} from "@/lib/store-website";
import { storefrontHref } from "@/lib/storefront";
import type { StoreCategoryLink, StorefrontStore } from "@/lib/types";

// Template 1 (Tech) Phase 1: Header and navigation.
//
// Designed for electronics, phones, computers, gadgets and accessories:
//   - Optional announcement bar above the header using the vendor's primary
//     colour (Deep Navy #14253B by default).
//   - Clean white sticky navigation surface with generous 64px to 80px height.
//   - Left: responsive mobile menu drawer trigger (below 1024px) plus the
//     vendor's logo (or a clean tech mark) and bold sans-serif store name.
//   - Middle (from 1024px): Home, Shop, Collections (accessible category
//     dropdown showing only the vendor's active populated categories),
//     About and Contact, with an electric-blue active indicator bar.
//   - Right: Search, Wishlist and Cart icon links with live counts.

type TechHeaderProps = {
  store: StorefrontStore;
  /** Active categories belonging to this vendor for the Collections menu. */
  categories: StoreCategoryLink[];
  /** Optional announcement message shown in the top primary-colour bar. */
  announcement?: string;
  /** Direct WhatsApp chat URL for the announcement bar when enabled. */
  whatsAppHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

// Sticky wrapper holding the optional announcement bar and white navbar.
const headerWrapperStyles = "sticky top-0 z-40 bg-surface";

// Clean white navigation bar with a crisp 1px bottom border.
const navBarStyles = "border-b border-border bg-surface";

// Spacious 64px row on mobile, 80px on desktop (lg:h-20) for clear breathing room.
const rowStyles = "flex h-16 items-center justify-between gap-3 lg:h-20 lg:gap-8";

// Left cluster: mobile hamburger button + vendor logo/wordmark.
const brandAreaStyles = "flex min-w-0 flex-1 items-center gap-1.5 lg:flex-none";

// Clickable store logo + wordmark link with a 44px minimum touch target.
const brandLinkStyles =
  "inline-flex min-h-11 min-w-0 items-center gap-2.5 rounded-control pr-1";

// Geometric tech icon badge shown only when the vendor has not uploaded a logo.
const fallbackMarkStyles =
  "flex size-9 shrink-0 items-center justify-center rounded-lg max-[359px]:hidden " +
  "bg-store-band text-store-primary ring-1 ring-border";

// Bold sans-serif store title in Plus Jakarta Sans.
const brandTextStyles =
  "max-sm:line-clamp-2 max-sm:leading-tight sm:truncate font-heading text-lg font-extrabold tracking-tight " +
  "text-store-primary sm:text-xl lg:text-[22px]";

// Desktop navigation row centered between the brand and the action icons.
const desktopNavStyles = "hidden flex-1 justify-center lg:flex";
const navListStyles = "flex items-center gap-2 xl:gap-3";

// Individual desktop nav item: 44px tall, 15px medium text, electric-blue hover.
const navItemStyles =
  "relative inline-flex min-h-11 items-center gap-1 rounded-control px-3 " +
  "text-[15px] font-medium text-foreground transition-colors duration-150 " +
  "hover:text-store-action";

// Current page highlight: electric-blue text and a crisp 2.5px bottom bar.
const currentNavItemStyles =
  "font-semibold text-store-action after:absolute after:inset-x-3 " +
  "after:bottom-1 after:h-[2.5px] after:rounded-full after:bg-store-action";

// Collections dropdown panel: clean white card with subtle elevation.
const dropdownPanelStyles =
  "absolute top-full left-0 z-50 mt-2 w-64 rounded-xl border border-border " +
  "bg-surface p-2 shadow-[0_14px_34px_-12px_rgb(20_37_59/0.22)]";

const dropdownItemStyles =
  "flex min-h-11 items-center justify-between gap-3 rounded-control px-3 " +
  "text-sm font-medium text-foreground transition-colors duration-150 " +
  "hover:bg-store-band hover:text-store-action";

const dropdownCountStyles =
  "rounded-md bg-store-band px-2 py-0.5 text-xs font-semibold " +
  "text-muted-foreground tabular-nums";

const dropdownFooterStyles = "mt-1.5 border-t border-border pt-1.5";

/** Renders the store name in bold navy with the final word accented in the
    store's action colour (electric blue by default) for multi-word names,
    matching the Tech template identity while remaining one plain string for
    screen readers. */
function TechBrandWordmark({ name }: { name: string }) {
  const words = name.trim().split(/\s+/);
  if (words.length <= 1) {
    return <span className={brandTextStyles}>{name}</span>;
  }

  const lastWord = words[words.length - 1];
  const leadingWords = words.slice(0, -1).join(" ");

  return (
    <span className={brandTextStyles}>
      {leadingWords}{" "}
      <span className="text-store-action">{lastWord}</span>
    </span>
  );
}

export function TechHeader({
  store,
  categories,
  announcement,
  whatsAppHref,
}: TechHeaderProps) {
  const pathname = usePathname();
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const panelId = useId();
  const dropdownWrapperRef = useRef<HTMLLIElement>(null);
  const triggerButtonRef = useRef<HTMLButtonElement>(null);

  const [homeLink, shopLink, ...otherLinks] = storeMenuLinks(store);
  const collectionsCurrent = isCurrentLink(
    store,
    pathname,
    storeCollectionsHref(store),
  );

  const showAnnouncementBar =
    announcement !== undefined || whatsAppHref !== undefined;

  // Close the Collections menu when clicking outside or pressing Escape,
  // returning keyboard focus cleanly to the Collections button on Escape.
  useEffect(() => {
    if (!collectionsOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      const wrapper = dropdownWrapperRef.current;
      if (wrapper !== null && !wrapper.contains(event.target as Node)) {
        setCollectionsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setCollectionsOpen(false);
        triggerButtonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [collectionsOpen]);

  // Close the Collections dropdown when keyboard focus tabs past its last link.
  function handleDropdownBlur(event: FocusEvent<HTMLLIElement>) {
    const nextFocused = event.relatedTarget as Node | null;
    if (nextFocused === null || !event.currentTarget.contains(nextFocused)) {
      setCollectionsOpen(false);
    }
  }

  // Renders a top-level desktop navigation link with active underline state.
  function renderDesktopLink(link: { label: string; href: string }) {
    const isCurrent = isCurrentLink(store, pathname, link.href);
    const linkClasses = isCurrent
      ? `${navItemStyles} ${currentNavItemStyles}`
      : navItemStyles;

    return (
      <li key={link.href}>
        <Link
          href={link.href}
          aria-current={isCurrent ? "page" : undefined}
          className={linkClasses}
        >
          {link.label}
        </Link>
      </li>
    );
  }

  const collectionsButtonClasses = collectionsCurrent
    ? `${navItemStyles} ${currentNavItemStyles}`
    : navItemStyles;

  const chevronClasses = collectionsOpen
    ? "size-4 rotate-180 transition-transform duration-150"
    : "size-4 transition-transform duration-150";

  return (
    <header className={headerWrapperStyles}>
      {showAnnouncementBar && (
        <StoreAnnouncementBar
          message={announcement}
          whatsAppHref={whatsAppHref}
        />
      )}

      <div className={navBarStyles}>
        <StoreContainer>
          <div className={rowStyles}>
            {/* Left: Responsive mobile drawer trigger + vendor logo and name */}
            <div className={brandAreaStyles}>
              <StorePhoneMenu store={store} categories={categories} />

              <Link href={storefrontHref(store)} className={brandLinkStyles}>
                {store.logoSrc !== undefined ? (
                  <Avatar
                    name={store.name}
                    src={store.logoSrc}
                    size="md"
                    decorative
                  />
                ) : (
                  <span aria-hidden="true" className={fallbackMarkStyles}>
                    <Headphones className="size-5 text-store-action" />
                  </span>
                )}
                <TechBrandWordmark name={store.name} />
              </Link>
            </div>

            {/* Center: Desktop links (Home, Shop, Collections, About, Contact) */}
            <nav
              aria-label={`${store.name} main navigation`}
              className={desktopNavStyles}
            >
              <ul role="list" className={navListStyles}>
                {homeLink !== undefined && renderDesktopLink(homeLink)}
                {shopLink !== undefined && renderDesktopLink(shopLink)}

                {categories.length > 0 && (
                  <li
                    ref={dropdownWrapperRef}
                    className="relative"
                    onBlur={handleDropdownBlur}
                  >
                    <button
                      ref={triggerButtonRef}
                      type="button"
                      aria-expanded={collectionsOpen}
                      aria-controls={panelId}
                      onClick={() => setCollectionsOpen(!collectionsOpen)}
                      className={collectionsButtonClasses}
                    >
                      Collections
                      <ChevronDown
                        aria-hidden="true"
                        className={chevronClasses}
                      />
                    </button>

                    <div
                      id={panelId}
                      hidden={!collectionsOpen}
                      className={dropdownPanelStyles}
                    >
                      <ul role="list">
                        {categories.map((category) => (
                          <li key={category.slug}>
                            <Link
                              href={category.href}
                              onClick={() => setCollectionsOpen(false)}
                              className={dropdownItemStyles}
                            >
                              <span>{category.name}</span>
                              <span className={dropdownCountStyles}>
                                {category.productCount}
                                <span className="sr-only"> products</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>

                      {shopLink !== undefined && (
                        <div className={dropdownFooterStyles}>
                          <Link
                            href={shopLink.href}
                            onClick={() => setCollectionsOpen(false)}
                            className={dropdownItemStyles}
                          >
                            All electronics
                          </Link>
                        </div>
                      )}
                    </div>
                  </li>
                )}

                {otherLinks.map((link) => renderDesktopLink(link))}
              </ul>
            </nav>

            {/* Right: Search, Wishlist (with live count) and Cart (with live count) */}
            <StoreHeaderIcons store={store} />
          </div>
        </StoreContainer>
      </div>
    </header>
  );
}
