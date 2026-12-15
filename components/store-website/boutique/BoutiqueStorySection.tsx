import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { SocialPlatformIcon } from "@/components/ui/SocialPlatformIcon";
import type { StoreStory } from "@/lib/types";

// Template 2 (Boutique) Phase 6: Editorial brand story and WhatsApp bar.
//
// Introduces the fashion label with lifestyle/atelier photography on the
// left, a Fraunces serif heading, short narrative and underlined
// "Read our story ->" link on the right, followed by the soft-beige
// editorial WhatsApp assistance strip shown in the Boutique mockup.
//
// Server Component: no client state.

type BoutiqueStorySectionProps = {
  story: StoreStory;
  aboutHref: string;
  whatsAppHref?: string;
  showStory?: boolean;
  showWhatsAppHelp?: boolean;
};

// ── Styles ───────────────────────────────────────────────────

const storySectionStyles = "py-14 lg:py-22";

const storyGridStyles =
  "grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14";

const photoBoxStyles =
  "relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-store-band " +
  "lg:col-span-6";

const copyColStyles = "lg:col-span-6";

const headingStyles =
  "font-heading text-3xl leading-tight font-semibold tracking-[-0.01em] " +
  "text-foreground lg:text-[36px]";

const paragraphStyles =
  "mt-4 max-w-xl text-base leading-7 text-muted-foreground";

const readStoryLinkStyles =
  "group mt-6 inline-flex min-h-11 items-center gap-2 text-[15px] " +
  "font-semibold text-store-action underline decoration-store-action/60 " +
  "underline-offset-6 transition-colors duration-150 " +
  "hover:text-store-action-hover";

// Soft-beige editorial WhatsApp assistance bar above the dark charcoal footer.
const whatsAppOuterStyles = "pb-16 lg:pb-22";

const whatsAppBarStyles =
  "flex flex-col gap-4 rounded-xl bg-store-band/60 px-6 py-5 " +
  "sm:flex-row sm:items-center sm:justify-between lg:px-9 lg:py-6";

const whatsAppLeftClusterStyles =
  "flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6";

const whatsAppTitleWrapStyles = "flex items-center gap-3";

const whatsAppTitleStyles =
  "font-heading text-xl font-semibold text-foreground lg:text-[22px]";

const whatsAppDividerStyles =
  "hidden h-9 w-px bg-foreground/15 sm:block";

const whatsAppCopyStyles = "text-sm leading-6 text-muted-foreground";

const whatsAppCtaStyles =
  "group inline-flex min-h-11 w-fit shrink-0 items-center justify-center " +
  "gap-2 rounded-md bg-store-action px-5 py-2.5 text-sm font-medium " +
  "text-surface transition-colors duration-150 hover:bg-store-action-hover";

export function BoutiqueStorySection({
  story,
  aboutHref,
  whatsAppHref,
  showStory = true,
  showWhatsAppHelp = true,
}: BoutiqueStorySectionProps) {
  const firstParagraph = story.paragraphs[0];
  const hasStory = showStory && (story.heading.trim() !== "" || firstParagraph !== undefined);
  const hasWhatsApp = showWhatsAppHelp && whatsAppHref !== undefined;

  return (
    <>
      {hasStory && (
        <section
          aria-labelledby="boutique-story-heading"
          className={storySectionStyles}
        >
          <StoreContainer>
            <div className={storyGridStyles}>
              {story.image !== undefined && (
                <div className={photoBoxStyles}>
                  <Image
                    src={story.image.src}
                    alt={story.image.alt}
                    fill
                    sizes="(min-width: 1024px) 600px, 100vw"
                    className="object-cover"
                  />
                </div>
              )}

              <div
                className={
                  story.image !== undefined ? copyColStyles : "lg:col-span-8"
                }
              >
                <h2 id="boutique-story-heading" className={headingStyles}>
                  {story.heading}
                </h2>

                {firstParagraph !== undefined && (
                  <p className={paragraphStyles}>{firstParagraph}</p>
                )}

                <Link href={aboutHref} className={readStoryLinkStyles}>
                  <span>Read our story</span>
                  <ArrowRight
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="size-4 transition-transform duration-150 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </StoreContainer>
        </section>
      )}

      {hasWhatsApp && whatsAppHref !== undefined && (
        <section
          aria-label="Order or ask on WhatsApp"
          className={whatsAppOuterStyles}
        >
          <StoreContainer>
            <div className={whatsAppBarStyles}>
              <div className={whatsAppLeftClusterStyles}>
                <div className={whatsAppTitleWrapStyles}>
                  <SocialPlatformIcon
                    platform="whatsapp"
                    className="size-7 shrink-0"
                  />
                  <p className={whatsAppTitleStyles}>Order via WhatsApp</p>
                </div>

                <div aria-hidden="true" className={whatsAppDividerStyles} />

                <p className={whatsAppCopyStyles}>
                  Need help with sizing or ready to place an order? Chat with
                  us on WhatsApp for quick assistance.
                </p>
              </div>

              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className={whatsAppCtaStyles}
              >
                <span>Chat on WhatsApp</span>
                <span className="sr-only"> (opens WhatsApp in a new tab)</span>
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.75}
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
