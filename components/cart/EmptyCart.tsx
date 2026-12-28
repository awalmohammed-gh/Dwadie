import { ShoppingBag } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";

// What the cart page shows with nothing in it (11.22): a shopping bag in a
// pale circle, a 24px heading, one grey sentence and a "Continue shopping"
// button back to the store.
//
// Like the approved EmptyState (2.15) but with the larger 24px heading the
// brief asks for, so it is its own small part (CU5).
//
// Server Component: no state.

type EmptyCartProps = {
  /** The store's name, e.g. "Ama's Fashion". */
  storeName: string;
  /** The store's home page, where "Continue shopping" goes. */
  storeHref: string;
  /** What the store calls it: "bag" in a Boutique store (17.56). */
  place?: "cart" | "bag";
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// A centred column with 48px above and below, 64px from 768px.
const wrapperStyles = "flex flex-col items-center px-6 py-12 text-center md:py-16";

// An 80px pale grey circle with a 40px dark green bag in it.
const iconCircleStyles =
  "flex size-20 items-center justify-center rounded-full bg-muted text-primary";
const iconStyles = "size-10";

// 24px semibold heading, 20px under the circle.
const headingStyles = "mt-5 font-heading text-2xl font-semibold text-foreground";

// 14px grey sentence, at most 360px wide.
const textStyles = "mt-2 max-w-90 text-sm text-muted-foreground";

// 24px above the button.
const actionStyles = "mt-6";

export function EmptyCart({
  storeName,
  storeHref,
  place = "cart",
  className,
}: EmptyCartProps) {
  let wrapperClasses = wrapperStyles;
  if (className !== undefined) {
    wrapperClasses = `${wrapperStyles} ${className}`;
  }

  return (
    <div className={wrapperClasses}>
      <div aria-hidden="true" className={iconCircleStyles}>
        <ShoppingBag className={iconStyles} />
      </div>
      <h2 className={headingStyles}>Your {place} is empty</h2>
      <p className={textStyles}>
        Products you add from {storeName} will show here, ready to send as one
        order on WhatsApp.
      </p>
      <ButtonLink href={storeHref} className={actionStyles}>
        Continue shopping
      </ButtonLink>
    </div>
  );
}
