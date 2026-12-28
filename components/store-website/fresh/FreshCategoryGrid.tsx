import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ShoppingBasket } from "lucide-react";
import { StoreAllCategoriesTile } from "@/components/store-website/StoreAllCategoriesTile";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import type { StoreCategoryLink } from "@/lib/types";

// Template 3 (Fresh) Phase 4: Compact photographic grocery categories.
//
// Matches the Fresh mockup's fast-scanning aisle tiles:
//   - Displays ONLY active populated categories configured by the vendor.
//   - Horizontal swipeable row on narrow mobile screens and a compact
//     responsive grid (up to 6 tiles across on desktop) so shoppers can
//     jump into Fruits, Vegetables, Grains, Dairy, Pantry or Drinks in one tap.
//   - Crisp top product photograph paired with a solid alternating warm
//     Orange (#CE5F14) and Fresh Green (`bg-store-primary`) bottom label bar.
//
// Server Component: no client state.

type FreshCategoryGridProps = {
  heading: string;
  categories: StoreCategoryLink[];
  /** How many categories the shop has, when more than these: a last tile
      leads to all of them (categoryTiles). */
  allCount?: number;
  /** The page with every category. */
  allHref: string;
  /** The link beside the heading (freshWords). */
  allLabel: string;
};

// ── Styles ───────────────────────────────────────────────────

const sectionStyles = "pt-14 pb-10 lg:pt-18 lg:pb-12";

const headerRowStyles =
  "flex flex-wrap items-baseline justify-between gap-4";

const headingStyles =
  "font-heading text-2xl leading-tight font-extrabold tracking-tight " +
  "text-foreground lg:text-[30px]";

const exploreLinkStyles =
  "group inline-flex min-h-10 items-center gap-1 text-sm font-bold " +
  "text-[#CE5F14] transition-colors duration-150 hover:text-[#A84B0E]";

// Mobile horizontal scroll -> compact desktop grid up to 6 columns.
const listStyles =
  "mt-7 flex gap-3.5 overflow-x-auto overscroll-x-none pb-2 sm:grid sm:overflow-visible sm:pb-0 " +
  "lg:mt-8 lg:gap-4";

const gridColumnsByCount: Record<number, string> = {
  1: "sm:grid-cols-2",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
  5: "sm:grid-cols-3 lg:grid-cols-5",
  6: "sm:grid-cols-3 lg:grid-cols-6",
};

const itemWrapStyles = "w-36 shrink-0 sm:w-auto";

const cardStyles =
  "group flex h-full flex-col overflow-hidden rounded-xl border border-border " +
  "bg-surface transition-transform duration-200 hover:-translate-y-0.5 " +
  "hover:shadow-[0_10px_24px_-12px_rgb(23_100_59/0.22)]";

const photoBoxStyles =
  "relative aspect-[4/3.3] w-full overflow-hidden bg-store-band";

const photoStyles =
  "object-cover transition-transform duration-300 group-hover:scale-105";

const fallbackPhotoStyles =
  "flex h-full w-full items-center justify-center text-store-primary/50";

const labelBarBaseStyles =
  "flex min-h-10 items-center justify-center px-3 py-2 text-center " +
  "font-heading text-sm font-bold text-surface";

const orangeBarStyles = "bg-[#CE5F14]";
const greenBarStyles = "bg-store-primary";


export function FreshCategoryGrid({
  heading,
  categories,
  allCount,
  allHref,
  allLabel,
}: FreshCategoryGridProps) {
  if (categories.length === 0) {
    return null;
  }

  const tileCount = categories.length + (allCount === undefined ? 0 : 1);
  const columnClasses = gridColumnsByCount[tileCount];

  return (
    <section
      aria-labelledby="fresh-categories-heading"
      className={sectionStyles}
    >
      <StoreContainer>
        <div className={headerRowStyles}>
          <h2 id="fresh-categories-heading" className={headingStyles}>
            {heading}
          </h2>
          <Link href={allHref} className={exploreLinkStyles}>
            <span>{allLabel}</span>
            <ChevronRight
              aria-hidden="true"
              className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <ul role="list" className={`${listStyles} ${columnClasses}`}>
          {categories.map((category, index) => {
            const barTone =
              index % 2 === 0 ? orangeBarStyles : greenBarStyles;

            return (
              <li key={category.slug} className={itemWrapStyles}>
                <Link href={category.href} className={cardStyles}>
                  <div className={photoBoxStyles}>
                    {category.imageSrc !== undefined ? (
                      <Image
                        src={category.imageSrc}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 200px, (min-width: 640px) 33vw, 150px"
                        className={photoStyles}
                      />
                    ) : (
                      <span aria-hidden="true" className={fallbackPhotoStyles}>
                        <ShoppingBasket className="size-8" />
                      </span>
                    )}
                  </div>

                  <span className={`${labelBarBaseStyles} ${barTone}`}>
                    <span className="truncate">{category.name}</span>
                  </span>
                </Link>
              </li>
            );
          })}
          {allCount !== undefined && (
            <li className={itemWrapStyles}>
              <StoreAllCategoriesTile
                href={allHref}
                count={allCount}
                className="rounded-xl p-4"
              />
            </li>
          )}
        </ul>
      </StoreContainer>
    </section>
  );
}
