import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  techArrowStyles,
  techButtonBase,
  techHeadingStyles,
} from "@/components/store-website/tech/techStyles";
import { SocialPlatformIcon } from "@/components/ui/SocialPlatformIcon";
import type { StoreStory } from "@/lib/types";

// The end of a Tech homepage (17.34): the shop itself. Its photo, name, town
// and introduction, a WhatsApp chat and a link to its story. Every word about
// the shop is the vendor's own.
//
// The vendor can switch off the story or the WhatsApp help; the rest stays.
//
// Server Component: no client state.

type TechStoreIntroProps = {
  storeName: string;
  location: string;
  story: StoreStory;
  aboutHref: string;
  whatsAppHref?: string;
  /** How soon the store replies, in its own words. */
  responseTime: string;
  showStory: boolean;
  showWhatsAppHelp: boolean;
};

// ── Styles ───────────────────────────────────────────────────

const spreadStyles = "grid gap-5 md:grid-cols-12 md:items-center md:gap-10 lg:gap-14";
// Not much wider than 560px: many vendors' photos are no larger than that.
const photoFrameStyles =
  "relative aspect-[16/9] overflow-hidden rounded-xl bg-store-band md:col-span-6 md:aspect-[2/1]";
const wordsStyles = "md:col-span-6";

const locationStyles = "mt-2 flex items-center gap-2 text-[15px] text-foreground/80";
const textStyles = "mt-3 max-w-xl text-base leading-7 text-foreground/80";
const actionsStyles = "mt-5 flex flex-wrap items-center gap-3";
const chatStyles =
  `${techButtonBase} bg-store-action text-surface hover:bg-store-action-hover`;
const aboutStyles =
  `${techButtonBase} border border-foreground/45 text-foreground hover:border-foreground`;
const replyStyles = "mt-3 text-[13px] leading-5 text-muted-foreground";

export function TechStoreIntro({
  storeName,
  location,
  story,
  aboutHref,
  whatsAppHref,
  responseTime,
  showStory,
  showWhatsAppHelp,
}: TechStoreIntroProps) {
  const showChat = showWhatsAppHelp && whatsAppHref !== undefined;
  const [introduction] = story.paragraphs;
  if (!showStory && !showChat) {
    return null;
  }

  const image = showStory ? story.image : undefined;

  return (
    <section aria-labelledby="tech-store-heading">
      <StoreContainer>
        <div className={image === undefined ? undefined : spreadStyles}>
          {image !== undefined && (
            <div className={photoFrameStyles}>
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 768px) 600px, 100vw"
                className="object-cover object-[center_20%]"
              />
            </div>
          )}

          <div className={wordsStyles}>
            <h2 id="tech-store-heading" className={techHeadingStyles}>
              {storeName}
            </h2>
            <p className={locationStyles}>
              <MapPin aria-hidden="true" className="size-4.5 shrink-0" />
              {location}
            </p>
            {showStory && introduction !== undefined && (
              <p className={textStyles}>{introduction}</p>
            )}

            <div className={actionsStyles}>
              {showChat && (
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={chatStyles}
                >
                  <SocialPlatformIcon platform="whatsapp" className="size-5" />
                  Chat on WhatsApp
                  <span className="sr-only"> (opens WhatsApp in a new tab)</span>
                </a>
              )}
              {showStory && (
                <Link href={aboutHref} className={aboutStyles}>
                  About the store
                  <ArrowRight aria-hidden="true" className={techArrowStyles} />
                </Link>
              )}
            </div>
            {showChat && <p className={replyStyles}>{responseTime}</p>}
          </div>
        </div>
      </StoreContainer>
    </section>
  );
}
