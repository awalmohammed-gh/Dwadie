import { StoreContainer } from "@/components/store-website/StoreContainer";
import { TechProductLine } from "@/components/store-website/tech/TechProductLine";
import { techSectionSpacing } from "@/components/store-website/tech/techStyles";
import type { StoreLowPrices } from "@/lib/store-home";

// "Under GH₵500" on a Tech homepage (17.33): the price in large figures and
// the store's cheapest products beside it. The limit depends on the store's
// own prices (storeLowPrices).
//
// Server Component: no client state.

// ── Styles ───────────────────────────────────────────────────

const layoutStyles =
  "grid gap-4 rounded-xl bg-store-band p-4 sm:p-5 lg:grid-cols-[15rem_minmax(0,1fr)] " +
  "lg:items-center lg:gap-8 lg:p-6 lg:pl-9";

const headingStyles = "font-heading leading-none font-bold tracking-[-0.03em] text-foreground";
const underStyles = "mr-1 text-lg lg:block lg:text-xl";
const figureStyles = "text-[1.75rem] whitespace-nowrap lg:mt-1.5 lg:block lg:text-[2.5rem]";

const listStyles = "grid gap-2.5 sm:grid-cols-2 sm:gap-3";
const itemStyles = "rounded-lg bg-surface p-2.5";

export function TechLowPrices({ limit, cards }: StoreLowPrices) {
  return (
    <section aria-labelledby="tech-low-prices-heading" className={techSectionSpacing}>
      <StoreContainer>
        <div className={layoutStyles}>
          <h2 id="tech-low-prices-heading" className={headingStyles}>
            <span className={underStyles}>Under</span>{" "}
            <span className={figureStyles}>GH₵{limit.toLocaleString("en-GH")}</span>
          </h2>

          <ul role="list" className={listStyles}>
            {cards.map((card) => (
              <li key={card.slug} className={itemStyles}>
                <TechProductLine card={card} />
              </li>
            ))}
          </ul>
        </div>
      </StoreContainer>
    </section>
  );
}
