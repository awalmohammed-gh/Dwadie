"use client";

import Image from "next/image";
import Link from "next/link";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StorePageTitle } from "@/components/store-website/StorePageTitle";
import {
  bodyTextStyles,
  cardStyles,
  mutedBodyTextStyles,
  sectionHeadingStyles,
  sectionSpacing,
  softBandStyles,
  supportingTextStyles,
  textLinkStyles,
} from "@/components/store-website/storeWebsiteStyles";
import { useStoreWebsite } from "@/components/store-website/useStoreWebsite";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { storeContactHref, storeShopHref } from "@/lib/store-website";
import { storefrontHref } from "@/lib/storefront";
import type { StorefrontStore, StoreWebsite } from "@/lib/types";

// A store's About page, for example /amasfashion/about (16.30): the whole
// story, a photo, the year the store started, what it stands for, and
// the way to the shop.
//
//   story    the paragraphs beside the photo (the photo first on phones,
//            only when the store has one)
//   values   up to three short cards on the light grey band (left out
//            when there are none)
//   last     "Shop now" and a link to Contact
//
// Client Component: it shows the vendor's edited website when this browser
// has one (useStoreWebsite).

type StoreAboutViewProps = {
  store: StorefrontStore;
  /** The website the page was built with (websiteFor). */
  builtWebsite: StoreWebsite;
};

// ── Styles ───────────────────────────────────────────────────

// The story beside the photo from 1024px, 64px apart, lined up at the top.
const storyLayoutStyles = "grid items-start gap-10 lg:grid-cols-2 lg:gap-16";

// The paragraphs, 20px apart, at most about 70 letters wide.
const paragraphListStyles = "flex max-w-160 flex-col gap-5";

// "Started in 2019": small grey words 24px under the paragraphs.
const foundedStyles = `${supportingTextStyles} mt-6`;

// The photo: 4:3, rounded, a deeper cream box while it loads.
const photoFrameStyles = "relative aspect-[4/3] overflow-hidden rounded-2xl bg-store-band";

// The values: stacked on phones, three across from 768px, 16px apart
// (24px from 1024px), 24px under the heading.
const valuesGridStyles = "mt-6 grid gap-4 md:grid-cols-3 lg:mt-8 lg:gap-6";

// Each value: a white card, 24px inside.
const valueCardStyles = `${cardStyles} p-6`;
const valueTitleStyles = "font-heading text-lg font-semibold text-foreground";
const valueTextStyles = `${mutedBodyTextStyles} mt-2`;

// The last row: the button and the contact link, 16px apart, wrapping.
const nextStepsStyles = "flex flex-wrap items-center gap-x-6 gap-y-4";

export function StoreAboutView({ store, builtWebsite }: StoreAboutViewProps) {
  const { story } = useStoreWebsite(builtWebsite);

  return (
    <>
      <StorePageTitle
        title={story.heading}
        breadcrumbItems={[{ label: "Home", href: storefrontHref(store) }]}
      />

      {/* The story and the photo */}
      <StoreContainer className={sectionSpacing}>
        <div className={storyLayoutStyles}>
          {story.image !== undefined && (
            <div className={`${photoFrameStyles} lg:order-last`}>
              <Image
                src={story.image.src}
                alt={story.image.alt}
                fill
                sizes="(min-width: 1320px) 600px, (min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          )}

          <div>
            <div className={paragraphListStyles}>
              {story.paragraphs.map((paragraph, index) => (
                <p key={index} className={bodyTextStyles}>
                  {paragraph}
                </p>
              ))}
            </div>
            {story.foundedYear !== undefined && (
              <p className={foundedStyles}>Started in {story.foundedYear}</p>
            )}
          </div>
        </div>
      </StoreContainer>

      {/* What the store stands for */}
      {story.values.length > 0 && (
        <section aria-labelledby="store-values-heading" className={softBandStyles}>
          <StoreContainer className={sectionSpacing}>
            <h2 id="store-values-heading" className={sectionHeadingStyles}>
              What we care about
            </h2>
            <ul role="list" className={valuesGridStyles}>
              {story.values.map((value) => (
                <li key={value.title} className={valueCardStyles}>
                  <h3 className={valueTitleStyles}>{value.title}</h3>
                  <p className={valueTextStyles}>{value.text}</p>
                </li>
              ))}
            </ul>
          </StoreContainer>
        </section>
      )}

      {/* Where to go next */}
      <StoreContainer className={sectionSpacing}>
        <div className={nextStepsStyles}>
          <ButtonLink href={storeShopHref(store)}>Shop now</ButtonLink>
          <Link href={storeContactHref(store)} className={textLinkStyles}>
            Get in touch
          </Link>
        </div>
      </StoreContainer>
    </>
  );
}
