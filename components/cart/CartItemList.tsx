import type { ReactNode } from "react";
import Link from "next/link";
import { StoreAvatar } from "@/components/store-website/StoreAvatar";

// The items in one business's cart (11.10): a white card that first says
// whose cart it is (the store's logo and name, and how many items), then
// lists the items (11.9) with a light line between them.
//
// The store's name stays visible above the items so the shopper always
// knows which business this order goes to (CA1).
//
// Server Component: no state.

type CartItemListProps = {
  /** The store's address part, e.g. "amasfashion". */
  storeSlug: string;
  /** The store's name, e.g. "Ama's Fashion". */
  storeName: string;
  /** The store's logo. Leave out to show its initials. */
  storeLogoSrc?: string;
  /** The store's home page. */
  storeHref: string;
  /** How many things are in the cart, counting quantities. */
  itemCount: number;
  /** The CartItem rows. */
  children: ReactNode;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// A white card with a light edge and 16px corners; 16px inside on the
// sides, 24px from 640px. The rows bring their own space above and below.
const cardStyles = "rounded-2xl border border-border bg-surface px-4 sm:px-6";

// Whose cart: the logo, the name and the count on one line, a light line
// under it.
const headerStyles = "flex items-center gap-3 border-b border-border py-4";

// The store's name: 16px semibold, a link back to the store, ending with
// dots if it is too long.
const storeNameStyles =
  "min-w-0 flex-1 truncate font-heading text-base font-semibold text-foreground";
const storeLinkStyles = "rounded-sm hover:underline hover:underline-offset-4";

// The count: 13px grey on the right.
const countStyles = "shrink-0 text-[13px] text-muted-foreground";

// The rows, with a light line between them.
const listStyles = "divide-y divide-border";

/** "1 item" or "3 items". */
function itemCountText(count: number): string {
  if (count === 1) {
    return "1 item";
  }
  return `${count} items`;
}

export function CartItemList({
  storeSlug,
  storeName,
  storeLogoSrc,
  storeHref,
  itemCount,
  children,
  className,
}: CartItemListProps) {
  let cardClasses = cardStyles;
  if (className !== undefined) {
    cardClasses = `${cardStyles} ${className}`;
  }

  return (
    <div className={cardClasses}>
      <div className={headerStyles}>
        <StoreAvatar
          storeSlug={storeSlug}
          name={storeName}
          logoSrc={storeLogoSrc}
          size="sm"
        />
        <h2 className={storeNameStyles}>
          <span className="sr-only">Items from </span>
          <Link href={storeHref} className={storeLinkStyles}>
            {storeName}
          </Link>
        </h2>
        <p className={countStyles}>{itemCountText(itemCount)}</p>
      </div>

      <ul role="list" aria-label={`Items from ${storeName}`} className={listStyles}>
        {children}
      </ul>
    </div>
  );
}
