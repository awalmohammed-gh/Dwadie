import type { ReactNode } from "react";
import { ProductPolicies } from "@/components/storefront/ProductPolicies";
import { shopperDetails } from "@/lib/product-details";
import type { StorePolicy, VendorProduct } from "@/lib/types";

// Everything there is to read about a product in a Tech store (18.3, 19.1), set
// out like a manufacturer's data sheet: each part's name on the left, what it
// says on the right, with a line between the parts.
//
// The specifications come first, in two columns from 1024px. A part the vendor
// left empty isn't there.
//
// No state: a plain part of TechProductView.

type TechProductDetailsProps = {
  product: VendorProduct;
  policies: StorePolicy[];
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

const partStyles =
  "grid gap-x-10 gap-y-4 border-t border-foreground/20 py-8 " +
  "lg:grid-cols-[15rem_minmax(0,1fr)] lg:py-10";
const headingStyles =
  "font-heading text-xl leading-tight font-bold tracking-[-0.02em] text-foreground";

const tableStyles = "text-[15px] leading-6 lg:grid lg:grid-cols-2 lg:gap-x-12";
// The first line of the table is level with the part's name.
const rowStyles =
  "grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 border-b border-border py-3 first:pt-0 " +
  "lg:grid-cols-[8.5rem_minmax(0,1fr)] lg:nth-2:pt-0";
// An answer of more than a few words has the whole width.
const longRowStyles =
  "border-b border-border py-3 first:pt-0 last:border-b-0 last:pb-0 sm:grid " +
  "sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-4 lg:col-span-2 " +
  "lg:grid-cols-[8.5rem_minmax(0,1fr)]";
const nameStyles = "wrap-break-word text-muted-foreground";
const valueStyles = "font-semibold wrap-break-word text-foreground";
const longValueStyles = "wrap-break-word whitespace-pre-line text-foreground";

const descriptionStyles =
  "max-w-[44rem] text-base leading-7 wrap-break-word whitespace-pre-line text-foreground/85";

// The parts around it already have lines.
const policiesStyles = "-my-4 [&>div]:border-y-0";

export function TechProductDetails({ product, policies, className }: TechProductDetailsProps) {
  const details = shopperDetails(product);
  const hasDetails = details.short.length > 0 || details.long.length > 0;
  const hasPolicies = policies.some(({ key }) => key !== "privacy");

  return (
    <div className={className}>
      {hasDetails && (
        <SheetPart id="product-specifications" heading="Specifications">
          <dl className={tableStyles}>
            {details.short.map(({ name, value }, index) => (
              <div key={index} className={rowStyles}>
                <dt className={nameStyles}>{name}</dt>
                <dd className={valueStyles}>{value}</dd>
              </div>
            ))}
            {details.long.map(({ name, value }, index) => (
              <div key={index} className={longRowStyles}>
                <dt className={nameStyles}>{name}</dt>
                <dd className={longValueStyles}>{value}</dd>
              </div>
            ))}
          </dl>
        </SheetPart>
      )}

      {product.description.trim() !== "" && (
        <SheetPart id="product-description" heading="Description">
          <p className={descriptionStyles}>{product.description}</p>
        </SheetPart>
      )}

      {hasPolicies && (
        <SheetPart id="product-policies" heading="Buying from us">
          <ProductPolicies policies={policies} className={policiesStyles} />
        </SheetPart>
      )}
    </div>
  );
}

type SheetPartProps = {
  /** Unique on the page: it ties the part to its heading. */
  id: string;
  heading: string;
  children: ReactNode;
};

function SheetPart({ id, heading, children }: SheetPartProps) {
  return (
    <section aria-labelledby={id} className={partStyles}>
      <h2 id={id} className={headingStyles}>
        {heading}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
