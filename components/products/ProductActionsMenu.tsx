"use client";

import {
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type ToggleEvent,
} from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Copy,
  Ellipsis,
  ExternalLink,
  EyeOff,
  Pencil,
  Trash2,
} from "lucide-react";
import {
  useDashboardHref,
  useVendorDashboard,
} from "@/components/dashboard/VendorDashboardProvider";
import { publicProductHref } from "@/lib/product-list";
import type { ProductListActions, VendorProduct } from "@/lib/types";

// One product's menu (8.11): edit, view, copy, publish and delete.

type ProductActionsMenuProps = {
  product: VendorProduct;
  actions: ProductListActions;
};

const panelPlacement =
  "supports-[anchor-name:--a]:inset-auto supports-[anchor-name:--a]:mx-0 " +
  "supports-[anchor-name:--a]:my-1 " +
  "supports-[anchor-name:--a]:[position-area:block-end_span-inline-start] " +
  "supports-[anchor-name:--a]:[position-try-fallbacks:flip-block]";

const rowBase =
  "flex h-10 w-full items-center gap-2.5 rounded-lg px-3 text-left text-sm text-foreground " +
  "transition-colors hover:bg-muted focus-visible:-outline-offset-2 [&_svg]:size-4 [&_svg]:shrink-0";

export function ProductActionsMenu({
  product,
  actions,
}: ProductActionsMenuProps) {
  const id = useId();
  const triggerId = `${id}-trigger`;
  const panelId = `${id}-panel`;
  const anchorName = `--prod-actions-${id}`;

  const panelRef = useRef<HTMLDivElement>(null);
  const focusOnOpen = useRef<"first" | "last">("first");
  const [isOpen, setIsOpen] = useState(false);

  const { business, products: builtProducts } = useVendorDashboard();
  const dashboardHref = useDashboardHref();
  const publicHref = publicProductHref(business.storeSlug, builtProducts, product);
  const isPublished = product.status === "published";

  function getMenuItems(): HTMLElement[] {
    const panel = panelRef.current;
    if (panel === null) return [];
    return Array.from(
      panel.querySelectorAll<HTMLElement>('[role="menuitem"]:not(:disabled)'),
    );
  }

  function closeMenu() {
    const panel = panelRef.current;
    if (panel !== null && panel.matches(":popover-open")) {
      panel.hidePopover();
    }
  }

  function handleToggle(event: ToggleEvent<HTMLDivElement>) {
    const opened = event.newState === "open";
    setIsOpen(opened);
    if (opened) {
      const items = getMenuItems();
      if (focusOnOpen.current === "last") {
        items[items.length - 1]?.focus();
      } else {
        items[0]?.focus();
      }
      focusOnOpen.current = "first";
    }
  }

  function handleTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const which = event.key === "ArrowUp" ? "last" : "first";
    const panel = panelRef.current;
    if (panel === null) return;
    if (panel.matches(":popover-open")) {
      const items = getMenuItems();
      (which === "last" ? items[items.length - 1] : items[0])?.focus();
    } else {
      focusOnOpen.current = which;
      panel.showPopover();
    }
  }

  function handlePanelKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const items = getMenuItems();
    if (items.length === 0) return;

    if (event.key === "Tab") {
      closeMenu();
      return;
    }

    const current = items.findIndex((el) => el === document.activeElement);
    let next = -1;

    if (event.key === "ArrowDown") {
      next = (current + 1 + items.length) % items.length;
    } else if (event.key === "ArrowUp") {
      const start = current === -1 ? 0 : current;
      next = (start - 1 + items.length) % items.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = items.length - 1;
    } else if (
      event.key === " " &&
      document.activeElement instanceof HTMLAnchorElement
    ) {
      event.preventDefault();
      document.activeElement.click();
      return;
    }

    if (next !== -1) {
      event.preventDefault();
      items[next]?.focus();
    }
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    const panel = panelRef.current;
    const nextFocused = event.relatedTarget;
    if (panel === null || nextFocused === null) return;
    if (nextFocused instanceof Node && panel.contains(nextFocused)) return;
    if (nextFocused instanceof HTMLElement && nextFocused.id === triggerId) {
      return;
    }
    closeMenu();
  }

  return (
    <div className="inline-block">
      {/* 36px trigger button */}
      <button
        type="button"
        id={triggerId}
        popoverTarget={panelId}
        aria-label={`Actions for ${product.name}`}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={panelId}
        style={{ anchorName }}
        onKeyDown={handleTriggerKeyDown}
        className="inline-flex size-10 items-center justify-center rounded-lg border border-transparent text-muted-foreground transition-colors hover:border-border hover:bg-muted hover:text-foreground"
      >
        <Ellipsis aria-hidden="true" className="size-4.5" />
      </button>

      <div
        ref={panelRef}
        id={panelId}
        popover="auto"
        role="menu"
        aria-labelledby={triggerId}
        onToggle={handleToggle}
        onKeyDown={handlePanelKeyDown}
        onBlur={handleBlur}
        style={{ positionAnchor: anchorName }}
        className={`min-w-45 rounded-xl border border-border bg-surface p-1 text-foreground opacity-0 shadow-[0_8px_24px_rgb(23_34_30/0.12)] transition-[opacity,display,overlay] duration-100 transition-discrete open:opacity-100 starting:open:opacity-0 ${panelPlacement}`}
      >
        <Link
          href={dashboardHref(`/products/${product.id}/edit`)}
          role="menuitem"
          tabIndex={-1}
          onClick={closeMenu}
          className={`${rowBase} [&_svg]:text-muted-foreground`}
        >
          <Pencil aria-hidden="true" />
          <span>Edit product</span>
        </Link>

        {publicHref !== undefined && (
          <a
            href={publicHref}
            target="_blank"
            rel="noopener"
            role="menuitem"
            tabIndex={-1}
            onClick={closeMenu}
            className={`${rowBase} [&_svg]:text-muted-foreground`}
          >
            <ExternalLink aria-hidden="true" />
            <span>
              {product.soldIn === "marketplace" ? "View on marketplace" : "View in shop"}
              <span className="sr-only"> (opens in a new tab)</span>
            </span>
          </a>
        )}

        <button
          type="button"
          role="menuitem"
          tabIndex={-1}
          onClick={() => {
            closeMenu();
            actions.onCopy(product);
          }}
          className={`${rowBase} [&_svg]:text-muted-foreground`}
        >
          <Copy aria-hidden="true" />
          <span>Make a copy</span>
        </button>

        <button
          type="button"
          role="menuitem"
          tabIndex={-1}
          onClick={() => {
            closeMenu();
            actions.onTogglePublish(product);
          }}
          className={`${rowBase} [&_svg]:text-muted-foreground`}
        >
          {isPublished ? <EyeOff aria-hidden="true" /> : <CheckCircle2 aria-hidden="true" />}
          <span>{isPublished ? "Unpublish" : "Publish"}</span>
        </button>

        <div role="separator" className="my-1 h-px bg-border" />
        <button
          type="button"
          role="menuitem"
          tabIndex={-1}
          onClick={() => {
            closeMenu();
            actions.onDelete(product);
          }}
          className={`${rowBase} text-error-hover hover:bg-error-soft [&_svg]:text-error-hover`}
        >
          <Trash2 aria-hidden="true" />
          <span>Delete</span>
        </button>
      </div>
    </div>
  );
}
