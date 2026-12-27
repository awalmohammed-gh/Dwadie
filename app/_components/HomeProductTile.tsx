import Image from "next/image";
import Link from "next/link";
import type { HomeProduct } from "@/lib/types";

// A small product on the marketplace homepage: photo, name and price, all one
// link to its page (17.30). For the category boxes and the "Made in Ghana"
// feature, where the full card (HomeProductCard) would be too much.
//
// Its words take the colour of the panel it is on.

// ── Styles ───────────────────────────────────────────────────

const tileStyles = "group block min-w-0 rounded-xl";
const photoAreaStyles = "relative block aspect-square overflow-hidden rounded-xl bg-surface";

// The photo zooms in a little on hover, unless the device asks for less motion.
const photoStyles =
  "object-cover transition-transform duration-200 group-hover:scale-105 motion-reduce:transform-none";

const nameStyles = "mt-2 line-clamp-2 text-[13px] leading-snug font-semibold group-hover:underline";
const priceStyles = "block text-[13px] font-extrabold whitespace-nowrap";

type HomeProductTileProps = {
  product: HomeProduct;
  /** How wide the photo shows, for the browser to pick a file. */
  sizes: string;
};

export function HomeProductTile({ product, sizes }: HomeProductTileProps) {
  return (
    <Link href={product.productHref} className={tileStyles}>
      <span className={photoAreaStyles}>
        <Image src={product.imageSrc} alt="" fill sizes={sizes} className={photoStyles} />
      </span>
      <span className={nameStyles}>{product.name}</span>{" "}
      <span className={priceStyles}>{product.price}</span>
    </Link>
  );
}
