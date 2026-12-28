import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { ArtisanSectionHeader } from "@/components/store-website/artisan/ArtisanSectionHeader";
import type { MaterialTile } from "@/lib/store-home";
import { everyProduct, shopChoicesHref } from "@/lib/store-shop";

// "Shop by material" on an Artisan homepage (17.59): each material the vendor
// named as a cut sample with zigzag edges, a close look at one of the products
// made of it. It opens the shop with that material chosen.
//
// Phones: one row to swipe.
//
// Server Component: no state.

type ArtisanMaterialsProps = {
  heading: string;
  /** From materialTiles. Nothing shows when it is empty. */
  materials: MaterialTile[];
  shopHref: string;
};

// ── Styles ───────────────────────────────────────────────────

const rowStyles =
  "relative mt-5 flex gap-4 max-md:-mx-4 max-md:snap-x max-md:scroll-px-4 max-md:overflow-x-auto " +
  "max-md:overscroll-x-none max-md:px-4 max-md:[scrollbar-width:none] sm:max-md:-mx-5 " +
  "sm:max-md:scroll-px-5 sm:max-md:px-5 lg:mt-7 lg:gap-6";
const itemStyles = "w-32 shrink-0 snap-start md:w-auto md:max-w-52 md:flex-1";
const sampleStyles = "relative block aspect-square overflow-hidden bg-store-band";
// Close enough to see the weave or the grain.
const photoStyles =
  "scale-[1.7] object-cover transition-transform duration-500 group-hover:scale-[1.85] " +
  "motion-reduce:transition-none motion-reduce:group-hover:scale-[1.7]";
const nameStyles =
  "mt-2.5 block font-heading text-lg leading-6 font-semibold underline-offset-4 " +
  "group-hover:underline group-hover:decoration-store-accent group-hover:decoration-2";

/** Cuts the top and the bottom edge into small teeth, as pinking shears do. */
const toothTop = "conic-gradient(from 135deg at top, #0000, #000 1deg 89deg, #0000 90deg)";
const toothBottom = "conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg)";
const zigzagEdges: CSSProperties = {
  mask: `${toothTop} top / 12px 51% repeat-x, ${toothBottom} bottom / 12px 51% repeat-x`,
};

export function ArtisanMaterials({ heading, materials, shopHref }: ArtisanMaterialsProps) {
  if (materials.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="store-materials-heading">
      <StoreContainer>
        <ArtisanSectionHeader id="store-materials-heading" heading={heading} />
        <ul role="list" aria-labelledby="store-materials-heading" className={rowStyles}>
          {materials.map(({ name, count, imageSrc }) => (
            <li key={name} className={itemStyles}>
              <Link
                href={shopChoicesHref(shopHref, { ...everyProduct, details: { material: [name] } })}
                className="group block rounded-lg"
              >
                <span style={zigzagEdges} className={sampleStyles}>
                  {imageSrc !== undefined && (
                    <Image
                      src={imageSrc}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 340px, 220px"
                      className={photoStyles}
                    />
                  )}
                </span>
                <span className={nameStyles}>{name}</span>
                <span className="block text-sm leading-5 text-muted-foreground">
                  {count} {count === 1 ? "product" : "products"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </StoreContainer>
    </section>
  );
}
