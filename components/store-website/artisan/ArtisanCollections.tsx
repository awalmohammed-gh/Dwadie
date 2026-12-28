import Image from "next/image";
import Link from "next/link";
import { StoreAllCategoriesTile } from "@/components/store-website/StoreAllCategoriesTile";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { ArtisanSectionHeader } from "@/components/store-website/artisan/ArtisanSectionHeader";
import type { CategoryTiles } from "@/lib/store-kinds";

// An Artisan store's categories on its homepage (17.59): photos of different
// widths and the same height, as pieces are hung on a market stall. Nothing
// covers the photo: the name and the number of products are below it.
//
// Phones and tablets: one row to swipe.
//
// Server Component: no state.

type ArtisanCollectionsProps = {
  heading: string;
  tiles: CategoryTiles;
  /** The page with every category, or the shop when they all show here. */
  allHref: string;
};

// ── Styles ───────────────────────────────────────────────────

// Phones: the row reaches both edges of the screen.
const rowStyles =
  "relative mt-5 flex gap-4 max-lg:-mx-4 max-lg:snap-x max-lg:snap-mandatory max-lg:scroll-px-4 " +
  "max-lg:overflow-x-auto max-lg:overscroll-x-none max-lg:px-4 max-lg:[scrollbar-width:none] " +
  "sm:max-lg:-mx-5 sm:max-lg:scroll-px-5 sm:max-lg:px-5 lg:mt-7 lg:gap-6";

const tileStyles = "min-w-0 shrink-0 snap-start lg:shrink lg:basis-0";
// Wide, narrow, medium, narrow.
const wideStyles = "w-[76vw] max-w-96 lg:w-auto lg:max-w-none lg:grow-[3]";
const mediumStyles = "w-[64vw] max-w-80 lg:w-auto lg:max-w-none lg:grow-[2.5]";
const narrowStyles = "w-[52vw] max-w-64 lg:w-auto lg:max-w-none lg:grow-[2]";
const widths = [wideStyles, narrowStyles, mediumStyles, narrowStyles];

const heightStyles = "h-52 sm:h-60 lg:h-84";
const photoFrameStyles = `relative block overflow-hidden rounded-lg bg-store-band ${heightStyles}`;
const photoStyles =
  "object-cover transition-transform duration-500 group-hover:scale-[1.03] " +
  "motion-reduce:transition-none motion-reduce:group-hover:scale-100";
const nameStyles =
  "mt-3 block font-heading text-xl leading-7 font-semibold underline-offset-4 " +
  "group-hover:underline group-hover:decoration-store-accent group-hover:decoration-2 lg:text-[22px]";

export function ArtisanCollections({ heading, tiles, allHref }: ArtisanCollectionsProps) {
  const { shown, allCount } = tiles;
  if (shown.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="store-categories-heading">
      <StoreContainer>
        <ArtisanSectionHeader
          id="store-categories-heading"
          heading={heading}
          link={{ label: "View all", href: allHref }}
        />
        <ul role="list" className={rowStyles}>
          {shown.map(({ slug, name, href, imageSrc, productCount }, index) => (
            <li key={slug} className={`${tileStyles} ${widths[index % widths.length]}`}>
              <Link href={href} className="group block rounded-lg">
                <span className={photoFrameStyles}>
                  {imageSrc !== undefined && (
                    <Image
                      src={imageSrc}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 520px, 76vw"
                      className={photoStyles}
                    />
                  )}
                </span>
                <span className={nameStyles}>{name}</span>
                <span className="block text-[15px] leading-6 text-muted-foreground">
                  {productCount} {productCount === 1 ? "product" : "products"}
                </span>
              </Link>
            </li>
          ))}
          {allCount !== undefined && (
            <li className={`${tileStyles} ${narrowStyles}`}>
              <div className={heightStyles}>
                <StoreAllCategoriesTile href={allHref} count={allCount} className="rounded-lg p-5" />
              </div>
            </li>
          )}
        </ul>
      </StoreContainer>
    </section>
  );
}
