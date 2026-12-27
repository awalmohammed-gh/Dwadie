import Image from "next/image";
import Link from "next/link";
import type { HomeProduct } from "@/lib/types";
import { ProductCarousel } from "./ProductCarousel";

// "Under GH₵100" on the marketplace homepage: one row of tiles, each a photo
// and a price (17.42). The product's name is read out, and shows when the
// mouse rests on the tile.

const tileStyles =
  "group block overflow-hidden rounded-xl border border-border bg-surface hover:shadow-md";
const photoAreaStyles = "relative block aspect-square w-full overflow-hidden bg-[#f7f7f5]";
const photoStyles =
  "object-cover transition-transform duration-200 group-hover:scale-105 motion-reduce:transform-none";
const priceStyles = "block p-3 text-base font-extrabold whitespace-nowrap text-foreground";

export function MarketplaceLowPrices({ products }: { products: HomeProduct[] }) {
  return (
    <ProductCarousel subject="low prices">
      {products.map((product) => (
        <li key={product.id}>
          <Link href={product.productHref} title={product.name} className={tileStyles}>
            <span className={photoAreaStyles}>
              <Image src={product.imageSrc} alt="" fill sizes="(min-width: 1024px) 200px, (min-width: 640px) 29vw, 46vw" className={photoStyles} />
            </span>
            <span className="sr-only">{product.name}</span>{" "}
            <span className={priceStyles}>{product.price}</span>
          </Link>
        </li>
      ))}
    </ProductCarousel>
  );
}
