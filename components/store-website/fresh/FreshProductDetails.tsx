import type { ShopperDetails } from "@/lib/product-details";

// What the vendor said about a product, on a Fresh store's product page
// (18.3): the short answers, such as the weight and how to store it, on small
// tiles that are quick to read, then the ingredients as text.
//
// Used inside ProductDetailsAssembly, a Client Component.

type FreshProductDetailsProps = { details: ShopperDetails };

// ── Styles ───────────────────────────────────────────────────

const headingStyles = "font-heading text-xl leading-tight font-bold text-foreground";

// Two on a line. An odd one at the end takes the whole line.
const tilesStyles = "mt-4 grid grid-cols-2 gap-3";
const tileStyles =
  "flex flex-col gap-1 rounded-xl bg-store-primary-soft px-4 py-3.5 last:odd:col-span-2";
const tileNameStyles = "text-[13px] leading-5 wrap-break-word text-foreground/75";
const tileValueStyles = "text-base leading-6 font-semibold wrap-break-word text-foreground";

const longNameStyles = "font-sans text-[15px] font-semibold text-foreground";
const longTextStyles = "mt-1 text-[15px] leading-[1.7] wrap-break-word whitespace-pre-line text-foreground";

export function FreshProductDetails({ details }: FreshProductDetailsProps) {
  return (
    <section aria-labelledby="product-facts-heading">
      <h2 id="product-facts-heading" className={headingStyles}>
        Good to know
      </h2>
      {details.short.length > 0 && (
        <dl className={tilesStyles}>
          {details.short.map(({ name, value }, index) => (
            <div key={index} className={tileStyles}>
              <dt className={tileNameStyles}>{name}</dt>
              <dd className={tileValueStyles}>{value}</dd>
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
