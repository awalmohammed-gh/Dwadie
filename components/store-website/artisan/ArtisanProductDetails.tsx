import { artisanDots } from "@/components/store-website/artisan/artisanStyles";
import type { ShopperDetails } from "@/lib/product-details";

// What the vendor said about a piece, on an Artisan store's product page
// (18.3): each answer at the end of a line of dots, as on the store's
// handwritten order card (17.55).
//
// Used inside ProductDetailsAssembly, a Client Component.

type ArtisanProductDetailsProps = { details: ShopperDetails };

// ── Styles ───────────────────────────────────────────────────

const headingStyles = "font-heading text-[1.625rem] leading-tight text-foreground";
const listStyles = "mt-4 grid gap-3 text-base leading-6";

// The dots fill what the words leave. A long answer wraps on the right.
const rowStyles =
  "grid grid-cols-[minmax(0,auto)_minmax(1rem,1fr)_minmax(0,auto)] items-baseline gap-x-2.5";
const dotsStyles = `border-b-2 ${artisanDots}`;
const nameStyles = "wrap-break-word text-foreground/75";
const valueStyles = "text-right font-semibold wrap-break-word text-foreground";

const longNameStyles = "font-heading text-lg leading-6 text-foreground";
const longTextStyles = "mt-1 text-base leading-7 wrap-break-word whitespace-pre-line text-foreground/85";

export function ArtisanProductDetails({ details }: ArtisanProductDetailsProps) {
  return (
    <section aria-labelledby="product-facts-heading">
      <h2 id="product-facts-heading" className={headingStyles}>
        About this piece
      </h2>
      {details.short.length > 0 && (
        <dl className={listStyles}>
          {details.short.map(({ name, value }, index) => (
            <div key={index} className={rowStyles}>
              <dt className={nameStyles}>{name}</dt>
              <dd aria-hidden="true" className={dotsStyles} />
              <dd className={valueStyles}>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {details.long.map(({ name, value }, index) => (
        <div key={index} className="mt-6">
          <h3 className={longNameStyles}>{name}</h3>
          <p className={longTextStyles}>{value}</p>
        </div>
      ))}
    </section>
  );
}
