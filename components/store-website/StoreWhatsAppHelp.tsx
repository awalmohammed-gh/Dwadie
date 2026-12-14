import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { SocialPlatformIcon } from "@/components/ui/SocialPlatformIcon";

// A last invitation at the bottom of a store's homepage (16.52): one wide
// outlined bar, "Need help choosing something? Chat with us on WhatsApp",
// that opens a chat with the store. The whole bar is the link.
//
// A store whose WhatsApp number can't be used has no bar.
//
// Server Component: no state. The number is never printed (SV12).

type StoreWhatsAppHelpProps = {
  /** The link that opens a WhatsApp chat with the store. */
  whatsAppHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

// No space above (the story section above has its own), 64px above the
// footer (80px from 1024px).
const sectionStyles = "pb-16 lg:pb-20";

// The bar: an outline in the store's colour, 12px corners, the icon and
// words on the left and the arrow on the right; the pale tint on hover.
const barStyles =
  "group flex min-h-16 items-center gap-3 rounded-xl border border-store-primary " +
  "px-5 py-4 text-store-primary transition-colors duration-150 " +
  "hover:bg-store-primary-soft lg:px-6";

// The WhatsApp icon: 24px.
const iconStyles = "size-6 shrink-0";

// The words: 15px; the question in near black, the invitation in the
// store's colour, on one line from 640px.
const wordsStyles = "flex-1 text-[15px] leading-6";
const questionStyles = "text-foreground";
const invitationStyles = "font-semibold";

// The arrow moves 4px right on hover.
const arrowStyles =
  "size-5 shrink-0 transition-transform duration-150 group-hover:translate-x-1";

export function StoreWhatsAppHelp({ whatsAppHref }: StoreWhatsAppHelpProps) {
  if (whatsAppHref === undefined) {
    return null;
  }

  return (
    <section aria-label="Help on WhatsApp" className={sectionStyles}>
      <StoreContainer>
        <a href={whatsAppHref} target="_blank" rel="noopener noreferrer" className={barStyles}>
          <SocialPlatformIcon platform="whatsapp" className={iconStyles} />
          <span className={wordsStyles}>
            <span className={questionStyles}>Need help choosing something?</span>{" "}
            <span className={invitationStyles}>Chat with us on WhatsApp</span>
            <span className="sr-only"> (opens WhatsApp in a new tab)</span>
          </span>
          <ArrowRight aria-hidden="true" className={arrowStyles} />
        </a>
      </StoreContainer>
    </section>
  );
}
