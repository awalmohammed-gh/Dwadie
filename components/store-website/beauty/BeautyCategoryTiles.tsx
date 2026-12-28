import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreAllCategoriesTile } from "@/components/store-website/StoreAllCategoriesTile";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { BeautySectionHeader } from "@/components/store-website/beauty/BeautySectionHeader";
import {
  beautyArrowStyles,
  beautyContentSpacing,
} from "@/components/store-website/beauty/beautyStyles";
import type { StoreCategoryLink } from "@/lib/types";

// "Shop by category" on a Beauty homepage (17.35): photo tiles with the name
// in white at the bottom left. Two across on phones, one row from 1024px.
//
// Server Component: no client state.

type BeautyCategoryTilesProps = {
  heading: string;
  categories: StoreCategoryLink[];
  /** How many categories the shop has, when more than these: a last tile
      leads to all of them (categoryTiles). */
  allCount?: number;
  /** The page with every category. */
  allHref: string;
};

// ── Styles ───────────────────────────────────────────────────

// Columns from 1024px, by how many tiles there are.
const columnsByCount: Record<number, string> = {
  2: "lg:[&_a]:aspect-[5/2]",
  3: "sm:grid-cols-3",
  4: "lg:grid-cols-4",
};

const tileStyles =
  "group relative isolate flex aspect-[4/3] items-end overflow-hidden rounded-xl " +
  "bg-store-primary p-4 lg:p-5";
const photoStyles =
  "-z-10 object-cover transition-transform duration-500 group-hover:scale-[1.03] " +
  "motion-reduce:transition-none motion-reduce:group-hover:scale-100";
const fadeStyles =
  "absolute inset-0 -z-10 bg-linear-to-t from-[#2a141d]/85 via-[#2a141d]/45 via-30% " +
  "to-transparent to-62%";
const nameStyles =
  "inline-flex items-center gap-2 font-heading text-lg leading-6 font-semibold text-surface " +
  "lg:text-[1.375rem]";

export function BeautyCategoryTiles({
  heading,
  categories,
  allCount,
  allHref,
}: BeautyCategoryTilesProps) {
  const tileCount = categories.length + (allCount === undefined ? 0 : 1);
  // One category alone would only repeat the whole shop.
  if (tileCount < 2) {
    return null;
  }

  return (
    <section aria-labelledby="beauty-categories-heading">
      <StoreContainer>
        <BeautySectionHeader
          id="beauty-categories-heading"
          heading={heading}
          link={{ label: "View all", href: allHref }}
        />
        <ul
          role="list"
          className={`grid grid-cols-2 gap-3 lg:gap-5 ${columnsByCount[tileCount]} ${beautyContentSpacing}`}
        >
          {categories.map((category) => (
            <li key={category.slug}>
              <Link href={category.href} className={tileStyles}>
                {category.imageSrc !== undefined && (
                  <Image
                    src={category.imageSrc}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 300px, 50vw"
                    className={photoStyles}
                  />
                )}
                <span aria-hidden="true" className={fadeStyles} />
                <span className={nameStyles}>
                  {category.name}
                  <ArrowRight aria-hidden="true" className={beautyArrowStyles} />
                </span>
              </Link>
            </li>
          ))}
          {allCount !== undefined && (
            <li>
              <StoreAllCategoriesTile
                href={allHref}
                count={allCount}
                className="rounded-xl p-4 lg:p-5"
              />
            </li>
          )}
        </ul>
      </StoreContainer>
    </section>
  );
}
