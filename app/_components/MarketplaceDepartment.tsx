import Image from "next/image";
import Link from "next/link";
import { marketplaceCategoryHref } from "@/lib/marketplace";
import type { HomeProduct, QuickAdd } from "@/lib/types";
import { HomeProductCard } from "./HomeProductCard";
import { MarketplaceSectionHeader } from "./MarketplaceSectionHeader";

// One category on the marketplace homepage, Fashion or Electronics (17.63):
// a large photo beside four of its products.
//
//   phones       the photo, then the products in a row to swipe
//   from 768px   the photo, then all four in a row
//   from 1024px  the photo on the left, as tall as the products beside it

type MarketplaceDepartmentProps = {
  category: "Fashion" | "Electronics";
  photo: string;
  /** Which part of the photo stays in view. */
  photoPosition: string;
  products: HomeProduct[];
  onAddToCart: (quickAdd: QuickAdd) => void;
};

// ── Styles ───────────────────────────────────────────────────

// Six columns from 1024px, the same as the rows above and below: two for the
// photo, four for the products.
const layoutStyles = "mt-4 grid grid-cols-[minmax(0,1fr)] gap-4 lg:mt-5 lg:grid-cols-6 lg:gap-5";

const photoLinkStyles =
  "relative block aspect-[2/1] overflow-hidden rounded-md bg-cream md:aspect-[3/1] " +
  "lg:col-span-2 lg:aspect-auto";

// The row to swipe reaches both edges of the screen, with part of the next
// product showing, the same as ProductCarousel.
const productsStyles =
  "grid gap-3 md:grid-cols-4 lg:col-span-4 lg:gap-5 " +
  "max-md:relative max-md:-mx-4 max-md:snap-x max-md:auto-cols-[46%] max-md:grid-flow-col max-md:overflow-x-auto " +
  "max-md:overscroll-x-contain max-md:scroll-px-4 max-md:px-4 max-md:[scrollbar-width:none] max-md:*:snap-start " +
  "max-md:sm:-mx-6 max-md:sm:auto-cols-[29%] max-md:sm:scroll-px-6 max-md:sm:px-6";

export function MarketplaceDepartment({
  category,
  photo,
  photoPosition,
  products,
  onAddToCart,
}: MarketplaceDepartmentProps) {
  const headingId = `${category.toLowerCase()}-heading`;
  const href = marketplaceCategoryHref(category);

  return (
    <section aria-labelledby={headingId}>
      <MarketplaceSectionHeader
        id={headingId}
        title={category}
        actionLabel="See all"
        actionSubject={category.toLowerCase()}
        actionHref={href}
      />
      <div className={layoutStyles}>
        {/* The same link as "See all", so it is read out only once. */}
        <Link href={href} tabIndex={-1} aria-hidden="true" className={photoLinkStyles}>
          <Image
            src={photo}
            alt=""
            fill
            sizes="(min-width: 1024px) 400px, 100vw"
            className={`object-cover ${photoPosition}`}
          />
        </Link>
        <ul className={productsStyles}>
          {products.map((product) => (
            <li key={product.id} className="min-w-0">
              <HomeProductCard product={product} onAddToCart={onAddToCart} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
