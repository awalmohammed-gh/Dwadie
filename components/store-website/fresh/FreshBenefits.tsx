import type { ReactElement } from "react";
import {
  BadgeCheck,
  Headphones,
  MessageCircle,
  Scissors,
  Store,
  Truck,
  Zap,
} from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { HangerIcon } from "@/components/ui/HangerIcon";
import type { StoreHighlight, StoreHighlightIcon } from "@/lib/types";

// Template 3 (Fresh) Phase 3: Configurable shopping benefits strip.
//
// Soft Mint (`bg-store-band`, #EDF6E9) rounded panel displaying ONLY the
// services the grocery business has configured (such as Delivery available,
// Store pickup and Direct WhatsApp ordering). Automatically hides when no
// benefits are configured.
//
// Server Component: no client state.

type FreshBenefitsProps = {
  storeName: string;
  benefits: StoreHighlight[];
};

const benefitIcons: Record<StoreHighlightIcon, ReactElement> = {
  delivery: <Truck aria-hidden="true" className="size-6" />,
  pickup: <Store aria-hidden="true" className="size-6" />,
  whatsapp: <MessageCircle aria-hidden="true" className="size-6" />,
  quality: <BadgeCheck aria-hidden="true" className="size-6" />,
  handmade: <Scissors aria-hidden="true" className="size-6" />,
  selection: <Zap aria-hidden="true" className="size-6" />,
  support: <Headphones aria-hidden="true" className="size-6" />,
  sizing: <HangerIcon className="size-6" />,
};

// ── Styles ───────────────────────────────────────────────────

const sectionStyles = "pt-8 lg:pt-10";

const panelStyles =
  "rounded-2xl border border-store-primary/15 bg-store-band px-5 py-5 " +
  "sm:px-7 lg:px-8 lg:py-5.5";

const gridColumnsByCount: Record<number, string> = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

const itemStyles =
  "flex items-center gap-3.5 sm:border-l sm:border-store-primary/15 sm:px-5 " +
  "sm:first:border-l-0 sm:first:pl-0 sm:last:pr-0";

const iconWrapStyles =
  "flex size-11 shrink-0 items-center justify-center rounded-xl bg-surface " +
  "text-store-primary ring-1 ring-store-primary/15";

const titleStyles =
  "font-heading text-[15px] leading-5 font-extrabold text-store-primary";

const descriptionStyles =
  "mt-0.5 text-[13px] leading-4.5 text-foreground/80";

const maxBenefits = 4;

export function FreshBenefits({ storeName, benefits }: FreshBenefitsProps) {
  if (benefits.length === 0) {
    return null;
  }

  const shown = benefits.slice(0, maxBenefits);
  const columns =
    gridColumnsByCount[shown.length] ?? "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <section aria-labelledby="fresh-benefits-heading" className={sectionStyles}>
      <StoreContainer>
        <h2 id="fresh-benefits-heading" className="sr-only">
          Shopping services at {storeName}
        </h2>
        <div className={panelStyles}>
          <ul
            role="list"
            className={`grid grid-cols-1 gap-4 sm:gap-0 ${columns}`}
          >
            {shown.map((benefit) => (
              <li key={benefit.title} className={itemStyles}>
                <span className={iconWrapStyles}>
                  {benefitIcons[benefit.icon]}
                </span>
                <div className="min-w-0">
                  <p className={titleStyles}>{benefit.title}</p>
                  {benefit.description !== undefined && (
                    <p className={descriptionStyles}>{benefit.description}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </StoreContainer>
    </section>
  );
}
