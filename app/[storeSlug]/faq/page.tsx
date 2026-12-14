import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaqGroup } from "@/components/landing/FaqGroup";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StorePageTitle } from "@/components/store-website/StorePageTitle";
import {
  mutedBodyTextStyles,
  sectionSpacing,
} from "@/components/store-website/storeWebsiteStyles";
import { StoreWhatsAppButton } from "@/components/storefront/StoreWhatsAppButton";
import { websiteFor } from "@/lib/store-website";
import { findStorefront, storefrontHref, storeGreetingMessage } from "@/lib/storefront";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

// A store's questions and answers, for example /amasfashion/faq (16.32):
// the approved FaqGroup (each answer opens and closes by itself), then a
// way to ask anything else on WhatsApp.
//
// Server Component: the questions open without any JavaScript.

export const metadata: Metadata = {
  title: "Questions and answers",
};

// ── Styles ───────────────────────────────────────────────────

// Under the questions: centred, 48px down, at most 800px wide like them.
const askStyles = "mx-auto mt-12 flex max-w-200 flex-col items-center text-center";
const askHeadingStyles = "font-heading text-xl font-semibold text-foreground";
const askTextStyles = `${mutedBodyTextStyles} mt-2`;

export default async function StoreFaqPage({ params }: PageProps<"/[storeSlug]/faq">) {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);

  if (store === undefined) {
    notFound();
  }

  const { faqs, contact } = websiteFor(store);
  const whatsAppHref = buildWhatsAppUrl(store.whatsAppNumber, storeGreetingMessage(store));

  return (
    <>
      <StorePageTitle
        title="Questions and answers"
        breadcrumbItems={[{ label: "Home", href: storefrontHref(store) }]}
      />

      <StoreContainer className={sectionSpacing}>
        <FaqGroup items={faqs} />

        <section aria-labelledby="faq-ask-heading" className={askStyles}>
          <h2 id="faq-ask-heading" className={askHeadingStyles}>
            Still have a question?
          </h2>
          <p className={askTextStyles}>{contact.responseTime}</p>
          {/* Hidden when the number cannot make a WhatsApp link. */}
          {whatsAppHref !== undefined && (
            <StoreWhatsAppButton href={whatsAppHref} className="mt-6">
              Ask on WhatsApp
            </StoreWhatsAppButton>
          )}
        </section>
      </StoreContainer>
    </>
  );
}
