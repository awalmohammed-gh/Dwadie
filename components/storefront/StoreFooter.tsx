import Link from "next/link";
import { MapPin } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { StoreSocialLink } from "@/components/storefront/StoreSocialLink";
import { SocialPlatformIcon } from "@/components/ui/SocialPlatformIcon";
import { startSellingPageHref } from "@/lib/marketplace";
import { storeGreetingMessage } from "@/lib/storefront";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { StorefrontStore } from "@/lib/types";

// The bottom of a store's pages (10.27, SV12): a light grey band with the
// store's name, how to reach it (WhatsApp and its town), its own social
// accounts when it has any, and one quiet line about Dwadie at the bottom.
//
// Its id is "contact", so the navbar's Contact link (10.2) lands here.
// The WhatsApp contact is a link, not the printed number, so a phone
// number isn't shown on the page (SV12).
//
// Server Component: no state.

type StoreFooterProps = {
  store: StorefrontStore;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// Light grey band with a line above, 40px of space inside (48px from 640px).
// scroll-mt-20: the sticky navbar doesn't cover it after the Contact link.
const footerStyles =
  "scroll-mt-20 border-t border-border bg-muted py-10 sm:py-12";

// The store's name: 18px bold heading font.
const nameStyles = "font-heading text-lg font-bold text-foreground";

// The contact lines, 8px apart, 12px under the name.
const contactList = "mt-3 flex flex-col gap-2";

// Each contact line: 14px, an 18px icon 8px before the text.
const contactRow = "flex items-center gap-2 text-sm text-foreground";
const contactIconStyles = "size-4.5 shrink-0 text-muted-foreground";

// The WhatsApp link: dark green, underlined, in a 44px tall tap area.
const contactLinkStyles =
  "inline-flex min-h-11 items-center font-medium text-primary underline " +
  "underline-offset-4 hover:text-primary-hover";

// The social links in a row, 8px apart, 16px under the contact lines.
const socialRow = "mt-4 flex flex-wrap gap-2";

// The Dwadie line: a light line above, 13px grey, 32px under the rest.
const poweredByStyles =
  "mt-8 border-t border-border pt-5 text-[13px] text-muted-foreground";
const poweredByLinkStyles =
  "font-semibold text-primary underline underline-offset-4 hover:text-primary-hover";

export function StoreFooter({ store, className }: StoreFooterProps) {
  let footerClasses = footerStyles;
  if (className !== undefined) {
    footerClasses = `${footerStyles} ${className}`;
  }

  // No WhatsApp line when the store's number can't be used (11.18).
  const whatsAppHref = buildWhatsAppUrl(store.whatsAppNumber, storeGreetingMessage(store));

  return (
    <footer id="contact" className={footerClasses}>
      <PageContainer>
        <p className={nameStyles}>{store.name}</p>

        <ul role="list" className={contactList}>
          {whatsAppHref !== undefined && (
            <li className={contactRow}>
              <SocialPlatformIcon platform="whatsapp" className={contactIconStyles} />
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className={contactLinkStyles}
              >
                Chat with {store.name} on WhatsApp
                <span className="sr-only"> (opens WhatsApp in a new tab)</span>
              </a>
            </li>
          )}
          <li className={contactRow}>
            <MapPin aria-hidden="true" className={contactIconStyles} />
            <span>{store.location}</span>
          </li>
        </ul>

        {store.socialLinks.length > 0 && (
          <ul role="list" aria-label={`${store.name} on social media`} className={socialRow}>
            {store.socialLinks.map((link) => (
              <li key={link.platform}>
                <StoreSocialLink link={link} storeName={store.name} />
              </li>
            ))}
          </ul>
        )}

        <p className={poweredByStyles}>
          This store runs on Dwadie.{" "}
          <Link href={startSellingPageHref} className={poweredByLinkStyles}>
            Open your own store
          </Link>
        </p>
      </PageContainer>
    </footer>
  );
}
