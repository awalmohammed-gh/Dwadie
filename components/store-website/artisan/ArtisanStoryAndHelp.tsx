import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  artisanButtonStyles,
  artisanDots,
  artisanSectionHeadingStyles,
  artisanTextLinkStyles,
} from "@/components/store-website/artisan/artisanStyles";
import type { StoreStory } from "@/lib/types";

// The end of an Artisan homepage (17.59): the start of the store's story beside
// its photo, and under a line of dots a way to ask for help on WhatsApp. The
// vendor can switch each of them off.
//
// Every word about the store comes from the vendor's "Our story" and "Contact"
// tabs.
//
// Server Component: no state.

type ArtisanStoryAndHelpProps = {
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

const withPhotoStyles =
  "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16 xl:gap-24";
const photoStyles = "relative aspect-3/2 overflow-hidden rounded-xl bg-store-band lg:aspect-square";
const wordsStyles = "flex flex-col gap-8 max-lg:pt-7 lg:gap-10";
const storyTextStyles = "mt-4 text-base leading-7 text-foreground/85 lg:text-lg lg:leading-8";

const helpStyles = "flex flex-wrap items-center justify-between gap-x-8 gap-y-5";
const helpUnderStoryStyles = `${helpStyles} border-t-2 ${artisanDots} pt-8 lg:pt-10`;
const helpHeadingStyles = "font-heading text-xl leading-7 font-semibold lg:text-[22px]";

export function ArtisanStoryAndHelp({
  storeName,
  story,
  aboutHref,
  whatsAppHref,
  responseTime,
  showStory,
  showWhatsAppHelp,
}: ArtisanStoryAndHelpProps) {
  const showHelp = showWhatsAppHelp && whatsAppHref !== undefined;
  if (!showStory && !showHelp) {
    return null;
  }

  const photo = showStory ? story.image : undefined;

  return (
    <section aria-label={`About ${storeName}`}>
      <StoreContainer>
        <div className={photo && withPhotoStyles}>
          {photo !== undefined && (
            <div className={photoStyles}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
          )}

          <div className={wordsStyles}>
            {showStory && (
              <div className="max-w-176">
                <h2 className={artisanSectionHeadingStyles}>{story.heading}</h2>
                {story.paragraphs[0] !== undefined && (
                  <p className={storyTextStyles}>{story.paragraphs[0]}</p>
                )}
                <Link href={aboutHref} className={`${artisanTextLinkStyles} mt-3 gap-2`}>
                  Read our story
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            )}

            {showHelp && (
              <div className={showStory ? helpUnderStoryStyles : helpStyles}>
                <div className="max-w-96">
                  <h2 className={helpHeadingStyles}>Need help choosing something?</h2>
                  <p className="mt-1 text-[15px] leading-6 text-muted-foreground">{responseTime}</p>
                </div>
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={artisanButtonStyles}
                >
                  <WhatsAppIcon className="size-5 shrink-0" />
                  Chat on WhatsApp
                  <span className="sr-only"> (opens WhatsApp in a new tab)</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </StoreContainer>
    </section>
  );
}
