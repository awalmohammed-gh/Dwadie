import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreAllCategoriesTile } from "@/components/store-website/StoreAllCategoriesTile";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StoreSectionHeader } from "@/components/store-website/StoreSectionHeader";
import {
  sectionContentSpacing,
  sectionSpacing,
} from "@/components/store-website/storeWebsiteStyles";
import type { StoreCategoryLink } from "@/lib/types";

// The store's chosen categories on its homepage (16.17, 16.48): a wide
// photo tile for each, the category's name in white on a dark fade at the
// bottom of the photo, with an arrow. Each tile opens its category page.
// "View all" leads to the shop.
//
// The number of columns follows the number of tiles, so a row is never
// left with an empty space:
//   1 tile    one wide tile
//   2 tiles   two across from 640px
//   3 tiles   three across from 768px
//   4 tiles   two across from 640px, four from 1024px
//
// Server Component: no state.

type StoreFeaturedCategoriesProps = {
  heading: string;
  categories: StoreCategoryLink[];
  /** How many categories the shop has, when more than these: a last tile
      leads to all of them (categoryTiles). */
  allCount?: number;
  /** The page with every category. */
  allHref: string;
};

// ── Styles ───────────────────────────────────────────────────

// One column on phones; 16px gaps, 24px from 1024px.
const gridStyles = "grid grid-cols-1 gap-4 lg:gap-6";

// The columns for each number of tiles (see the note at the top).
const columnsByCount: Record<number, string> = {
  1: "",
  2: "sm:grid-cols-2",
  3: "md:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

// The most tiles shown.

// Each tile: a 3 to 2 photo with 12px corners, the whole tile one link.
// The deeper cream shows while the photo loads or when there is none.
const tileStyles =
  "group relative isolate flex aspect-[3/2] items-end overflow-hidden rounded-xl " +
  "bg-store-band";

// The photo grows a little on hover.
const photoStyles =
  "-z-20 object-cover transition-transform duration-300 group-hover:scale-105";

// A dark fade over the bottom of the photo, so the white name is readable
// on any photo, even a white one: the dark text colour at 90% at the
// bottom and still 80% at 30% up (behind the name, which keeps white at
// 4.5 to 1 or more), then clear by three quarters up.
const fadeStyles =
  "absolute inset-0 -z-10 bg-linear-to-t from-foreground/90 via-foreground/80 " +
  "via-30% to-transparent to-75%";

// The name and arrow: white, 20px semibold serif (22px from 1024px), 20px
// in from the bottom and sides.
const labelStyles =
  "flex w-full items-center justify-between gap-3 p-5 font-heading text-xl " +
  "font-semibold text-surface lg:text-[22px]";

// The arrow moves 4px right on hover.
const arrowStyles =
  "size-5 shrink-0 transition-transform duration-150 group-hover:translate-x-1";

export function StoreFeaturedCategories({
  heading,
  categories,
  allCount,
  allHref,
}: StoreFeaturedCategoriesProps) {
  if (categories.length === 0) {
    return null;
  }

  const tileCount = categories.length + (allCount === undefined ? 0 : 1);
  const gridClasses = `${gridStyles} ${columnsByCount[tileCount] ?? ""} ${sectionContentSpacing}`;

  // A single tile would be very tall at full width: 3 to 1 from 640px.
  let tileClasses = tileStyles;
  if (tileCount === 1) {
    tileClasses = `${tileStyles} sm:aspect-[3/1]`;
  }

  return (
    <section aria-labelledby="store-categories-heading" className={sectionSpacing}>
      <StoreContainer>
        <StoreSectionHeader
          id="store-categories-heading"
          title={heading}
          link={{ label: "View all", href: allHref }}
        />

        <ul role="list" className={gridClasses}>
          {categories.map((category) => (
            <li key={category.slug}>
              <Link href={category.href} className={tileClasses}>
                {category.imageSrc !== undefined && (
                  <Image
                    src={category.imageSrc}
                    alt=""
                    fill
                    sizes="(min-width: 1320px) 420px, (min-width: 768px) 33vw, 100vw"
                    className={photoStyles}
                  />
                )}
                <div aria-hidden="true" className={fadeStyles} />
                <span className={labelStyles}>
                  {category.name}
                  <ArrowRight aria-hidden="true" className={arrowStyles} />
                </span>
              </Link>
            </li>
          ))}
          {allCount !== undefined && (
            <li>
              <StoreAllCategoriesTile
                href={allHref}
                count={allCount}
                className="min-h-32 rounded-xl p-5"
              />
            </li>
          )}
        </ul>
      </StoreContainer>
    </section>
  );
}
