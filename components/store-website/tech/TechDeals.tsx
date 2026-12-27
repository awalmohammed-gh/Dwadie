import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { TechProductLine } from "@/components/store-website/tech/TechProductLine";
import { techSectionSpacing } from "@/components/store-website/tech/techStyles";
import type { StoreProductCard } from "@/lib/types";

// The deals on a Tech homepage (17.33): a panel in the store's main colour
// with the discounted products on white beside the heading. The percentages
// come from the vendor's own prices.
//
// One deal alone is not shown here: it is already beside the hero
// (TechOffer).
//
// Server Component: no client state.

type TechDealsProps = {
  /** The largest discount first (storeDeals). */
  deals: StoreProductCard[];
};

const fewestDeals = 2;
const mostDeals = 6;

// ── Styles ───────────────────────────────────────────────────

const panelStyles =
  "grid gap-4 rounded-xl bg-store-primary p-4 sm:p-5 lg:grid-cols-[15rem_minmax(0,1fr)] " +
  "lg:items-center lg:gap-8 lg:p-6 lg:pl-9";

const headingStyles =
  "font-heading text-[1.75rem] leading-none font-bold tracking-[-0.03em] text-surface lg:text-[2.5rem]";
const textStyles = "mt-2 text-[15px] leading-6 text-surface/90 lg:mt-3";

const listStyles = "grid gap-3 sm:grid-cols-2";
const threeAcross = "xl:grid-cols-3";
const dealStyles = "rounded-lg bg-surface p-3";

export function TechDeals({ deals }: TechDealsProps) {
  const [largest] = deals;
  if (largest === undefined || deals.length < fewestDeals) {
    return null;
  }

  // Three and more than four stand in threes on wide screens.
  const shown = deals.slice(0, mostDeals);
  const listClasses =
    shown.length === 3 || shown.length > 4 ? `${listStyles} ${threeAcross}` : listStyles;

  return (
    <section aria-labelledby="tech-deals-heading" className={techSectionSpacing}>
      <StoreContainer>
        <div className={panelStyles}>
          <div>
            <h2 id="tech-deals-heading" className={headingStyles}>
              Deals
            </h2>
            <p className={textStyles}>
              Up to {discountPercentage(largest.originalPrice, largest.price)}% off in our shop.
            </p>
          </div>

          <ul role="list" className={listClasses}>
            {shown.map((card) => (
              <li key={card.slug} className={dealStyles}>
                <TechProductLine
                  card={card}
                  size="large"
                  label={`${discountPercentage(card.originalPrice, card.price)}% off`}
                />
              </li>
            ))}
          </ul>
        </div>
      </StoreContainer>
    </section>
  );
}
