import Image from "next/image";
import Link from "next/link";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  boutiqueHeadingStyles,
  boutiqueTextLinkStyles,
} from "@/components/store-website/boutique/boutiqueStyles";
import { SocialPlatformIcon } from "@/components/ui/SocialPlatformIcon";
import type { StoreStory } from "@/lib/types";

// The end of a Boutique homepage (17.32), before the footer:
//
//   the story      a large photo, the first paragraph set like a magazine's
//                  opening lines, and what the store stands for underneath
//   the questions  a band that opens a WhatsApp chat, with how soon the store
//                  says it replies
//
// Every word comes from the vendor's "Our story" and "Contact" tabs.
//
// Server Component: no client state.

type BoutiqueStorySectionProps = {
  story: StoreStory;
  aboutHref: string;
  whatsAppHref?: string;
  /** How soon the store replies, in its own words. */
  responseTime: string;
  showStory?: boolean;
  showWhatsAppHelp?: boolean;
};

// ── Styles: the story ────────────────────────────────────────

const storyStyles = "pb-14 lg:pb-22";

const spreadStyles = "grid gap-7 lg:grid-cols-12 lg:items-center lg:gap-14";
const photoFrameStyles =
  "relative aspect-[4/3] overflow-hidden rounded-sm bg-store-band lg:col-span-7";
const wordsStyles = "lg:col-span-5";
const wordsAloneStyles = "lg:col-span-9";

const sinceStyles = "mb-2 text-[15px] font-medium text-store-action";
const openingStyles =
  "mt-4 font-heading text-[1.1875rem] leading-[1.6] font-normal text-foreground/85 " +
  "lg:mt-6 lg:text-[1.375rem]";

// What the store stands for: three columns under a thin line each.
const valuesStyles = "mt-10 grid gap-6 sm:grid-cols-3 lg:mt-16 lg:gap-10";
const valueStyles = "border-t border-foreground/20 pt-4";
const valueTitleStyles = "font-heading text-lg text-foreground";
const valueTextStyles = "mt-1.5 text-[15px] leading-6 text-muted-foreground";

// The most the row has room for. The About page lists them all.
const mostValues = 3;

// ── Styles: the questions band ───────────────────────────────

const helpBandStyles = "bg-store-band py-10 lg:py-14";
const helpRowStyles =
  "flex flex-col items-start gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10";
const helpHeadingStyles =
  "font-heading text-2xl leading-tight font-normal tracking-[-0.01em] lg:text-[2rem]";
const helpTextStyles = "mt-2 max-w-xl text-[15px] leading-6 text-foreground/80";
const helpButtonStyles =
  "inline-flex min-h-12 shrink-0 items-center gap-2.5 rounded-sm bg-store-action px-6 py-3 " +
  "text-sm font-semibold text-surface transition-colors duration-150 hover:bg-store-action-hover";

export function BoutiqueStorySection({
  story,
  aboutHref,
  whatsAppHref,
  responseTime,
  showStory = true,
  showWhatsAppHelp = true,
}: BoutiqueStorySectionProps) {
  const firstParagraph = story.paragraphs[0];
  const hasStory =
    showStory && (story.heading.trim() !== "" || firstParagraph !== undefined);
  const values = story.values.slice(0, mostValues);

  let wordsClasses = wordsStyles;
  if (story.image === undefined) {
    wordsClasses = wordsAloneStyles;
  }

  return (
    <>
      {hasStory && (
        <section aria-labelledby="boutique-story-heading" className={storyStyles}>
          <StoreContainer>
            <div className={spreadStyles}>
              {story.image !== undefined && (
                <div className={photoFrameStyles}>
                  <Image
                    src={story.image.src}
                    alt={story.image.alt}
                    fill
                    sizes="(min-width: 1024px) 720px, 100vw"
                    className="object-cover object-[center_15%]"
                  />
                </div>
              )}

              <div className={wordsClasses}>
                {story.foundedYear !== undefined && (
                  <p className={sinceStyles}>Since {story.foundedYear}</p>
                )}
                <h2 id="boutique-story-heading" className={boutiqueHeadingStyles}>
                  {story.heading}
                </h2>
                {firstParagraph !== undefined && (
                  <p className={openingStyles}>{firstParagraph}</p>
                )}
                <Link href={aboutHref} className={`mt-4 ${boutiqueTextLinkStyles}`}>
                  Read our story
                </Link>
              </div>
            </div>

            {values.length > 0 && (
              <ul role="list" className={valuesStyles}>
                {values.map((value) => (
                  <li key={value.title} className={valueStyles}>
                    <h3 className={valueTitleStyles}>{value.title}</h3>
                    <p className={valueTextStyles}>{value.text}</p>
                  </li>
                ))}
              </ul>
            )}
          </StoreContainer>
        </section>
      )}

      {showWhatsAppHelp && whatsAppHref !== undefined && (
        <section aria-labelledby="boutique-help-heading" className={helpBandStyles}>
          <StoreContainer>
            <div className={helpRowStyles}>
              <div>
                <h2 id="boutique-help-heading" className={helpHeadingStyles}>
                  Questions before you order?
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
