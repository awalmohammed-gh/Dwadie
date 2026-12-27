import Link from "next/link";
import { ArrowRight, LayoutGrid } from "lucide-react";

// The last tile of a homepage's categories, when the shop has more than the
// row shows (17.38): it leads to the page with all of them.
//
// Server Component: no client state.

type StoreAllCategoriesTileProps = {
  href: string;
  /** How many categories the shop has. */
  count: number;
  /** The shape of the template's own tiles: height, corners and padding. */
  className: string;
};

const tileStyles =
  "group flex h-full flex-col justify-between gap-4 bg-store-primary text-surface " +
  "transition-colors duration-150 hover:bg-store-primary-hover";
const nameStyles =
  "flex items-center justify-between gap-2 font-heading text-base leading-tight font-semibold " +
  "lg:text-xl";
const arrowStyles =
  "size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5";

export function StoreAllCategoriesTile({ href, count, className }: StoreAllCategoriesTileProps) {
  return (
    <Link href={href} className={`${tileStyles} ${className}`}>
      <LayoutGrid aria-hidden="true" strokeWidth={1.75} className="size-6 lg:size-7" />
      <span>
        <span className={nameStyles}>
          All categories
          <ArrowRight aria-hidden="true" className={arrowStyles} />
        </span>
        <span className="mt-0.5 block text-sm text-surface/85">{count} in this shop</span>
      </span>
    </Link>
  );
}
