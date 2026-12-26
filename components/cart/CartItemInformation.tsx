import Link from "next/link";
import { formatCedis } from "@/lib/format-price";

// What a cart item is (11.5), in three short lines, most important first:
//
//   Ankara Dress       15px semibold, a link back to the product's page
//   Size: M            13px grey, only when the product has an option
//   GH₵248.00 each        13px grey, the price of one
//
// Server Component: no state.

type CartItemInformationProps = {
  /** The product's name. */
  name: string;
  /** The product's page. Leave out when it is no longer in the store: the
      name then shows as plain text. */
  href?: string;
  /** The chosen option in words, e.g. "Size: M". Empty for none. */
  optionText: string;
  /** The price of one, in cedis. */
  unitPrice: number;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The name: 15px semibold, at most 2 lines with dots after.
const nameStyles = "line-clamp-2 text-[15px] font-semibold leading-snug text-foreground";

// The name's link: underlined on hover, with small corners for the focus
// outline.
const nameLinkStyles = "rounded-sm hover:underline hover:underline-offset-4";

// The option and the price: 13px grey, 2px under the line above.
const detailStyles = "mt-0.5 text-[13px] text-muted-foreground";

export function CartItemInformation({
  name,
  href,
  optionText,
  unitPrice,
  className,
}: CartItemInformationProps) {
  return (
    <div className={className}>
      <p className={nameStyles}>
        {href !== undefined ? (
          <Link href={href} className={nameLinkStyles}>
            {name}
          </Link>
        ) : (
          name
        )}
      </p>
      {optionText !== "" && <p className={detailStyles}>{optionText}</p>}
      <p className={detailStyles}>{formatCedis(unitPrice)} each</p>
    </div>
  );
}
