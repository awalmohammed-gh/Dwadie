import Link from "next/link";
import { ShoppingBag } from "lucide-react";

// The marketplace header's cart (4.4): a 24px shopping bag in a 44px tap
// area, with a small dark green count of the items in the cart.
//
// A link, not a button (CI4): it takes you to the cart. The cart page
// doesn't exist yet, so /cart shows "page not found" for now.
//
// Server Component (CI5): no state. The count is passed in; keeping the cart
// comes later.

type CartIconProps = {
  /** Items in the cart. Whole numbers; below 1 counts as empty. Defaults to 0. */
  count?: number;
  /** Where the link goes. Defaults to /cart. */
  href?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// Above this, the count shows "99+" so it never gets wide (CI3).
const largestShownCount = 99;

// ── Styles ───────────────────────────────────────────────────

// 44px tap area with 10px corners, the same shape as the approved IconButton.
// Grey on hover and while pressed; the global green outline on keyboard focus.
// relative → the count is placed against this box.
const linkStyles =
  "relative inline-flex size-11 shrink-0 items-center justify-center rounded-control " +
  "text-foreground transition-colors duration-150 hover:bg-muted active:bg-muted";

// 24px shopping bag (CI1).
const iconStyles = "size-6";

// The count (CI2): an 18px dark green circle at the bag's top right corner,
// 2px in from the tap area's edges, with white 11px semibold numbers.
//   min-w-4.5 px-1 → a circle for one digit, a short pill for "12" or "99+"
//   tabular-nums   → every digit the same width, so the pill doesn't jiggle
//   ring-2         → a 2px white ring separating it from the bag
const countStyles =
  "absolute right-0.5 top-0.5 flex h-4.5 min-w-4.5 items-center justify-center " +
  "rounded-full bg-primary px-1 text-[11px] font-semibold leading-none text-surface " +
  "tabular-nums ring-2 ring-surface";

// What screen readers hear (CI4): "Cart, empty", "Cart, 1 item",
// "Cart, 3 items". Always the real number, even above 99.
function cartLabel(count: number): string {
  if (count < 1) {
    return "Cart, empty";
  }
  if (count === 1) {
    return "Cart, 1 item";
  }
  return `Cart, ${count} items`;
}

// What the count shows: the number, or "99+" above 99 (CI3).
function countText(count: number): string {
  if (count > largestShownCount) {
    return `${largestShownCount}+`;
  }
  return String(count);
}

export function CartIcon({ count = 0, href = "/cart", className }: CartIconProps) {
  const hasItems = count >= 1;

  // The label names the link, so the bag and the count are hidden from
  // screen readers and the number isn't read twice.
  return (
    <Link
      href={href}
      aria-label={cartLabel(count)}
      className={[linkStyles, className].filter(Boolean).join(" ")}
    >
      <ShoppingBag aria-hidden="true" className={iconStyles} />
      {hasItems && (
        <span aria-hidden="true" className={countStyles}>
          {countText(count)}
        </span>
      )}
    </Link>
  );
}
