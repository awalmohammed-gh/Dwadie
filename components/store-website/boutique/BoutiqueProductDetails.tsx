import type { ShopperDetails } from "@/lib/product-details";

// What the vendor said about a product, on a Boutique store's product page
// (18.3): a quiet list on thin lines, under a light serif heading, like the
// label sewn in a garment. Longer answers read as text below it.
//
// Used inside ProductDetailsAssembly, a Client Component.

type BoutiqueProductDetailsProps = { details: ShopperDetails };

// ── Styles ───────────────────────────────────────────────────

const headingStyles =
  "font-heading text-[1.5rem] leading-tight font-normal tracking-[-0.02em] text-foreground";
const listStyles = "mt-4 divide-y divide-foreground/15 border-t border-foreground/15 text-[15px] leading-6";
const rowStyles = "grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 py-3";
const longNameStyles = "font-sans text-[15px] font-semibold text-foreground";
const longTextStyles = "mt-1 text-[15px] leading-[1.7] wrap-break-word whitespace-pre-line text-foreground";

export function BoutiqueProductDetails({ details }: BoutiqueProductDetailsProps) {
  return (
    <section aria-labelledby="product-facts-heading">
      <h2 id="product-facts-heading" className={headingStyles}>
        Details
      </h2>
      {details.short.length > 0 && (
        <dl className={listStyles}>
          {details.short.map(({ name, value }, index) => (
            <div key={index} className={rowStyles}>
              <dt className="wrap-break-word text-muted-foreground">{name}</dt>
              <dd className="wrap-break-word text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {details.long.map(({ name, value }, index) => (
        <div key={index} className="mt-5">
          <h3 className={longNameStyles}>{name}</h3>
          <p className={longTextStyles}>{value}</p>
        </div>
      ))}
    </section>
  );
}
