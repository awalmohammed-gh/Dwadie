"use client";

import { useEffect, useId, useRef, useState, type FocusEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { mostInPlainMenu, severalKinds } from "@/lib/store-kinds";
import { isCategoryPage, storeCollectionsHref, storeShopHref } from "@/lib/store-website";
import type {
  StoreCategoryLink,
  StorefrontStore,
  StoreKind,
  StoreTemplateId,
} from "@/lib/types";

// The button in a store's menu that opens its categories, from 1024px (17.38):
//
//   a few categories   a small list under the button
//   more than that,    a panel as wide as the page, with a column for each
//   or several kinds   kind, so twenty categories stay easy to read
//
// It is a plain disclosure (a button that shows and hides links). It closes
// with Esc, a press elsewhere, moving focus away, or choosing a link.
//
// The wide panel hangs from the nearest positioned parent, so the header or the
// menu bar around this must be positioned (sticky or relative).
//
// Client Component: it remembers whether it is open, and reads the address.

type StoreCategoriesMenuProps = {
  store: StorefrontStore;
  categories: StoreCategoryLink[];
  templateId: StoreTemplateId;
  /** The button's word, e.g. "Collections". */
  label: string;
  /** The look of the template's menu links, and of the current one. */
  buttonStyles: string;
  currentStyles: string;
};

const mostInColumn = 6;

// ── Styles ───────────────────────────────────────────────────

const chevronStyles = "size-4 transition-transform duration-150";

const smallPanelStyles =
  "absolute top-full left-0 z-50 mt-1.5 w-60 border border-border bg-surface p-2 " +
  "shadow-[0_14px_34px_-12px_rgb(23_34_30/0.24)]";
const smallLinkStyles =
  "flex min-h-11 items-center justify-between gap-3 px-3 text-sm text-foreground " +
  "transition-colors duration-150";
const smallFooterStyles = "mt-1.5 border-t border-border pt-1.5";

// Under the header, across the page. A very long one scrolls inside itself.
const widePanelStyles =
  "absolute inset-x-0 top-full z-50 max-h-[75vh] overflow-y-auto border-b border-border " +
  "bg-surface shadow-[0_24px_40px_-24px_rgb(23_34_30/0.35)]";
const columnsStyles =
  "grid grid-cols-[repeat(auto-fill,minmax(12.5rem,1fr))] gap-x-8 gap-y-8 pt-8 pb-7";
const plainColumnsStyles = "grid grid-cols-4 gap-x-8 pt-6 pb-5";
const kindNameStyles =
  "inline-flex min-h-9 items-center font-heading text-[17px] leading-tight font-semibold " +
  "underline-offset-4 hover:underline";
const wideLinkStyles =
  "flex min-h-9 items-center text-[15px] leading-5 text-foreground/85 underline-offset-4 " +
  "hover:text-foreground hover:underline";
const wideFooterStyles = "flex flex-wrap gap-x-8 border-t border-border py-2.5";
const wideFooterLinkStyles =
  "group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline-offset-4 " +
  "hover:underline";
const arrowStyles = "size-4 transition-transform duration-150 group-hover:translate-x-0.5";

type MenuLook = {
  /** The small panel's corners, and its links' corners and hover. */
  panel: string;
  link: string;
  /** The colour of kinds and other strong links. */
  strong: string;
};

const looks: Record<StoreTemplateId, MenuLook> = {
  tech: {
    panel: "rounded-xl",
    link: "rounded-control hover:bg-store-band hover:text-store-action",
    strong: "text-store-action",
  },
  boutique: {
    panel: "rounded-lg",
    link: "rounded-md hover:bg-store-page hover:text-store-action",
    strong: "text-store-action",
  },
  fresh: {
    panel: "rounded-xl",
    link: "rounded-lg font-medium hover:bg-store-band hover:text-store-primary",
    strong: "text-store-primary",
  },
  beauty: {
    panel: "rounded-xl",
    link: "rounded-control hover:bg-store-band hover:text-store-primary",
    strong: "text-store-primary",
  },
  fragrance: {
    panel: "rounded-control",
    link: "rounded-control hover:bg-store-band hover:text-store-primary",
    strong: "text-store-primary",
  },
  artisan: {
    panel: "rounded-xl",
    link: "rounded-control hover:bg-muted",
    strong: "text-store-primary",
  },
};

export function StoreCategoriesMenu({
  store,
  categories,
  templateId,
  label,
  buttonStyles,
  currentStyles,
}: StoreCategoriesMenuProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const look = looks[templateId];
  const kinds = severalKinds(store, categories);
  const isWide = kinds.length > 0 || categories.length > mostInPlainMenu;
  const isCurrent = isCategoryPage(store, pathname);

  // While it is open, a press outside it or Esc closes it. Esc puts the
  // keyboard back on the button, so the shopper isn't lost.
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Tab past the last link closes it.
  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsOpen(false);
    }
  }

  function close() {
    setIsOpen(false);
  }

  return (
    <div ref={wrapperRef} onBlur={handleBlur} className={isWide ? undefined : "relative"}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen(!isOpen)}
        className={isCurrent ? `${buttonStyles} ${currentStyles}` : buttonStyles}
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          className={isOpen ? `${chevronStyles} rotate-180` : chevronStyles}
        />
      </button>

      <div
        id={panelId}
        hidden={!isOpen}
        className={isWide ? widePanelStyles : `${smallPanelStyles} ${look.panel}`}
      >
        {isWide ? (
          <WidePanel
            store={store}
            categories={categories}
            kinds={kinds}
            look={look}
            onChoose={close}
          />
        ) : (
          <SmallPanel store={store} categories={categories} look={look} onChoose={close} />
        )}
      </div>
    </div>
  );
}

type PanelProps = {
  store: StorefrontStore;
  categories: StoreCategoryLink[];
  look: MenuLook;
  /** A link was chosen. */
  onChoose: () => void;
};

function SmallPanel({ store, categories, look, onChoose }: PanelProps) {
  const linkStyles = `${smallLinkStyles} ${look.link}`;

  return (
    <>
      <ul role="list">
        {categories.map(({ slug, href, name, productCount }) => (
          <li key={slug}>
            <Link href={href} onClick={onChoose} className={linkStyles}>
              {name}
              <span className="text-[13px] text-muted-foreground tabular-nums">
                {productCount}
                <span className="sr-only"> products</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className={smallFooterStyles}>
        <Link href={storeShopHref(store)} onClick={onChoose} className={linkStyles}>
          Shop all
        </Link>
      </div>
    </>
  );
}

function WidePanel({ store, categories, kinds, look, onChoose }: PanelProps & { kinds: StoreKind[] }) {
  const footerLinks = [
    { label: `All categories (${categories.length})`, href: storeCollectionsHref(store) },
    { label: "Shop all products", href: storeShopHref(store) },
  ];

  function renderCategory({ slug, href, name }: StoreCategoryLink) {
    return (
      <li key={slug}>
        <Link href={href} onClick={onChoose} className={wideLinkStyles}>
          {name}
        </Link>
      </li>
    );
  }

  return (
    <StoreContainer>
      {kinds.length === 0 ? (
        <ul role="list" className={plainColumnsStyles}>
          {categories.map(renderCategory)}
        </ul>
      ) : (
        <ul role="list" className={columnsStyles}>
          {kinds.map((kind) => (
            <li key={kind.slug}>
              <Link
                href={kind.href}
                onClick={onChoose}
                className={`${kindNameStyles} ${look.strong}`}
              >
                {kind.name}
              </Link>
              <ul role="list" className="mt-1">
                {kind.categories.slice(0, mostInColumn).map(renderCategory)}
                {kind.categories.length > mostInColumn && (
                  <li>
                    <Link
                      href={`${storeCollectionsHref(store)}#${kind.slug}`}
                      onClick={onChoose}
                      className={`${wideLinkStyles} font-semibold`}
                    >
                      All {kind.categories.length} categories
                    </Link>
                  </li>
                )}
              </ul>
            </li>
          ))}
        </ul>
      )}

      <div className={wideFooterStyles}>
        {footerLinks.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            onClick={onChoose}
            className={`${wideFooterLinkStyles} ${look.strong}`}
          >
            {label}
            <ArrowRight aria-hidden="true" className={arrowStyles} />
          </Link>
        ))}
      </div>
    </StoreContainer>
  );
}
