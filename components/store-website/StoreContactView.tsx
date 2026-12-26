"use client";

import Link from "next/link";
import { Clock, Mail, MapPin, Truck } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StorePageTitle } from "@/components/store-website/StorePageTitle";
import {
  bodyTextStyles,
  cardStyles,
  mutedBodyTextStyles,
  sectionSpacing,
  textLinkStyles,
} from "@/components/store-website/storeWebsiteStyles";
import { useStoreWebsite } from "@/components/store-website/useStoreWebsite";
import { StoreWhatsAppButton } from "@/components/storefront/StoreWhatsAppButton";
import { storeFaqHref } from "@/lib/store-website";
import { storefrontHref, storeGreetingMessage } from "@/lib/storefront";
import type { StorefrontStore, StoreWebsite } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

// A store's Contact page, for example /amasfashion/contact (16.31).
//
//   left   "Chat on WhatsApp" (the main way to reach a store), then the
//          email when the store has one. The button is left out if the
//          number cannot make a WhatsApp link, like on the store page.
//   right  the area, where it delivers and the opening hours ("Ask on
//          WhatsApp" when it has not given any)
//   under  a link to the questions and answers
//
// The WhatsApp number is never printed (SV12): the button opens a chat.
// The address is only an area, never a street address.
//
// Client Component: it shows the vendor's edited website when this browser
// has one (useStoreWebsite).

type StoreContactViewProps = {
  store: StorefrontStore;
  /** The website the page was built with (websiteFor). */
  builtWebsite: StoreWebsite;
};

// ── Styles ───────────────────────────────────────────────────

// The two cards: stacked on phones, side by side from 1024px, 24px apart.
const cardsLayoutStyles = "grid items-start gap-6 lg:grid-cols-2";

// Each card: white, 24px inside (32px from 1024px).
const contactCardStyles = `${cardStyles} p-6 lg:p-8`;

// A card's heading: 20px semibold.
const cardHeadingStyles = "font-heading text-xl font-semibold text-foreground";

// The line under a heading, 8px down.
const cardTextStyles = `${mutedBodyTextStyles} mt-2`;

// The WhatsApp button, 24px under the words.
const whatsAppSpacing = "mt-6";

// The email row, 24px under the button, with a line above.
const emailRowStyles = "mt-6 flex items-center gap-2 border-t border-border pt-6";

// The details: one row each, 20px apart, a grey 20px icon before them.
const detailListStyles = "mt-6 flex flex-col gap-5";
const detailRowStyles = "flex items-start gap-3";
const detailIconStyles = "mt-1 size-5 shrink-0 text-muted-foreground";
const detailLabelStyles = "text-sm font-semibold text-foreground";

// The opening hours: the days and the hours side by side.
const hoursListStyles = "mt-1 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1";

// The questions and answers line, 40px under the cards.
const faqLineStyles = `${bodyTextStyles} mt-10`;

export function StoreContactView({ store, builtWebsite }: StoreContactViewProps) {
  const { contact } = useStoreWebsite(builtWebsite);
  const whatsAppHref = buildWhatsAppUrl(store.whatsAppNumber, storeGreetingMessage(store));

  return (
    <>
      <StorePageTitle
        title="Contact"
        breadcrumbItems={[{ label: "Home", href: storefrontHref(store) }]}
        description={contact.responseTime}
      />

      <StoreContainer className={sectionSpacing}>
        <div className={cardsLayoutStyles}>
          {/* How to reach the store */}
          <section aria-labelledby="contact-chat-heading" className={contactCardStyles}>
            <h2 id="contact-chat-heading" className={cardHeadingStyles}>
              Chat with us
            </h2>
            <p className={cardTextStyles}>
              Ask about a product, a size or delivery, or send us your order.
            </p>
            {/* Hidden when the number cannot make a WhatsApp link. */}
            {whatsAppHref !== undefined && (
              <StoreWhatsAppButton href={whatsAppHref} className={whatsAppSpacing} />
            )}

            {contact.email !== undefined && (
              <p className={emailRowStyles}>
                <Mail aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
                <span className="sr-only">Email: </span>
                <a href={`mailto:${contact.email}`} className={textLinkStyles}>
                  {contact.email}
                </a>
              </p>
            )}
          </section>

          {/* Where the store is and when it is open */}
          <section aria-labelledby="contact-details-heading" className={contactCardStyles}>
            <h2 id="contact-details-heading" className={cardHeadingStyles}>
              Where and when
            </h2>
            <ul role="list" className={detailListStyles}>
              <li className={detailRowStyles}>
                <MapPin aria-hidden="true" className={detailIconStyles} />
                <div>
                  <p className={detailLabelStyles}>Area</p>
                  <p className={bodyTextStyles}>{contact.address}</p>
                </div>
              </li>
              <li className={detailRowStyles}>
                <Truck aria-hidden="true" className={detailIconStyles} />
                <div>
                  <p className={detailLabelStyles}>Delivery</p>
                  <p className={bodyTextStyles}>{contact.areaServed}</p>
                </div>
              </li>
              <li className={detailRowStyles}>
                <Clock aria-hidden="true" className={detailIconStyles} />
                <div>
                  <p className={detailLabelStyles}>Opening hours</p>
                  {contact.openingHours.length === 0 && (
                    <p className={bodyTextStyles}>Ask on WhatsApp when we are open.</p>
                  )}
                  {contact.openingHours.length > 0 && (
                    <dl className={hoursListStyles}>
                      {contact.openingHours.map((line) => (
                        <div key={line.days} className="contents">
                          <dt className={bodyTextStyles}>{line.days}</dt>
                          <dd className={bodyTextStyles}>{line.hours}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              </li>
            </ul>
          </section>
        </div>

        <p className={faqLineStyles}>
          Looking for a quick answer? Read our{" "}
          <Link href={storeFaqHref(store)} className={textLinkStyles}>
            questions and answers
          </Link>
          .
        </p>
      </StoreContainer>
    </>
  );
}
