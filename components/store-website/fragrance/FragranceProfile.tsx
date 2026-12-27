import Link from "next/link";
import { fragranceHeadingStyles } from "@/components/store-website/fragrance/fragranceStyles";
import { scentFamilyLabel, scentNotesLabel } from "@/lib/fragrance";
import { storeScentHref } from "@/lib/store-website";
import type { StorefrontStore, VendorProduct } from "@/lib/types";

// What the vendor said about a product, on a Fragrance store's product page:
// its scent notes in large words, then the other details as a list. A product
// with no notes shows only the list, and one with no details shows nothing.
//
// Server Component: no client state.

type FragranceProfileProps = {
  store: StorefrontStore;
  product: VendorProduct;
};

// ── Styles ───────────────────────────────────────────────────

const panelStyles =
  "mt-14 grid gap-8 bg-store-band px-5 py-8 sm:px-8 lg:mt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16 " +
  "lg:rounded-control lg:px-12 lg:py-12 max-lg:-mx-4 max-lg:sm:-mx-5";
const notesStyles =
  "mt-4 font-heading text-[1.75rem] leading-[1.3] font-medium tracking-[-0.02em] text-store-accent " +
  "lg:mt-5 lg:text-[2.5rem] lg:leading-[1.2]";
const listStyles = "divide-y divide-store-primary/15 border-y border-store-primary/15 text-base";
const rowStyles = "flex min-h-12 items-center justify-between gap-6 py-2.5";
const scentLinkStyles = "font-medium underline underline-offset-4 hover:text-store-accent";

export function FragranceProfile({ store, product }: FragranceProfileProps) {
  const optionNames = product.optionGroups.map(({ name }) => name);
  const details = product.details ?? [];
  const notes = details.find(({ name }) => name === scentNotesLabel)?.value;
  // What the shopper chooses above, such as the bottle size, isn't repeated.
  const rows = details.filter(
    ({ name }) => name !== scentNotesLabel && !optionNames.includes(name),
  );

  if (details.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="product-profile-heading" className={panelStyles}>
      <div>
        <h2 id="product-profile-heading" className={fragranceHeadingStyles}>
          {notes === undefined ? "Product details" : "The scent"}
        </h2>
        {notes !== undefined && <p className={notesStyles}>{notes}</p>}
      </div>

      {rows.length > 0 && (
        <dl className={`${listStyles} self-center`}>
          {rows.map(({ name, value }) => (
            <div key={name} className={rowStyles}>
              <dt className="text-foreground/75">{name}</dt>
              <dd className="text-right font-medium">
                {name === scentFamilyLabel ? (
                  <Link href={storeScentHref(store, value)} className={scentLinkStyles}>
                    {value}
                  </Link>
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
