import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  freshButtonStyles,
  freshLinkStyles,
  freshSectionHeadingStyles,
} from "@/components/store-website/fresh/freshStyles";
import type { StoreStory } from "@/lib/types";

// The end of a Fresh homepage (17.61): the store's photo, the start of its story
// with what it stands for, and under them a way to order on WhatsApp. The vendor
// can switch the story and the help off.
//
// Every word about the store comes from the vendor's "Our story" and "Contact"
// tabs.
//
// Server Component: no state.

type FreshStoryAndHelpProps = {
  storeName: string;
  story: StoreStory;
  aboutHref: string;
  whatsAppHref?: string;
  /** Ends "Send us a message to place ..." (freshWords). */
  orderWords: string;
  /** How soon the store replies, in its own words. */
  responseTime: string;
  showStory: boolean;
  showWhatsAppHelp: boolean;
};

const mostValues = 3;

// ── Styles ───────────────────────────────────────────────────

const withPhotoStyles =
  "grid gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-14 xl:gap-20";
const photoStyles = "relative aspect-3/2 overflow-hidden rounded-md bg-store-band lg:aspect-4/3";
// What the store stands for: a short table, with a rule between the lines.
const valueStyles =
  "border-t border-border py-3 text-[15px] leading-6 sm:grid sm:grid-cols-[11rem_1fr] sm:gap-x-5";

// Under a line like the edge of the shelves above.
const helpStyles =
  "flex flex-col gap-5 border-t-[3px] border-store-primary pt-6 sm:flex-row sm:items-center " +
  "sm:justify-between";
const helpHeadingStyles = "font-heading text-xl leading-7 font-extrabold tracking-tight lg:text-2xl";

export function FreshStoryAndHelp({
  storeName,
  story,
  aboutHref,
  whatsAppHref,
  orderWords,
  responseTime,
  showStory,
  showWhatsAppHelp,
}: FreshStoryAndHelpProps) {
  const showHelp = showWhatsAppHelp && whatsAppHref !== undefined;
  if (!showStory && !showHelp) {
    return null;
  }

  const { heading, paragraphs, values, image } = story;

  return (
    <section aria-label={`About ${storeName}`}>
      <StoreContainer className="flex flex-col gap-11 lg:gap-16">
        {showStory && (
          <div className={image && withPhotoStyles}>
            {image !== undefined && (
              <div className={photoStyles}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 580px, 100vw"
                  className="object-cover"
                />
              </div>
            )}
            <div className="max-w-176">
              <h2 className={freshSectionHeadingStyles}>{heading || `About ${storeName}`}</h2>
              {paragraphs[0] !== undefined && (
                <p className="mt-3 text-base leading-7 text-foreground/85">{paragraphs[0]}</p>
              )}
              {values.length > 0 && (
                <dl className="mt-6 border-b border-border">
                  {values.slice(0, mostValues).map(({ title, text }) => (
                    <div key={title} className={valueStyles}>
                      <dt className="font-bold">{title}</dt>
                      <dd className="text-foreground/85">{text}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <Link href={aboutHref} className={`${freshLinkStyles} mt-3`}>
                Read our story
              </Link>
            </div>
          </div>
        )}

        {showHelp && (
          <div className={helpStyles}>
            <div className="max-w-140">
              <h2 className={helpHeadingStyles}>Order on WhatsApp</h2>
              <p className="mt-1 text-[15px] leading-6 text-foreground/85">
                Send us a message to place {orderWords}. {responseTime}
              </p>
            </div>
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className={freshButtonStyles}
            >
              <WhatsAppIcon className="size-5 shrink-0" />
              Chat on WhatsApp
              <span className="sr-only"> (opens WhatsApp in a new tab)</span>
            </a>
          </div>
        )}
      </StoreContainer>
    </section>
  );
}
