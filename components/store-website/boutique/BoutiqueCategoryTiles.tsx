import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { BoutiqueSectionHeader } from "@/components/store-website/boutique/BoutiqueSectionHeader";
import {
  boutiqueArrowStyles,
  boutiqueSectionSpacing,
} from "@/components/store-website/boutique/boutiqueStyles";
import type { StoreCategoryLink } from "@/lib/types";

// "Shop by category" on a Boutique homepage: a photo for each category with
// its name on it. The row is always full, whether there are two or six.
//
// Server Component: no client state.

type BoutiqueCategoryTilesProps = {
  heading: string;
  categories: StoreCategoryLink[];
  /** The page with every category. */
  allHref: string;
};

// ── Styles ───────────────────────────────────────────────────

const rowStyles = "grid gap-2.5 sm:gap-3 xl:gap-4";

/** By how many tiles there are, up to six. */
const columnsByCount: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-2 sm:grid-cols-3",
  4: "grid-cols-2 lg:grid-cols-4",
  5: "grid-cols-2 lg:grid-cols-5",
  6: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6",
};

// Two across, an odd last one is as wide as the row. Three tiles are already
// in one row on tablets.
const lastTileStyles = "max-sm:last:odd:col-span-2";
const lastOfFiveStyles = "max-lg:last:odd:col-span-2";

const tileStyles =
  "group relative isolate flex h-30 items-end overflow-hidden rounded-md bg-store-primary " +
  "text-surface focus-visible:outline-offset-2 sm:h-36 xl:h-40";
const photoStyles =
  "-z-20 object-cover object-[50%_25%] transition-transform duration-500 " +
  "group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100";
// Darkens the bottom of any photo, so the name can always be read.
const shadeStyles =
  "absolute inset-x-0 bottom-0 -z-10 h-4/5 bg-linear-to-t from-store-primary/85 " +
  "via-store-primary/35 to-transparent";
const nameStyles =
  "flex w-full items-center gap-2 px-3 pb-3 font-heading text-base leading-tight font-medium " +
  "tracking-[-0.01em] wrap-break-word xl:px-3.5 xl:text-lg";

export function BoutiqueCategoryTiles({ heading, categories, allHref }: BoutiqueCategoryTilesProps) {
  const headingId = "store-categories-heading";
  const lastStyles = categories.length === 5 ? lastOfFiveStyles : lastTileStyles;

  return (
    <section aria-labelledby={headingId} className={boutiqueSectionSpacing}>
      <StoreContainer>
        <BoutiqueSectionHeader
          heading={heading}
          headingId={headingId}
          linkLabel="View all categories"
          linkHref={allHref}
        />

        <ul role="list" className={`${rowStyles} ${columnsByCount[categories.length] ?? ""}`}>
          {categories.map(({ slug, name, href, imageSrc }) => (
            <li key={slug} className={lastStyles}>
              <Link href={href} className={tileStyles}>
                {imageSrc !== undefined && (
                  <Image
                    src={imageSrc}
                    alt=""
                    fill
                    sizes={`(min-width: 1024px) ${Math.round(100 / categories.length)}vw, 50vw`}
                    className={photoStyles}
                  />
                )}
                <span aria-hidden="true" className={shadeStyles} />
                <span className={nameStyles}>
                  {name}
                  <ArrowRight aria-hidden="true" strokeWidth={1.75} className={boutiqueArrowStyles} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </StoreContainer>
    </section>
  );
}
