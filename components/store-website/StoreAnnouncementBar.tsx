import { SocialPlatformIcon } from "@/components/ui/SocialPlatformIcon";
import { StoreContainer } from "@/components/store-website/StoreContainer";

// The thin bar above a store website's header (16.7, 16.44): the store's
// colour with white text.
//
//   left   one short message, such as "Handcrafted in Bolgatanga, Ghana"
//   right  an "Order on WhatsApp" link that opens a chat (from 640px; on
//          phones the header and the WhatsApp help bar already offer it)
//
// The bar shows when the store has a message or a WhatsApp link. Without
// a message, the link sits on its own at the right.
//
// Server Component: no state. The WhatsApp number is never printed: the
// link opens a chat (SV12).

type StoreAnnouncementBarProps = {
  /** The store's message, when it has one. */
  message?: string;
  /** The link that opens a WhatsApp chat with the store, when its number
      can be used. */
  whatsAppHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The store's colour, white 13px medium text. The white focus ring shows
// on the dark colour (the usual ring is the store's colour itself).
const barStyles =
  "bg-store-primary text-[13px] leading-5 font-medium text-surface " +
  "[&_a:focus-visible]:outline-surface";

// One row, 36px tall (40px from 640px): message left, link right. With
// only one of the two, the message is centred on phones.
const rowStyles =
  "flex min-h-9 items-center justify-center gap-4 py-2 sm:min-h-10 " +
  "sm:justify-between";

// The WhatsApp link: hidden on phones, an icon 6px before the words,
// underlined on hover.
const whatsAppLinkStyles =
  "hidden shrink-0 items-center gap-1.5 underline-offset-4 hover:underline " +
  "sm:inline-flex sm:ml-auto";

// 16px icon.
const iconStyles = "size-4";

export function StoreAnnouncementBar({ message, whatsAppHref }: StoreAnnouncementBarProps) {
  // With no message, only the WhatsApp link is left, and that is hidden on
  // phones: hide the whole bar there rather than show an empty band.
  let barClasses = barStyles;
  if (message === undefined) {
    barClasses = `${barStyles} hidden sm:block`;
  }

  return (
    <div className={barClasses}>
      <StoreContainer>
        <div className={rowStyles}>
          {/* A plain paragraph: part of the page, read once in order. */}
          {message !== undefined && <p className="text-center sm:text-left">{message}</p>}

          {whatsAppHref !== undefined && (
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className={whatsAppLinkStyles}
            >
              <SocialPlatformIcon platform="whatsapp" className={iconStyles} />
              Order on WhatsApp
              <span className="sr-only"> (opens WhatsApp in a new tab)</span>
            </a>
          )}
        </div>
      </StoreContainer>
    </div>
  );
}
