import { Zap } from "lucide-react";
import { HeroActions } from "@/components/landing/HeroActions";
import { PageContainer } from "@/components/layout/PageContainer";
import { HeroProductMockup } from "./HeroProductMockup";

const sectionStyles = "relative overflow-hidden py-11 sm:py-14 lg:py-18";
const gridStyles = "grid grid-cols-1 items-center gap-10 xl:grid-cols-2";

const badgeStyles =
  "inline-flex max-w-full items-center gap-2 rounded-full border border-border " +
  "bg-surface/90 py-1 pr-3.5 pl-1 text-xs font-medium text-foreground shadow-2xs";
const badgeIconCircleStyles =
  "flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-primary";
const badgeIconStyles = "size-3 fill-current";

const headingStyles =
  "mt-5 font-heading font-extrabold leading-[1.1] tracking-[-0.025em] text-foreground " +
  "text-[2.15rem] sm:text-[2.65rem] lg:text-[2.85rem]";
const headingLineStyles = "block";

const descriptionStyles =
  "mt-4 max-w-xl leading-relaxed text-muted-foreground text-[0.95rem] sm:text-base";

const actionsSpacing = "mt-7";

export function LandingHeroSection() {
  return (
    <section className={sectionStyles}>
      <PageContainer>
        <div className={gridStyles}>
          <div>
            <p className={badgeStyles}>
              <span aria-hidden="true" className={badgeIconCircleStyles}>
                <Zap className={badgeIconStyles} />
              </span>
              <span>Create your store in 5 minutes · No coding needed</span>
            </p>

            <h1 className={headingStyles}>
              <span className={headingLineStyles}>
                Create your online store.
              </span>
              <span className={headingLineStyles}>Manage it easily.</span>
              <span className={headingLineStyles}>
                Sell directly on WhatsApp.
              </span>
            </h1>

            <p className={descriptionStyles}>
              Dwadie gives African small businesses a fully-branded storefront
              and an all-in-one dashboard to manage products, track views, and
              receive direct WhatsApp orders, with zero transaction fees.
            </p>

            <HeroActions className={actionsSpacing} />
          </div>

          <div>
            <HeroProductMockup />
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
