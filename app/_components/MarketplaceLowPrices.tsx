import Image from "next/image";
import Link from "next/link";
import type { HomeProduct } from "@/lib/types";

// "Under GH₵100": a lime block with the price in large figures, beside eight
// small products (17.30). Each product is one link: photo on the left, name,
// store and price on the right.

// ── Styles ───────────────────────────────────────────────────

const layoutStyles = "grid gap-3 xl:grid-cols-[minmax(0,1fr)_minmax(0,3.6fr)] xl:gap-4";

// Above the products, and to their left from 1280px.
const blockStyles =
  "flex items-end justify-between gap-4 rounded-2xl bg-accent p-5 text-forest " +
  "max-[359px]:flex-col max-[359px]:items-start max-[359px]:gap-2 xl:flex-col xl:items-start xl:p-6";
const headingStyles = "font-heading leading-none font-extrabold tracking-[-0.03em]";
const figureStyles = "mt-1 block text-[2.75rem] whitespace-nowrap xl:text-[3.125rem]";

// Phones: two lines to swipe sideways, out to the edges of the screen, with
// the next products showing. Two to a row from 640px, four from 1024px.
const listStyles =
  "-mx-4 grid snap-x auto-cols-[78%] grid-flow-col grid-rows-2 gap-2.5 overflow-x-auto scroll-px-4 px-4 pb-2 *:snap-start " +
  "sm:mx-0 sm:grid-flow-row sm:auto-cols-auto sm:grid-cols-2 sm:grid-rows-none sm:gap-3 sm:overflow-visible sm:px-0 sm:pb-0 " +
  "lg:grid-cols-4";
const itemStyles =
  "group flex h-full items-center gap-3 rounded-xl border border-border bg-surface p-2 shadow-xs hover:shadow-md";
const photoAreaStyles = "relative size-20 shrink-0 overflow-hidden rounded-lg bg-sand";
const nameStyles = "line-clamp-2 text-sm leading-snug font-bold text-foreground group-hover:underline";

export function MarketplaceLowPrices({ products }: { products: HomeProduct[] }) {
  return (
    <section aria-labelledby="low-prices-heading" className={layoutStyles}>
      <div className={blockStyles}>
        <h2 id="low-prices-heading" className={headingStyles}>
          <span className="text-xl xl:text-2xl">Under</span>{" "}
          <span className={figureStyles}>GH₵100</span>
        </h2>
        <p className="max-w-[20ch] text-sm leading-snug font-semibold">
          Small prices from local sellers, for you or as a gift.
        </p>
      </div>

      <ul className={listStyles}>
        {products.map((product) => (
          <li key={product.id}>
            <Link href={product.productHref} className={itemStyles}>
              <span className={photoAreaStyles}>
                <Image src={product.imageSrc} alt="" fill sizes="80px" className="object-cover" />
              </span>
              <span className="min-w-0">
                <span className={nameStyles}>{product.name}</span>{" "}
                <span className="block truncate text-xs text-muted-foreground">{product.vendorName}</span>{" "}
                <span className="mt-1 block text-[15px] font-extrabold text-foreground">{product.price}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
