import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  techArrowStyles,
  techHeadingStyles,
  techSectionSpacing,
  techTextLinkStyles,
} from "@/components/store-website/tech/techStyles";
import { SocialPlatformIcon } from "@/components/ui/SocialPlatformIcon";
import type { StoreStory } from "@/lib/types";

// The end of a Tech homepage (17.33), before the footer:
//
//   the shop       its photo, its introduction, and what it stands for set
//                  out like a specification: the point on the left, the
//                  detail on the right, a line between each
//   the questions  a grey band that opens a WhatsApp chat, with how soon the
//                  shop says it replies
//
// Every word about the shop is the vendor's own.
//
// Server Component: no client state.

type TechBrandIntroProps = {
  story: StoreStory;
  aboutHref: string;
  whatsAppHref?: string;
  /** How soon the store replies, in its own words. */
  responseTime: string;
  showStory?: boolean;
  showWhatsAppHelp?: boolean;
};

// ── Styles: the shop ─────────────────────────────────────────

const spreadStyles = "grid gap-6 md:grid-cols-12 md:gap-8 lg:items-center lg:gap-14";

// Not wider than 480px: many vendors' photos are no larger than that.
const photoFrameStyles =
  "relative aspect-[4/3] overflow-hidden rounded-xl bg-store-band sm:max-w-120 " +
  "md:col-span-5 md:aspect-square md:max-w-none";
const wordsStyles = "md:col-span-7";
const wordsAloneStyles = "md:col-span-9";

const textStyles = "mt-3 max-w-2xl text-base leading-7 text-foreground/80";

// One row a point: the title, then the detail beside it from 1024px.
const specificationStyles = "mt-6 border-b border-border lg:mt-8";
const specificationRow =
  "grid gap-0.5 border-t border-border py-3.5 text-[15px] leading-6 lg:grid-cols-[13rem_1fr] lg:gap-6";
const pointStyles = "font-semibold text-foreground";
const detailStyles = "text-muted-foreground";

// ── Styles: the questions band ───────────────────────────────

const helpBandStyles = "bg-store-band py-9 lg:py-12";
const helpRowStyles =
  "flex flex-col items-start gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10";
const helpTextStyles = "mt-1.5 max-w-xl text-[15px] leading-6 text-muted-foreground";
const helpButtonStyles =
  "inline-flex min-h-12 shrink-0 items-center gap-2.5 rounded-control bg-store-action px-5 " +
  "py-3 text-[15px] font-semibold text-surface transition-colors duration-150 " +
  "hover:bg-store-action-hover";

export function TechBrandIntro({
  story,
  aboutHref,
  whatsAppHref,
  responseTime,
  showStory = true,
  showWhatsAppHelp = true,
}: TechBrandIntroProps) {
  const firstParagraph = story.paragraphs[0];
  const hasStory =
    showStory && (story.heading.trim() !== "" || firstParagraph !== undefined);

  // The year the shop opened is one more line of the specification.
  const specification = story.values.map((value) => ({
    point: value.title,
    detail: value.text,
  }));
  if (story.foundedYear !== undefined) {
    specification.unshift({ point: "Open since", detail: String(story.foundedYear) });
  }

  let wordsClasses = wordsStyles;
  if (story.image === undefined) {
    wordsClasses = wordsAloneStyles;
  }

  return (
    <>
      {hasStory && (
        <section aria-labelledby="tech-story-heading" className={techSectionSpacing}>
          <StoreContainer>
            <div className={spreadStyles}>
              {story.image !== undefined && (
                <div className={photoFrameStyles}>
                  <Image
                    src={story.image.src}
                    alt={story.image.alt}
                    fill
                    sizes="480px"
                    className="object-cover object-[center_15%]"
                  />
                </div>
              )}

              <div className={wordsClasses}>
                <h2 id="tech-story-heading" className={techHeadingStyles}>
                  {story.heading}
                </h2>
                {firstParagraph !== undefined && (
                  <p className={textStyles}>{firstParagraph}</p>
                )}

                {specification.length > 0 && (
                  <dl className={specificationStyles}>
                    {specification.map(({ point, detail }) => (
                      <div key={point} className={specificationRow}>
                        <dt className={pointStyles}>{point}</dt>
                        <dd className={detailStyles}>{detail}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                <Link href={aboutHref} className={`mt-3 ${techTextLinkStyles}`}>
                  More about us
                  <ArrowRight aria-hidden="true" className={techArrowStyles} />
                </Link>
              </div>
            </div>
          </StoreContainer>
        </section>
      )}

      {showWhatsAppHelp && whatsAppHref !== undefined && (
        <section aria-labelledby="tech-help-heading" className={helpBandStyles}>
          <StoreContainer>
            <div className={helpRowStyles}>
              <div>
                <h2 id="tech-help-heading" className={techHeadingStyles}>
                  Not sure which one to get? Ask us.
                </h2>
                <p className={helpTextStyles}>{responseTime}</p>
              </div>
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className={helpButtonStyles}
              >
                <SocialPlatformIcon platform="whatsapp" className="size-5" />
                Chat on WhatsApp
                <span className="sr-only"> (opens WhatsApp in a new tab)</span>
              </a>
            </div>
          </StoreContainer>
        </section>
      )}
    </>
  );
}
