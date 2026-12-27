import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  fragranceArrowStyles,
  fragranceContentSpacing,
  fragranceHeaderRow,
  fragranceHeadingStyles,
  fragranceSectionSpacing,
  fragranceTextLinkStyles,
} from "@/components/store-website/fragrance/fragranceStyles";

// Photo tiles on a Fragrance homepage, each a link:
//
//   "Shop by collection"  up to six, the name in white over the photo's foot
//   "Shop by scent"       up to four, the name on a white label under the photo
//
// Server Component: no client state.

export type FragranceTile = { name: string; href: string; imageSrc?: string };

type FragranceTilesProps = {
  /** Also the section's address on the page, e.g. "#shop-by-scent". */
  id: string;
  heading: string;
  tiles: FragranceTile[];
  look: "name on photo" | "name under photo";
  /** Shown when some are left out. */
  allLink?: { label: string; href: string };
};

// ── Styles ───────────────────────────────────────────────────

const listStyles = "grid grid-cols-2 gap-3 lg:gap-4";
// From 768px, by how many tiles there are: five and six on two rows until
// there is room for one.
const columnsByCount: Record<number, string> = {
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
  5: "md:grid-cols-3 xl:grid-cols-5",
  6: "md:grid-cols-3 xl:grid-cols-6",
};
// On phones an odd last tile has the full width, so there is no hole beside it.
const itemStyles = "max-md:last:odd:col-span-2 max-md:[&:last-child:nth-child(odd)_[data-photo]]:aspect-[2/1]";

const tileStyles =
  "group flex h-full flex-col overflow-hidden rounded-control focus-visible:outline-store-accent";
const tileLooks = {
  "name on photo": "relative bg-store-primary text-surface",
  "name under photo": "border border-store-primary/12 bg-surface text-foreground",
};
const photoFrameStyles = "relative overflow-hidden bg-store-band";
const photoShapes = {
  "name on photo": "aspect-[4/5] sm:aspect-[5/4] xl:aspect-[4/5]",
  "name under photo": "aspect-square",
};
const photoStyles =
  "object-cover transition-transform duration-500 group-hover:scale-[1.04] " +
  "motion-reduce:transition-none motion-reduce:group-hover:scale-100";

const nameStyles =
  "flex w-full items-center justify-between gap-2 font-heading text-[17px] leading-6 font-semibold";
const nameLooks = {
  "name on photo":
    "absolute inset-x-0 bottom-0 bg-linear-to-t from-store-primary via-store-primary/65 via-45% " +
    "to-transparent px-3.5 pt-14 pb-3.5 lg:px-4",
  "name under photo": "px-3.5 py-3.5 lg:px-4",
};

export function FragranceTiles({ id, heading, tiles, look, allLink }: FragranceTilesProps) {
  if (tiles.length === 0) {
    return null;
  }

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-16 ${fragranceSectionSpacing}`}
    >
      <StoreContainer>
        <div className={fragranceHeaderRow}>
          <h2 id={`${id}-heading`} className={fragranceHeadingStyles}>
            {heading}
          </h2>
          {allLink !== undefined && (
            <Link href={allLink.href} className={fragranceTextLinkStyles}>
              {allLink.label}
              <ArrowRight aria-hidden="true" className={fragranceArrowStyles} />
            </Link>
          )}
        </div>

        <ul
          role="list"
          aria-label={heading}
          className={`${listStyles} ${columnsByCount[tiles.length] ?? ""} ${fragranceContentSpacing}`}
        >
          {tiles.map(({ name, href, imageSrc }) => (
            <li key={href} className={itemStyles}>
              <Link href={href} className={`${tileStyles} ${tileLooks[look]}`}>
                <span data-photo className={`${photoFrameStyles} ${photoShapes[look]}`}>
                  {imageSrc !== undefined && (
                    <Image
                      src={imageSrc}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 33vw, 50vw"
                      className={photoStyles}
                    />
                  )}
                </span>
                <span className={`${nameStyles} ${nameLooks[look]}`}>
                  {name}
                  <ArrowRight aria-hidden="true" className={fragranceArrowStyles} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </StoreContainer>
    </section>
  );
}
