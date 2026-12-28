import Image from "next/image";
import Link from "next/link";
import { ShoppingBasket } from "lucide-react";
import { StoreAllCategoriesTile } from "@/components/store-website/StoreAllCategoriesTile";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { FreshSectionHeader } from "@/components/store-website/fresh/FreshSectionHeader";
import type { CategoryTiles } from "@/lib/store-kinds";
import type { StoreCategoryLink } from "@/lib/types";

// The categories of a Fresh store, right under its opening (17.61): a clear photo
// with the name and the number of products under it. Up to six stand in one
// row, as wide as the page. On phones they are swiped.
//
// When the shop has more, the last tile leads to all of them.
//
// Server Component: no state.

type FreshCategoryGridProps = {
  heading: string;
  tiles: CategoryTiles;
  /** Where the link beside the heading leads, and its words. */
  allHref: string;
  allLabel: string;
};

// ── Styles ───────────────────────────────────────────────────

// relative keeps the hidden words inside the row that is swiped.
const rowStyles =
  "relative mt-4 flex snap-x gap-3 overflow-x-auto overscroll-x-none pb-1 [scrollbar-width:none] " +
  "max-md:-mx-4 max-md:scroll-px-4 max-md:px-4 sm:max-md:-mx-5 sm:max-md:scroll-px-5 sm:max-md:px-5 " +
  "md:grid md:gap-4 md:overflow-visible md:pb-0 lg:mt-6 xl:gap-5";
const itemStyles = "w-32 shrink-0 snap-start sm:w-40 md:w-auto";

/** By the number of tiles: the columns, and the photos' shape from 768px. */
const fullRow = { columns: "md:grid-cols-6", photo: "" };
const shorterRows: Record<number, typeof fullRow> = {
  2: { columns: "md:grid-cols-2", photo: "md:aspect-5/2" },
  3: { columns: "md:grid-cols-3", photo: "md:aspect-3/2" },
  4: { columns: "md:grid-cols-4", photo: "md:aspect-5/4" },
  5: { columns: "md:grid-cols-5", photo: "" },
};

const photoStyles =
  "relative block aspect-square overflow-hidden rounded-md bg-store-band text-store-primary/50";
const nameStyles =
  "mt-3 block font-heading text-base leading-5 font-bold text-foreground " +
  "underline-offset-3 group-hover:underline lg:text-[17px]";
const countStyles = "mt-0.5 block text-sm leading-5 text-muted-foreground";

export function FreshCategoryGrid({ heading, tiles, allHref, allLabel }: FreshCategoryGridProps) {
  const { shown, allCount } = tiles;
  const tileCount = shown.length + (allCount === undefined ? 0 : 1);
  const { columns, photo } = shorterRows[tileCount] ?? fullRow;

  return (
    <section aria-labelledby="fresh-categories-heading">
      <StoreContainer>
        <FreshSectionHeader
          id="fresh-categories-heading"
          heading={heading}
          link={{ label: allLabel, href: allHref }}
        />
        <ul role="list" aria-labelledby="fresh-categories-heading" className={`${rowStyles} ${columns}`}>
          {shown.map((category) => (
            <li key={category.slug} className={itemStyles}>
              <CategoryTile category={category} photoShape={photo} />
            </li>
          ))}
          {allCount !== undefined && (
            <li className={itemStyles}>
              <StoreAllCategoriesTile
                href={allHref}
                count={allCount}
                className="rounded-md p-4"
              />
            </li>
          )}
        </ul>
      </StoreContainer>
    </section>
  );
}

type CategoryTileProps = { category: StoreCategoryLink; photoShape: string };

function CategoryTile({ category, photoShape }: CategoryTileProps) {
  const { name, href, imageSrc, productCount } = category;
  return (
    <Link href={href} className="group block rounded-md">
      <span className={`${photoStyles} ${photoShape}`}>
        {imageSrc === undefined ? (
          <ShoppingBasket aria-hidden="true" className="absolute inset-0 m-auto size-8" />
        ) : (
          <Image
            src={imageSrc}
            alt=""
            fill
            sizes="(min-width: 768px) 33vw, 160px"
            className="object-cover"
          />
        )}
      </span>
      <span className={nameStyles}>{name}</span>
      <span className={countStyles}>
        {productCount === 1 ? "1 product" : `${productCount} products`}
      </span>
    </Link>
  );
}
