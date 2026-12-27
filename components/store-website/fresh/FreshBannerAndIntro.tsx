import Image from "next/image";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { SocialPlatformIcon } from "@/components/ui/SocialPlatformIcon";
import type { StorePromotion, StoreStory } from "@/lib/types";

// Template 3 (Fresh) Phase 7: Secondary marketing banner, compact business
// introduction and WhatsApp ordering bar.
//
// Matches the lower half of the Fresh grocery mockup:
//   1. Contained rounded Fresh Green secondary banner promoting a produce
//      or grocery collection (hidden when `promotion` is omitted).
//   2. Compact business introduction explaining what the grocery store
//      offers, showing factual vendor-configured values (if any), optional
//      basket/store photograph and an outlined Orange "Learn More >" link.
//   3. Soft Mint (`bg-store-band`, #EDF6E9) rounded WhatsApp enquiry and
//      ordering banner ("Need Help or Want to Order?").
//
// Server Component: no client state.

type FreshBannerAndIntroProps = {
  storeName: string;
  /** Words that fit what the store sells (freshWords). */
  valuesHeading: string;
  orderWords: string;
  promotion?: StorePromotion;
  promotionHref?: string;
  story: StoreStory;
  aboutHref: string;
  whatsAppHref?: string;
  showPromotion?: boolean;
  showStory?: boolean;
  showWhatsAppHelp?: boolean;
};

// ── Styles: Secondary banner ─────────────────────────────────

const promoOuterStyles = "py-10 lg:py-14";

const promoCardStyles =
  "relative isolate flex min-h-[240px] items-center overflow-hidden " +
  "rounded-2xl bg-store-primary px-6 py-10 text-surface sm:px-10 " +
  "lg:min-h-[280px] lg:px-12";

const promoOverlayStyles =
  "absolute inset-0 -z-10 bg-store-primary/88 " +
  "md:bg-transparent md:bg-linear-to-r md:from-store-primary md:from-38% " +
  "md:via-store-primary/80 md:via-56% md:to-transparent md:to-80%";

const promoHeadingStyles =
  "font-heading text-3xl leading-tight font-extrabold tracking-tight " +
  "text-surface lg:text-[38px]";

const promoTextStyles = "mt-2.5 max-w-md text-base leading-6.5 text-surface/92";

const orangePillStyles =
  "group mt-6 inline-flex min-h-11 items-center justify-center gap-1.5 " +
  "rounded-full bg-[#CE5F14] px-6 py-2.5 text-sm font-bold text-surface " +
  "transition-colors duration-150 hover:bg-[#B55210] " +
  "focus-visible:outline-surface";

// ── Styles: Business introduction ────────────────────────────

const introSectionStyles = "py-12 lg:py-16";

const introThreeColStyles =
  "grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_1fr_1.15fr] lg:gap-10";

const introTwoColStyles =
  "grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12";

const introHeadingStyles =
  "font-heading text-2xl leading-tight font-extrabold tracking-tight " +
  "text-store-primary lg:text-[26px]";

const valuesListStyles = "mt-4 flex flex-col gap-2.5";
const valueRowStyles =
  "flex items-start gap-2.5 text-sm leading-5.5 text-foreground";
const checkIconStyles = "mt-0.5 size-4.5 shrink-0 text-[#CE5F14]";

const photoWrapStyles =
  "relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-store-band";

const rightColBorderStyles =
  "lg:border-l lg:border-border lg:pl-10";

const paragraphStyles = "mt-3 text-[15px] leading-6.5 text-muted-foreground";

const learnMoreStyles =
  "group mt-5 inline-flex min-h-10 items-center gap-1.5 rounded-full border " +
  "border-[#CE5F14] px-5 py-2 text-sm font-bold text-[#CE5F14] " +
  "transition-colors duration-150 hover:bg-[#CE5F14] hover:text-surface";

// ── Styles: Soft Mint WhatsApp strip ─────────────────────────

const whatsAppOuterStyles = "pb-16 lg:pb-20";

const whatsAppCardStyles =
  "flex flex-col gap-4 rounded-2xl border border-store-primary/15 " +
  "bg-store-band px-6 py-5 sm:flex-row sm:items-center sm:justify-between " +
  "lg:px-8 lg:py-6";

const whatsAppLeftStyles = "flex items-center gap-4";

const whatsAppDividerStyles =
  "hidden h-10 w-px bg-store-primary/15 sm:block";

const whatsAppHeadingStyles =
  "font-heading text-lg font-extrabold text-foreground lg:text-xl";

const whatsAppSubStyles = "mt-0.5 text-sm leading-5.5 text-foreground/80";

const whatsAppButtonStyles =
  "group inline-flex min-h-11 w-fit shrink-0 items-center justify-center " +
  "gap-2 rounded-full bg-store-primary px-6 py-2.5 text-sm font-bold " +
  "text-surface transition-colors duration-150 hover:bg-store-primary-hover";

export function FreshBannerAndIntro({
  storeName,
  valuesHeading,
  orderWords,
  promotion,
  promotionHref,
  story,
  aboutHref,
  whatsAppHref,
  showPromotion = true,
  showStory = true,
  showWhatsAppHelp = true,
}: FreshBannerAndIntroProps) {
  const canShowPromo =
    showPromotion && promotion !== undefined && promotionHref !== undefined;
  const firstParagraph = story.paragraphs[0];
  const hasValues = story.values.length > 0;
  const canShowStory =
    showStory && (story.heading.trim() !== "" || firstParagraph !== undefined);
  const canShowWhatsApp = showWhatsAppHelp && whatsAppHref !== undefined;

  return (
    <>
      {canShowPromo && promotion !== undefined && promotionHref !== undefined && (
        <section
          aria-labelledby="fresh-promo-heading"
          className={promoOuterStyles}
        >
          <StoreContainer>
            <div className={promoCardStyles}>
              {promotion.image !== undefined && (
                <>
                  <Image
                    src={promotion.image.src}
                    alt={promotion.image.alt}
                    fill
                    sizes="(min-width: 1320px) 1224px, 100vw"
                    className="-z-20 object-cover object-right lg:object-center"
                  />
                  <div aria-hidden="true" className={promoOverlayStyles} />
                </>
              )}

              <div className="max-w-md">
                <h2 id="fresh-promo-heading" className={promoHeadingStyles}>
                  {promotion.heading}
                </h2>
                {promotion.text !== undefined && (
                  <p className={promoTextStyles}>{promotion.text}</p>
                )}
                <Link href={promotionHref} className={orangePillStyles}>
                  <span>{promotion.action.label}</span>
                  <ChevronRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </StoreContainer>
        </section>
      )}

      {canShowStory && (
        <section
          aria-labelledby="fresh-intro-heading"
          className={introSectionStyles}
        >
          <StoreContainer>
            {hasValues && story.image !== undefined ? (
              <div className={introThreeColStyles}>
                <div>
                  <h2 className={introHeadingStyles}>
                    {valuesHeading}
                  </h2>
                  <ul role="list" className={valuesListStyles}>
                    {story.values.slice(0, 4).map((value) => (
                      <li key={value.title} className={valueRowStyles}>
                        <Check aria-hidden="true" className={checkIconStyles} />
                        <span>
                          <strong className="font-semibold">
                            {value.title}:
                          </strong>{" "}
                          {value.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={photoWrapStyles}>
                  <Image
                    src={story.image.src}
                    alt={story.image.alt}
                    fill
                    sizes="(min-width: 1024px) 380px, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className={rightColBorderStyles}>
                  <h3 id="fresh-intro-heading" className={introHeadingStyles}>
                    {story.heading || `About ${storeName}`}
                  </h3>
                  {firstParagraph !== undefined && (
                    <p className={paragraphStyles}>{firstParagraph}</p>
                  )}
                  <Link href={aboutHref} className={learnMoreStyles}>
                    <span>Learn More</span>
                    <ChevronRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            ) : (
              <div className={introTwoColStyles}>
                {story.image !== undefined && (
                  <div className={photoWrapStyles}>
                    <Image
                      src={story.image.src}
                      alt={story.image.alt}
                      fill
                      sizes="(min-width: 1024px) 560px, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div>
                  <h2 id="fresh-intro-heading" className={introHeadingStyles}>
                    {story.heading || `About ${storeName}`}
                  </h2>
                  {firstParagraph !== undefined && (
                    <p className={paragraphStyles}>{firstParagraph}</p>
                  )}
                  <Link href={aboutHref} className={learnMoreStyles}>
                    <span>Learn More</span>
                    <ChevronRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            )}
          </StoreContainer>
        </section>
      )}

      {canShowWhatsApp && whatsAppHref !== undefined && (
        <section
          aria-label="Questions and orders on WhatsApp"
          className={whatsAppOuterStyles}
        >
          <StoreContainer>
            <div className={whatsAppCardStyles}>
              <div className={whatsAppLeftStyles}>
                <SocialPlatformIcon
                  platform="whatsapp"
                  className="size-9 shrink-0"
                />
                <div aria-hidden="true" className={whatsAppDividerStyles} />
                <div>
                  <h2 className={whatsAppHeadingStyles}>
                    Need Help or Want to Order?
                  </h2>
                  <p className={whatsAppSubStyles}>
                    Chat with us on WhatsApp for product enquiries and to place{" "}
                    {orderWords}.
                  </p>
                </div>
              </div>

              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className={whatsAppButtonStyles}
              >
                <SocialPlatformIcon platform="whatsapp" className="size-4.5" />
                <span>Order via WhatsApp</span>
                <span className="sr-only"> (opens WhatsApp in a new tab)</span>
                <ChevronRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </StoreContainer>
        </section>
      )}
    </>
  );
}
