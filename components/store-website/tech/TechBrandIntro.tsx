import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { SocialPlatformIcon } from "@/components/ui/SocialPlatformIcon";
import type { StoreStory } from "@/lib/types";

// Template 1 (Tech) Phase 6: Brand introduction and customer support.
//
// Matches the bottom split section of the Tech template mockup:
//   - Left column: introduces the electronics business using the vendor's
//     configured `story.heading`, introductory paragraph (`story.paragraphs[0]`)
//     and a link to the full About page. Strictly renders only what the
//     vendor wrote, never displaying unconfigured warranty, authenticity or
//     delivery guarantees.
//   - Right column: direct WhatsApp customer support invitation ("Need Help
//     or Want to Order?") with the official WhatsApp icon badge and an
//     Electric Blue "Chat on WhatsApp" call-to-action button.
//
// Either column can stand alone cleanly if the vendor turns off the other
// via `sectionVisibility`.
//
// Server Component: renders pure HTML and CSS with no client state.

type TechBrandIntroProps = {
  /** Vendor's configured story heading and paragraphs. */
  story: StoreStory;
  /** URL of the store's full About page. */
  aboutHref: string;
  /** Direct WhatsApp chat URL when the store's number is valid. */
  whatsAppHref?: string;
  /** Visibility toggle for the brand introduction column (defaults to true). */
  showStory?: boolean;
  /** Visibility toggle for the WhatsApp support column (defaults to true). */
  showWhatsAppHelp?: boolean;
};

// ── Styles ───────────────────────────────────────────────────

// Generous vertical spacing above the footer so the lower page feels open.
const sectionStyles = "py-14 lg:py-20";

// Two-column desktop split with a crisp vertical border between the two columns.
const twoColumnGridStyles =
  "grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-0";

const singleColumnWrapStyles = "max-w-2xl";

// Left column padding when paired beside the right support column.
const leftColumnPairedStyles = "lg:pr-12";

// Right column vertical divider and left padding on desktop.
const rightColumnPairedStyles =
  "border-t border-border pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12";

// Brand introduction typography.
const storyHeadingStyles =
  "font-heading text-2xl leading-tight font-extrabold tracking-tight " +
  "text-store-primary lg:text-[28px]";

const storyParagraphStyles =
  "mt-3.5 text-[15px] leading-7 text-muted-foreground lg:text-base";

const aboutLinkStyles =
  "group mt-5 inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold " +
  "text-store-action transition-colors duration-150 hover:text-store-action-hover";

// WhatsApp customer support block on the right.
const supportRowStyles = "flex items-start gap-4 sm:gap-5";

const whatsAppBadgeStyles =
  "flex size-12 shrink-0 items-center justify-center rounded-full " +
  "bg-whatsapp text-surface shadow-[0_8px_20px_-6px_rgb(37_211_102/0.55)]";

const supportHeadingStyles =
  "font-heading text-lg leading-6 font-extrabold tracking-tight " +
  "text-store-primary lg:text-[22px] lg:leading-7";

const supportTextStyles =
  "mt-1.5 max-w-md text-sm leading-6 text-muted-foreground lg:text-[15px]";

const whatsAppCtaStyles =
  "group mt-5 inline-flex min-h-11 items-center justify-center gap-2 " +
  "rounded-xl bg-store-action px-5 py-2.5 text-sm font-semibold text-surface " +
  "shadow-[0_10px_24px_-8px_rgb(37_99_235/0.5)] transition-colors duration-150 " +
  "hover:bg-store-action-hover";

const arrowStyles =
  "size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5";

export function TechBrandIntro({
  story,
  aboutHref,
  whatsAppHref,
  showStory = true,
  showWhatsAppHelp = true,
}: TechBrandIntroProps) {
  const firstParagraph = story.paragraphs[0];
  const hasStory = showStory && (story.heading.trim() !== "" || firstParagraph !== undefined);
  const hasSupport = showWhatsAppHelp && whatsAppHref !== undefined;

  if (!hasStory && !hasSupport) {
    return null;
  }

  const isPaired = hasStory && hasSupport;

  return (
    <section
      aria-label="Business introduction and customer support"
      className={sectionStyles}
    >
      <StoreContainer>
        <div className={isPaired ? twoColumnGridStyles : singleColumnWrapStyles}>
          {hasStory && (
            <div className={isPaired ? leftColumnPairedStyles : undefined}>
              <h2 className={storyHeadingStyles}>{story.heading}</h2>

              {firstParagraph !== undefined && (
                <p className={storyParagraphStyles}>{firstParagraph}</p>
              )}

              <Link href={aboutHref} className={aboutLinkStyles}>
                <span>Learn more about us</span>
                <ArrowRight aria-hidden="true" className={arrowStyles} />
              </Link>
            </div>
          )}

          {hasSupport && whatsAppHref !== undefined && (
            <div className={isPaired ? rightColumnPairedStyles : undefined}>
              <div className={supportRowStyles}>
                <span aria-hidden="true" className={whatsAppBadgeStyles}>
                  <SocialPlatformIcon platform="whatsapp" className="size-6" />
                </span>

                <div className="min-w-0 flex-1">
                  <h2 className={supportHeadingStyles}>
                    Need Help or Want to Order?
                  </h2>
                  <p className={supportTextStyles}>
                    Chat with us on WhatsApp to check availability, get product
                    details or place your order.
                  </p>

                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={whatsAppCtaStyles}
                  >
                    <span>Chat on WhatsApp</span>
                    <span className="sr-only">
                      {" "}
                      (opens WhatsApp in a new tab)
                    </span>
                    <ArrowRight aria-hidden="true" className={arrowStyles} />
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
