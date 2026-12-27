import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { marketplaceCategoryHref } from "@/lib/marketplace";
import type { HomeCategoryBox } from "@/lib/types";
import { categoryIcons } from "./categoryIcons";
import { HomeProductTile } from "./HomeProductTile";

// Four categories, each a box with four of its products (17.30).
//
// Phones: one row to swipe, with the next box showing at the edge. From
// 640px: two in a row. From 1024px: all four.

// ── Styles ───────────────────────────────────────────────────

// The row runs to the edges of a phone's screen (-mx-4 px-4, the page's own
// side space), so boxes slide away under the edge and not before it.
const rowStyles =
  "-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 " +
  "sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 xl:gap-4";

const boxStyles =
  "flex w-[82%] shrink-0 snap-start flex-col rounded-2xl bg-sand p-4 text-foreground sm:w-auto xl:p-5";

const headingStyles =
  "flex items-center gap-2 font-heading text-lg leading-tight font-extrabold tracking-[-0.02em] text-forest";

// Two equal rows that fill the box, so photos and links line up from box to
// box when some names take two lines.
const productsStyles = "mt-3.5 grid flex-1 auto-rows-fr grid-cols-2 gap-x-3 gap-y-3.5";

const linkStyles =
  "mt-2 -mb-2 inline-flex min-h-11 items-center gap-1.5 self-start rounded-sm " +
  "text-[13px] font-bold text-forest hover:underline hover:underline-offset-4";

const photoSizes = "(min-width: 1024px) 130px, (min-width: 640px) 22vw, 38vw";

export function MarketplaceCategoryBoxes({ boxes }: { boxes: HomeCategoryBox[] }) {
  return (
    <ul className={rowStyles}>
      {boxes.map(({ category, products }) => {
        const CategoryIcon = categoryIcons[category];
        return (
          <li key={category} className={boxStyles}>
            <h2 className={headingStyles}>
              <CategoryIcon aria-hidden="true" className="size-5 shrink-0" /> {category}
            </h2>
            <ul className={productsStyles}>
              {products.map((product) => (
                <li key={product.id} className="min-w-0">
                  <HomeProductTile product={product} sizes={photoSizes} />
                </li>
              ))}
            </ul>
            <Link href={marketplaceCategoryHref(category)} className={linkStyles}>
              Shop all {category} <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
