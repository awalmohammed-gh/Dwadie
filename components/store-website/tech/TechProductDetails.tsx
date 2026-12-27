import type { ShopperDetails } from "@/lib/product-details";

// What the vendor said about a product, on a Tech store's product page (18.3):
// a specification table with every second row shaded, so two products are easy
// to compare. What comes in the box goes at the bottom of the same table.
//
// Used inside ProductDetailsAssembly, a Client Component.

type TechProductDetailsProps = { details: ShopperDetails };

// ── Styles ───────────────────────────────────────────────────

const headingStyles =
  "font-heading text-xl leading-tight font-bold tracking-[-0.02em] text-foreground";
const tableStyles =
  "mt-4 overflow-hidden rounded-control border border-border bg-surface text-[15px] leading-6";
const rowStyles =
  "grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 px-4 py-3 odd:bg-store-band";
const longRowStyles = "border-t border-border px-4 py-4";
const nameStyles = "wrap-break-word text-foreground/75";
const valueStyles = "font-semibold wrap-break-word text-foreground";

export function TechProductDetails({ details }: TechProductDetailsProps) {
  return (
    <section aria-labelledby="product-facts-heading">
      <h2 id="product-facts-heading" className={headingStyles}>
        Specifications
      </h2>
      <div className={tableStyles}>
        {details.short.length > 0 && (
          <dl>
            {details.short.map(({ name, value }, index) => (
              <div key={index} className={rowStyles}>
                <dt className={nameStyles}>{name}</dt>
                <dd className={valueStyles}>{value}</dd>
              </div>
            ))}
          </dl>
        )}
        {details.long.map(({ name, value }, index) => (
          <div key={index} className={`${longRowStyles} first:border-t-0`}>
            <h3 className="font-sans font-semibold text-foreground">{name}</h3>
            <p className="mt-0.5 wrap-break-word whitespace-pre-line text-foreground/75">{value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
