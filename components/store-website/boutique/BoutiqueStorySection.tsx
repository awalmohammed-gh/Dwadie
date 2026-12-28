import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  boutiqueArrowStyles,
  boutiqueSectionHeadingStyles,
} from "@/components/store-website/boutique/boutiqueStyles";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import type { StoreStory } from "@/lib/types";

// The end of a Boutique homepage, before the footer, on one soft band:
//
//   the story   the photo, the vendor's heading in small letters, the store's
//               name and the first paragraph
//   the help    "Need help choosing?" with a button that opens a WhatsApp chat
//
// Every word about the store comes from the vendor's "Our story" and "Contact"
// tabs.
//
// Server Component: no client state.

type BoutiqueStorySectionProps = {
  storeName: string;
  story: StoreStory;
  aboutHref: string;
  whatsAppHref?: string;
  /** How soon the store replies, in its own words. */
  responseTime: string;
  showStory: boolean;
  showWhatsAppHelp: boolean;
};

// ── Styles ───────────────────────────────────────────────────

const bandStyles = "mt-5 bg-store-band/45 max-lg:pb-8 lg:mt-7";
const layoutStyles = "lg:flex lg:items-stretch";

const photoStyles =
  "relative aspect-5/2 overflow-hidden max-lg:-mx-4 sm:max-lg:-mx-5 " +
  "lg:aspect-auto lg:min-h-60 lg:w-[36%] lg:shrink-0";

const partStyles = "pt-7 lg:flex lg:flex-col lg:items-start lg:justify-center lg:py-8";
const storyStyles = `${partStyles} lg:min-w-0 lg:flex-1 lg:px-9 xl:px-12`;
// Alone, a part starts at the page's edge.
const firstPartStyles = "lg:pl-0! xl:pl-0!";
const helpStyles = `${partStyles} lg:w-80 lg:shrink-0 xl:w-88`;
const helpBesideStyles =
  "max-lg:mt-7 max-lg:border-t max-lg:border-foreground/15 " +
  "lg:my-8 lg:border-l lg:border-foreground/20 lg:py-0 lg:pl-9 xl:pl-12";

const eyebrowStyles =
  "mb-2 text-[11px] leading-4 font-semibold tracking-[0.12em] text-store-action uppercase";
const storyTextStyles = "mt-2 max-w-lg text-[15px] leading-6 text-foreground/85";
const aboutLinkStyles =
  "group mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-store-action " +
  "transition-colors duration-150 hover:text-store-action-hover";
const aboutWordsStyles = "border-b border-store-action/50 pb-0.5 group-hover:border-current";

const helpHeadingStyles =
  "flex items-center gap-2.5 font-heading text-xl leading-tight font-medium tracking-[-0.01em]";
const helpTextStyles = "mt-2 max-w-sm text-sm leading-6 text-foreground/85";
const chatButtonStyles =
  "group mt-4 inline-flex min-h-11 items-center gap-2.5 rounded-sm bg-store-action px-5 text-sm " +
  "font-semibold text-surface transition-colors duration-150 hover:bg-store-action-hover";

export function BoutiqueStorySection({
  storeName,
  story,
  aboutHref,
  whatsAppHref,
  responseTime,
  showStory,
  showWhatsAppHelp,
}: BoutiqueStorySectionProps) {
  const showHelp = showWhatsAppHelp && whatsAppHref !== undefined;
  if (!showStory && !showHelp) {
    return null;
  }

  return (
    <section aria-label={`About ${storeName}`} className={bandStyles}>
      <StoreContainer>
        <div className={layoutStyles}>
          {showStory && story.image !== undefined && (
            <div className={photoStyles}>
              <Image
                src={story.image.src}
                alt={story.image.alt}
                fill
                sizes="(min-width: 1024px) 36vw, 100vw"
                className="object-cover object-[50%_35%]"
              />
            </div>
          )}

          {showStory && (
            <div
              className={
                story.image === undefined ? `${storyStyles} ${firstPartStyles}` : storyStyles
              }
            >
              <p className={eyebrowStyles}>{story.heading}</p>
              <h2 className={boutiqueSectionHeadingStyles}>{storeName}</h2>
              {story.paragraphs[0] !== undefined && (
                <p className={storyTextStyles}>{story.paragraphs[0]}</p>
              )}
              <Link href={aboutHref} className={aboutLinkStyles}>
                <span className={aboutWordsStyles}>About us</span>
                <ArrowRight aria-hidden="true" strokeWidth={1.75} className={boutiqueArrowStyles} />
              </Link>
            </div>
          )}

          {showHelp && (
            <div className={showStory ? `${helpStyles} ${helpBesideStyles}` : helpStyles}>
              <h2 className={helpHeadingStyles}>
                <WhatsAppIcon className="size-6 shrink-0 text-store-action" />
                Need help choosing?
              </h2>
              <p className={helpTextStyles}>
                Ask us about products, sizes or style. {responseTime}
              </p>
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className={chatButtonStyles}
              >
                Chat on WhatsApp
                <ArrowRight aria-hidden="true" strokeWidth={1.75} className={boutiqueArrowStyles} />
                <span className="sr-only"> (opens WhatsApp in a new tab)</span>
              </a>
            </div>
          )}
        </div>
      </StoreContainer>
    </section>
  );
}
