import { StoreDescription } from "@/components/storefront/StoreDescription";
import { StoreLocation } from "@/components/storefront/StoreLocation";
import { StoreName } from "@/components/storefront/StoreName";
import { StoreProfileAvatar } from "@/components/storefront/StoreProfileAvatar";
import { StoreVerificationBadge } from "@/components/storefront/StoreVerificationBadge";
import { StoreWhatsAppButton } from "@/components/storefront/StoreWhatsAppButton";
import { storeGreetingMessage } from "@/lib/storefront";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { StorefrontStore } from "@/lib/types";

// The store's introduction under its cover (10.11, SV5): its picture
// overlapping the cover's bottom edge, its name with the verified mark,
// its category and town, the WhatsApp button, and its description.
// Combines the approved parts 10.5 to 10.10 only.
//
//   phones        everything stacked, the button full width
//   640px and up  picture beside the name; the button beside them from
//                 1024px
//
// Its id is "about", so the navbar's About link (10.2) lands here.
// Server Component: no state. Place it straight after the cover, inside
// the page container.

type StoreProfileHeaderProps = {
  store: StorefrontStore;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The picture-and-name group and the button: stacked, side by side from
// 1024px with their bottoms lined up.
const topRow =
  "flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between";

// The picture and the name: stacked on phones, side by side from 640px.
const identityRow = "flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-5";

// The picture rises half its height into the cover: 32px on phones,
// 44px from 640px. relative keeps it above the cover.
const avatarPosition = "relative -mt-8 self-start sm:-mt-11";

// The name block keeps 4px off the bottom so it lines up with the picture.
const nameBlock = "min-w-0 sm:pb-1";

// The button: full width on phones, its own width from 640px.
const buttonWidth = "w-full sm:w-auto";

export function StoreProfileHeader({ store, className }: StoreProfileHeaderProps) {
  let sectionClasses = "scroll-mt-20";
  if (className) {
    sectionClasses = `scroll-mt-20 ${className}`;
  }

  // No button when the store's number can't be used (11.18).
  const whatsAppHref = buildWhatsAppUrl(store.whatsAppNumber, storeGreetingMessage(store));

  return (
    // scroll-mt-20: when the About link jumps here, the sticky navbar
    // doesn't cover the top.
    <section id="about" aria-label={`About ${store.name}`} className={sectionClasses}>
      <div className={topRow}>
        <div className={identityRow}>
          <StoreProfileAvatar
            name={store.name}
            logoSrc={store.logoSrc}
            className={avatarPosition}
          />
          <div className={nameBlock}>
            <StoreName after={<StoreVerificationBadge verified={store.verified} />}>
              {store.name}
            </StoreName>
            <StoreLocation
              category={store.category}
              location={store.location}
              className="mt-1"
            />
          </div>
        </div>

        {whatsAppHref !== undefined && (
          <StoreWhatsAppButton href={whatsAppHref} className={buttonWidth} />
        )}
      </div>

      <StoreDescription className="mt-4">{store.description}</StoreDescription>
    </section>
  );
}
