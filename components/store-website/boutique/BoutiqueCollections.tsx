import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreAllCategoriesTile } from "@/components/store-website/StoreAllCategoriesTile";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  boutiqueHeaderRow,
  boutiqueHeadingStyles,
  boutiqueTextLinkStyles,
} from "@/components/store-website/boutique/boutiqueStyles";
import type { StoreCategoryLink } from "@/lib/types";

// The store's collections on a Boutique homepage (17.32): photos of different
// sizes fitted together from 1024px, and one row to swipe on smaller screens,
// so they don't push the rest of the page far down.
//
// Each name stands on a small panel in the page's colour, at the corner of
// its photo. The photo itself is left as it is.
//
// Server Component: no client state.

type BoutiqueCollectionsProps = {
  heading: string;
  categories: StoreCategoryLink[];
  /** How many categories the shop has, when more than these: a last tile
      leads to all of them (categoryTiles). */
  allCount?: number;
  /** The page with every category. */
  allHref: string;
};

// ── Styles ───────────────────────────────────────────────────

const sectionStyles = "pb-14 lg:pb-22";

// Below 1024px: one row that reaches the screen's edges and swipes.
// From 1024px: twelve columns, 24px apart.
const listStyles =
  "-mx-4 mt-6 flex snap-x scroll-px-4 gap-3 overflow-x-auto overscroll-x-contain px-4 pb-2 " +
  "[scrollbar-width:none] sm:-mx-5 sm:scroll-px-5 sm:px-5 " +
  "lg:mx-0 lg:mt-10 lg:grid lg:grid-cols-12 lg:gap-6 lg:overflow-visible lg:p-0";

const itemStyles = "w-[64vw] max-w-72 shrink-0 snap-start lg:w-auto lg:max-w-none";

// Where each photo stands from 1024px, by how many there are.
const placesByCount: Record<number, string[]> = {
  1: ["lg:col-span-12"],
  2: ["lg:col-span-7", "lg:col-span-5"],
  3: ["lg:col-span-5 lg:row-span-2", "lg:col-span-7", "lg:col-span-7"],
  4: [
    "lg:col-span-5 lg:row-span-2",
    "lg:col-span-7",
    "lg:col-span-4",
    "lg:col-span-3",
  ],
};

// One row of photos is taller than two rows are each.
const oneRowHeight = "lg:auto-rows-[27.5rem]";
const twoRowsHeight = "lg:auto-rows-[19rem]";

const tileStyles =
  "group relative block aspect-[3/4] overflow-hidden rounded-sm bg-store-band " +
  "lg:aspect-auto lg:h-full";
const photoStyles =
  "object-cover transition-transform duration-500 group-hover:scale-[1.03] " +
  "motion-reduce:transition-none motion-reduce:group-hover:scale-100";

// The name's panel, in the corner of the photo.
const nameStyles =
  "absolute bottom-0 left-0 flex max-w-full items-center gap-2.5 bg-store-page py-2.5 pr-4 " +
  "pl-3.5 font-heading text-lg leading-tight text-foreground transition-colors duration-150 " +
  "group-hover:text-store-action lg:py-3.5 lg:pr-6 lg:pl-5 lg:text-[1.375rem]";
const arrowStyles =
  "size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5";

export function BoutiqueCollections({
  heading,
  categories,
  allCount,
  allHref,
}: BoutiqueCollectionsProps) {
  if (categories.length === 0) {
    return null;
  }

  const tileCount = categories.length + (allCount === undefined ? 0 : 1);
  const places = placesByCount[tileCount] ?? [];

  let rowHeight = twoRowsHeight;
  if (tileCount < 3) {
    rowHeight = oneRowHeight;
  }

  return (
    <section aria-labelledby="boutique-collections-heading" className={sectionStyles}>
      <StoreContainer>
        <div className={boutiqueHeaderRow}>
          <h2 id="boutique-collections-heading" className={boutiqueHeadingStyles}>
            {heading}
          </h2>
          <Link href={allHref} className={boutiqueTextLinkStyles}>
            See all
            <span className="sr-only"> collections</span>
          </Link>
        </div>

        <ul role="list" className={`${listStyles} ${rowHeight}`}>
          {categories.map((category, index) => (
            <li key={category.slug} className={`${itemStyles} ${places[index]}`}>
              <Link href={category.href} className={tileStyles}>
                {category.imageSrc !== undefined && (
                  <Image
                    src={category.imageSrc}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 700px, 64vw"
                    className={photoStyles}
                  />
                )}
                <span className={nameStyles}>
                  {category.name}
                  <ArrowRight aria-hidden="true" strokeWidth={1.75} className={arrowStyles} />
                </span>
              </Link>
            </li>
          ))}
          {allCount !== undefined && (
            <li className={`${itemStyles} ${places[tileCount - 1]}`}>
              <StoreAllCategoriesTile
                href={allHref}
                count={allCount}
                className="rounded-sm p-5 lg:p-6"
              />
            </li>
          )}
        </ul>
      </StoreContainer>
    </section>
  );
}
