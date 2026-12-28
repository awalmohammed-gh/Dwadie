import Image from "next/image";
import Link from "next/link";
import { StoreAllCategoriesTile } from "@/components/store-website/StoreAllCategoriesTile";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { techHeadingStyles } from "@/components/store-website/tech/techStyles";
import type { StoreCategoryLink } from "@/lib/types";

// The store's categories on a Tech homepage (17.34): photo tiles with the
// name in white at the bottom left, over a dark fade. Two across on phones,
// three on tablets, one row from 1024px.
//
// Server Component: no client state.

type TechCategoryTilesProps = {
  categories: StoreCategoryLink[];
  /** How many categories the shop has, when more than these: a last tile
      leads to all of them (categoryTiles). */
  allCount?: number;
  /** The page with every category. */
  allHref: string;
  /** The vendor's own heading. Without one the tiles speak for themselves, and
      only screen readers hear "Shop by category". */
  heading?: string;
};

// ── Styles ───────────────────────────────────────────────────

// Columns from 640px, by how many tiles there are.
const columnsByCount: Record<number, string> = {
  2: "",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
  5: "sm:grid-cols-3 lg:grid-cols-5",
  6: "sm:grid-cols-3 lg:grid-cols-6",
};

const tileStyles =
  "group relative isolate flex h-28 items-end overflow-hidden rounded-xl bg-store-primary p-3.5 " +
  "sm:h-36 lg:p-4 xl:h-38";
// Cropped towards the right side, where the product stands in most wide
// photos.
const photoStyles =
  "-z-10 object-cover object-[88%_center] transition-transform duration-300 " +
  "group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100";
const fadeStyles =
  "absolute inset-0 -z-10 bg-linear-to-t from-[#0a1422]/85 via-[#0a1422]/65 via-28% to-transparent " +
  "to-55%";
const nameStyles =
  "font-heading text-base leading-5 font-bold wrap-break-word text-surface lg:text-[17px]";

export function TechCategoryTiles({
  categories,
  allCount,
  allHref,
  heading,
}: TechCategoryTilesProps) {
  const tileCount = categories.length + (allCount === undefined ? 0 : 1);
  // One category alone would only repeat the whole shop.
  if (tileCount < 2) {
    return null;
  }

  return (
    <section aria-labelledby="tech-categories-heading">
      <StoreContainer>
        <h2
          id="tech-categories-heading"
          className={heading === undefined ? "sr-only" : `${techHeadingStyles} mb-3 lg:mb-5`}
        >
          {heading ?? "Shop by category"}
        </h2>
        <ul
          role="list"
          className={`grid grid-cols-2 gap-3 lg:gap-4 ${columnsByCount[tileCount]}`}
        >
          {categories.map((category) => (
            <li key={category.slug}>
              <Link href={category.href} className={tileStyles}>
                {category.imageSrc !== undefined && (
                  <Image
                    src={category.imageSrc}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 320px, 50vw"
                    className={photoStyles}
                  />
                )}
                <span aria-hidden="true" className={fadeStyles} />
                <span className={nameStyles}>{category.name}</span>
              </Link>
            </li>
          ))}
          {allCount !== undefined && (
            <li>
              <StoreAllCategoriesTile
                href={allHref}
                count={allCount}
                className="rounded-xl p-3.5 lg:p-4"
              />
            </li>
          )}
        </ul>
      </StoreContainer>
    </section>
  );
}
