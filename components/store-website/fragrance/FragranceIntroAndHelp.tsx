import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  fragranceArrowStyles,
  fragranceDarkButtonStyles,
  fragranceTextLinkStyles,
} from "@/components/store-website/fragrance/fragranceStyles";

// The last strip of a Fragrance homepage, on cream: what the store is, then
// help with choosing and a WhatsApp button. Each half has its own switch in
// the vendor's settings.
//
// Server Component: no client state.

type FragranceIntroAndHelpProps = {
  storeName: string;
  description: string;
  aboutHref: string;
  helpHeading: string;
  whatsAppHref?: string;
  showIntro: boolean;
  showHelp: boolean;
};

// ── Styles ───────────────────────────────────────────────────

const stripStyles = "bg-store-band py-9 lg:py-11";
const rowStyles =
  "grid gap-8 md:grid-cols-2 md:gap-0 md:[&>div+div]:border-l " +
  "md:[&>div+div]:border-store-primary/15 md:[&>div+div]:pl-8 lg:[&>div+div]:pl-14";
const headingStyles = "font-heading text-xl leading-7 font-semibold text-foreground lg:text-2xl";
const textStyles = "mt-1.5 max-w-[30rem] text-base leading-7 text-foreground/80";
const helpStyles = "flex flex-wrap items-center justify-between gap-x-6 gap-y-4 xl:flex-nowrap";

export function FragranceIntroAndHelp({
  storeName,
  description,
  aboutHref,
  helpHeading,
  whatsAppHref,
  showIntro,
  showHelp,
}: FragranceIntroAndHelpProps) {
  const hasHelp = showHelp && whatsAppHref !== undefined;
  if (!showIntro && !hasHelp) {
    return null;
  }

  return (
    <section aria-label={`About ${storeName}`} className={stripStyles}>
      <StoreContainer>
        <div className={rowStyles}>
          {showIntro && (
            <div className="md:pr-8">
              <h2 className={headingStyles}>{storeName} on Dwadie</h2>
              <p className={textStyles}>{description}</p>
              <Link href={aboutHref} className={`${fragranceTextLinkStyles} text-store-accent`}>
                Our story
                <ArrowRight aria-hidden="true" className={fragranceArrowStyles} />
              </Link>
            </div>
          )}

          {hasHelp && (
            <div className={helpStyles}>
              <div className="min-w-0">
                <h2 className={headingStyles}>{helpHeading}</h2>
                <p className={textStyles}>Chat with us on WhatsApp for quick recommendations.</p>
              </div>
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className={fragranceDarkButtonStyles}
              >
                <WhatsAppIcon className="size-5" />
                Order on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          )}
        </div>
      </StoreContainer>
    </section>
  );
}
