import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  beautyArrowStyles,
  beautyButtonStyles,
  beautyHeadingStyles,
  beautyTextLinkStyles,
} from "@/components/store-website/beauty/beautyStyles";
import type { StoreStory } from "@/lib/types";

// The end of a Beauty homepage (17.35), on a blush band just above the footer:
// the store's story on the left and help on WhatsApp on the right. Either one
// can be switched off, and the other then has the width.
//
// Server Component: only words, a photo and links.

type BeautyStoryAndHelpProps = {
  story: StoreStory;
  aboutHref: string;
  whatsAppHref?: string;
  /** How soon the store replies, in the vendor's words. */
  responseTime: string;
  showStory: boolean;
  showWhatsAppHelp: boolean;
};

// ── Styles ───────────────────────────────────────────────────

const bandStyles = "bg-store-band py-14 lg:py-20";
const bothStyles =
  "grid gap-12 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:items-center lg:gap-0";

const storyStyles = "grid items-center gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12";
const photoFrameStyles = "relative aspect-[4/3] overflow-hidden rounded-xl bg-store-primary-soft";

const helpBesideStory =
  "border-t border-store-primary/15 pt-12 lg:ml-14 lg:border-t-0 lg:border-l lg:py-4 lg:pl-14";
const textStyles = "mt-3 max-w-[34rem] text-base leading-7 text-foreground/85";

export function BeautyStoryAndHelp({
  story,
  aboutHref,
  whatsAppHref,
  responseTime,
  showStory,
  showWhatsAppHelp,
}: BeautyStoryAndHelpProps) {
  const [firstParagraph] = story.paragraphs;
  const hasStory = showStory && firstParagraph !== undefined;
  const hasHelp = showWhatsAppHelp && whatsAppHref !== undefined;
  if (!hasStory && !hasHelp) {
    return null;
  }

  const hasBoth = hasStory && hasHelp;

  return (
    <section aria-label="About the store and help" className={bandStyles}>
      <StoreContainer>
        <div className={hasBoth ? bothStyles : undefined}>
          {hasStory && (
            <div className={story.image === undefined ? undefined : storyStyles}>
              {story.image !== undefined && (
                <div className={photoFrameStyles}>
                  <Image
                    src={story.image.src}
                    alt={story.image.alt}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
              <div>
                <h2 className={beautyHeadingStyles}>{story.heading}</h2>
                <p className={textStyles}>{firstParagraph}</p>
                <Link href={aboutHref} className={`${beautyTextLinkStyles} mt-2`}>
                  Read our story
                  <ArrowRight aria-hidden="true" className={beautyArrowStyles} />
                </Link>
              </div>
            </div>
          )}

          {hasHelp && (
            <div className={hasBoth ? helpBesideStory : undefined}>
              <h2 className={beautyHeadingStyles}>Not sure what to choose?</h2>
              <p className={textStyles}>{responseTime}</p>
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`${beautyButtonStyles} mt-6`}
              >
                <WhatsAppIcon className="size-5" />
                Ask on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          )}
        </div>
      </StoreContainer>
    </section>
  );
}
