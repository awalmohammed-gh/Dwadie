"use client";

import { useId, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, ChevronsUpDown } from "lucide-react";
import { samePageOfShop } from "@/lib/dashboard";
import { storeInitials } from "@/lib/store-initials";
import type { SampleShop } from "@/lib/types";

// The list of sample shops, opened by the arrows beside the shop's name
// (18.5). Choosing one opens the same page of that shop's dashboard.
//
// FOR CHECKING ONLY: a real vendor sees only their own shop, so this goes when
// the backend knows who is signed in.
//
// Client Component: it reads the page's address, and closes the list once a
// shop is chosen. Opening it, and closing it with Esc or a press outside, is
// the browser's own Popover API. The rows are links, so the website editor can
// ask about unsaved changes first.

type ShopMenuProps = {
  shops: SampleShop[];
  /** The shop whose dashboard is open. */
  currentSlug: string;
};

// ── Styles ───────────────────────────────────────────────────

// A 40px square with up and down arrows, pressed over a 44px area.
const buttonStyles =
  "relative inline-flex size-10 shrink-0 items-center justify-center rounded-lg " +
  "text-muted-foreground transition-colors duration-150 after:absolute after:-inset-0.5 " +
  "hover:bg-muted hover:text-foreground";

// White, 288px wide, and scrolling when the screen is short.
const panelBox =
  "max-h-[min(36rem,calc(100dvh-5.5rem))] w-72 max-w-[calc(100vw-2rem)] overflow-y-auto " +
  "overscroll-contain rounded-xl border border-border bg-surface p-1.5 text-foreground " +
  "shadow-[0_8px_24px_rgb(23_34_30/0.12)]";

// Under the button, starting at its left or right edge, whichever has room.
// Browsers without CSS anchor positioning show it in the middle of the screen.
const panelPlacement =
  "supports-[anchor-name:--a]:inset-auto supports-[anchor-name:--a]:mx-0 " +
  "supports-[anchor-name:--a]:my-1 " +
  "supports-[anchor-name:--a]:[position-area:block-end_span-inline-end] " +
  "supports-[anchor-name:--a]:[position-try-fallbacks:flip-inline]";

const panelFade =
  "opacity-0 open:opacity-100 starting:open:opacity-0 " +
  "transition-[opacity,display,overlay] duration-100 transition-discrete";

const headingStyles = "px-2.5 pt-2 font-heading text-sm font-bold text-foreground";
const noteStyles = "px-2.5 pt-0.5 pb-2.5 text-[13px] leading-5 text-muted-foreground";

// Each shop: its picture, then its name over what it sells.
const rowBase =
  "flex min-h-12 items-center gap-2.5 rounded-lg px-2.5 py-1.5 transition-colors duration-150 " +
  "focus-visible:-outline-offset-2";
const currentRow = "bg-primary-soft";
const otherRow = "hover:bg-muted";

const pictureStyles =
  "flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full border " +
  "border-border bg-surface text-[11px] font-semibold text-primary";
const nameStyles = "block truncate text-sm font-semibold text-foreground";
const categoryStyles = "block truncate text-xs text-muted-foreground";

export function ShopMenu({ shops, currentSlug }: ShopMenuProps) {
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);

  // Links the panel's place to the button (CSS anchor positioning).
  const id = useId();
  const panelId = `${id}-shops`;
  const headingId = `${id}-heading`;
  const anchorName = `--shop-menu-${id}`;

  return (
    <>
      <button
        type="button"
        aria-label="Switch shop"
        popoverTarget={panelId}
        style={{ anchorName }}
        className={buttonStyles}
      >
        <ChevronsUpDown aria-hidden="true" className="size-4.5" />
      </button>

      <div
        ref={panelRef}
        id={panelId}
        popover="auto"
        role="group"
        aria-labelledby={headingId}
        style={{ positionAnchor: anchorName }}
        className={`${panelBox} ${panelPlacement} ${panelFade}`}
      >
        <p id={headingId} className={headingStyles}>
          Sample shops
        </p>
        <p className={noteStyles}>For checking only. A real vendor sees only their own shop.</p>

        <ul role="list">
          {shops.map((shop) => {
            const isCurrent = shop.slug === currentSlug;
            return (
              <li key={shop.slug}>
                <Link
                  href={samePageOfShop(pathname, shop.slug)}
                  aria-current={isCurrent ? "true" : undefined}
                  onClick={() => panelRef.current?.hidePopover()}
                  className={`${rowBase} ${isCurrent ? currentRow : otherRow}`}
                >
                  <ShopPicture shop={shop} />
                  <span className="min-w-0 flex-1">
                    <span className={nameStyles}>{shop.name}</span>
                    <span className={categoryStyles}>{shop.category}</span>
                  </span>
                  {isCurrent && <Check aria-hidden="true" className="size-4 shrink-0 text-primary" />}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

/** The shop's logo, or its initials. Decorative: its name is beside it. */
function ShopPicture({ shop }: { shop: SampleShop }) {
  return (
    <span aria-hidden="true" className={pictureStyles}>
      {shop.logoSrc === undefined ? (
        storeInitials(shop.name)
      ) : (
        // A 32px picture the vendor may have uploaded, so it is not resized here.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={shop.logoSrc} alt="" className="size-full object-cover" />
      )}
    </span>
  );
}
