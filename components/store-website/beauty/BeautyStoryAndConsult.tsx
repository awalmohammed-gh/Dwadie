import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { SocialPlatformIcon } from "@/components/ui/SocialPlatformIcon";
import type { StoreStory } from "@/lib/types";

// Template 4 (Beauty) Phase 6 & Phase 7: Brand story and WhatsApp consultation.
//
// Matches the bottom two-column split of the Beauty template mockup:
//   - Left (Phase 6: Brand story): authentic ingredient or brand photograph
//     beside a Fraunces serif heading ("Our Story"), genuine business
//     narrative and a warm dusty-berry "Learn More ->" button link.
//   - Right (Phase 7: WhatsApp consultation): welcoming consultation prompt
//     ("Need Help? Chat with Us on WhatsApp") where customers can ask
//     questions about products before ordering, paired with a Deep Plum CTA.
//
// Server Component: no client state.

type BeautyStoryAndConsultProps = {
  story: StoreStory;
  aboutHref: string;
  whatsAppHref?: string;
  showStory?: boolean;
  showWhatsAppHelp?: boolean;
};

// ── Styles ───────────────────────────────────────────────────

const sectionStyles = "py-14 lg:py-22";

const pairedGridStyles =
  "grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-0";

const singleWrapStyles = "max-w-3xl";

const storyColPairedStyles = "lg:col-span-7 lg:pr-10";

const storyInnerStyles =
  "grid grid-cols-1 items-center gap-6 sm:grid-cols-[220px_1fr] xl:grid-cols-[250px_1fr]";

const photoBoxStyles =
  "relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-store-band";

const headingStyles =
  "font-heading text-2xl leading-tight font-semibold text-store-primary " +
  "lg:text-[30px]";

const paragraphStyles =
  "mt-2.5 text-sm leading-6.5 text-[#292529]/85 lg:text-[15px]";

const learnMoreStyles =
  "group mt-5 inline-flex min-h-10 items-center justify-center gap-2 " +
  "rounded-xl bg-[#9B5560] px-4.5 py-2 text-xs font-semibold text-surface " +
  "transition-colors duration-150 hover:bg-[#84454F]";

// Right consultation column with subtle vertical rule on desktop.
const consultColPairedStyles =
  "border-t border-border pt-8 lg:col-span-5 lg:border-t-0 lg:border-l " +
  "lg:pt-0 lg:pl-10";

const consultRowStyles = "flex items-start gap-4";

const consultHeadingStyles =
  "font-heading text-xl leading-snug font-semibold text-store-primary " +
  "lg:text-[23px]";

const consultTextStyles =
  "mt-2 max-w-sm text-sm leading-6 text-muted-foreground";

const consultButtonStyles =
  "group mt-5 inline-flex min-h-11 items-center justify-center gap-2 " +
  "rounded-full bg-store-primary px-6 py-2.5 text-xs font-semibold " +
  "tracking-wide text-surface transition-colors duration-150 " +
  "hover:bg-store-primary-hover";

export function BeautyStoryAndConsult({
  story,
  aboutHref,
  whatsAppHref,
  showStory = true,
  showWhatsAppHelp = true,
}: BeautyStoryAndConsultProps) {
  const firstParagraph = story.paragraphs[0];
  const hasStory =
    showStory && (story.heading.trim() !== "" || firstParagraph !== undefined);
  const hasConsult = showWhatsAppHelp && whatsAppHref !== undefined;

  if (!hasStory && !hasConsult) {
    return null;
  }

  const isPaired = hasStory && hasConsult;

  return (
    <section
      aria-label="Brand story and product consultation"
      className={sectionStyles}
    >
      <StoreContainer>
        <div className={isPaired ? pairedGridStyles : singleWrapStyles}>
          {hasStory && (
            <div className={isPaired ? storyColPairedStyles : undefined}>
              <div
                className={
                  story.image !== undefined ? storyInnerStyles : undefined
                }
              >
                {story.image !== undefined && (
                  <div className={photoBoxStyles}>
                    <Image
                      src={story.image.src}
                      alt={story.image.alt}
                      fill
                      sizes="(min-width: 640px) 250px, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}

                <div>
                  <h2 className={headingStyles}>{story.heading}</h2>
                  {firstParagraph !== undefined && (
                    <p className={paragraphStyles}>{firstParagraph}</p>
                  )}
                  <Link href={aboutHref} className={learnMoreStyles}>
                    <span>Learn More</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {hasConsult && whatsAppHref !== undefined && (
            <div className={isPaired ? consultColPairedStyles : undefined}>
              <div className={consultRowStyles}>
                <SocialPlatformIcon
                  platform="whatsapp"
                  className="mt-1 size-10 shrink-0"
                />

                <div className="min-w-0 flex-1">
                  <h2 className={consultHeadingStyles}>
                    Need Help?
                    <span className="block">Chat with Us on WhatsApp</span>
                  </h2>
                  <p className={consultTextStyles}>
                    Have a question about ingredients or need product guidance
                    before ordering? We are happy to help.
                  </p>

                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={consultButtonStyles}
                  >
                    <span>Ask on WhatsApp</span>
                    <span className="sr-only">
                      {" "}
                      (opens WhatsApp in a new tab)
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </StoreContainer>
    </section>
  );
}
