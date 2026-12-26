import type { ReactElement } from "react";
import { CircleUser, House, ShoppingBag, Store } from "lucide-react";
import { MobileNavigationItem } from "@/components/marketplace/MobileNavigationItem";

// The bar along the bottom of the screen on phones (4.26): a white 68px bar
// of four approved MobileNavigationItems (4.25), plus the phone's safe area
// under it.
//
// Server Component (MB4): links only. The page hides it on wide screens with
// className, e.g. "lg:hidden", where the header has the cart and account.

/** The four destinations (MB2). */
export type BottomNavigationItem = "home" | "businesses" | "cart" | "account";

type MobileBottomNavigationProps = {
  /** The page the shopper is on, shown in dark green. */
  activeItem?: BottomNavigationItem;
  /** Items in the cart, for the count on Cart. Defaults to 0. */
  cartCount?: number;
  onOpenBag?: () => void;
  destinations?: Partial<Record<BottomNavigationItem, string>>;
  /** For layout and visibility, e.g. "lg:hidden". */
  className?: string;
};

// The destinations (MB2). Businesses is the homepage's list of shops, as in
// the main navigation. Shoppers have no accounts of their own yet, so Account
// is the sign in page.
const items: {
  item: BottomNavigationItem;
  href: string;
  label: string;
  icon: ReactElement;
}[] = [
  { item: "home", href: "/marketplace", label: "Home", icon: <House /> },
  { item: "businesses", href: "/#featured-businesses", label: "Businesses", icon: <Store /> },
  { item: "cart", href: "/cart", label: "Cart", icon: <ShoppingBag /> },
  { item: "account", href: "/sign-in", label: "Account", icon: <CircleUser /> },
];

// ── Styles ───────────────────────────────────────────────────

// The bar (MB1): fixed to the bottom, full width, white with a 1px line on
// top. z-40 keeps it above the page but under the header's panels (z-50).
// The safe area padding keeps it clear of the iPhone home bar when the page
// draws edge to edge (MB3).
const barStyles =
  "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface " +
  "pb-[env(safe-area-inset-bottom)]";

// The items (MB1): 68px tall, sharing the width equally, 4px apart, 8px in
// from the sides.
const rowStyles = "mx-auto flex h-17 max-w-lg items-center gap-1 px-2";

// ── Component ────────────────────────────────────────────────

export function MobileBottomNavigation({
  activeItem,
  cartCount = 0,
  onOpenBag,
  destinations,
  className,
}: MobileBottomNavigationProps) {
  const barClasses = [barStyles, className].filter(Boolean).join(" ");

  return (
    <nav aria-label="Main" className={barClasses}>
      <div className={rowStyles}>
        {items.map((entry) => {
          // Only the cart shows a count.
          let count = 0;
          if (entry.item === "cart") {
            count = cartCount;
          }

          return (
            <MobileNavigationItem
              key={entry.item}
              href={destinations?.[entry.item] ?? entry.href}
              onClick={entry.item === "cart" ? onOpenBag : undefined}
              label={entry.item === "cart" && onOpenBag ? "Bag" : entry.label}
              icon={entry.icon}
              active={entry.item === activeItem}
              count={count}
            />
          );
        })}
      </div>
    </nav>
  );
}
