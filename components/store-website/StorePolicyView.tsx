"use client";

import Link from "next/link";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StorePageTitle } from "@/components/store-website/StorePageTitle";
import {
  bodyTextStyles,
  sectionSpacing,
  supportingTextStyles,
} from "@/components/store-website/storeWebsiteStyles";
import { useStoreWebsite } from "@/components/store-website/useStoreWebsite";
import { storePolicyHref } from "@/lib/store-website";
import { storefrontHref } from "@/lib/storefront";
import { formatLongDate } from "@/lib/subscription";
import type { StorefrontStore, StorePolicyKey, StoreWebsite } from "@/lib/types";

// One of a store's four policies (16.33):
//
//   side   the four policies, this one marked (above the text on phones)
//   main   the summary, each titled part, and when it last changed
//
// Client Component: it shows the vendor's edited website when this browser
// has one (useStoreWebsite).

type StorePolicyViewProps = {
  store: StorefrontStore;
  /** The website the page was built with (websiteFor). */
  builtWebsite: StoreWebsite;
  policyKey: StorePolicyKey;
};

// ── Styles ───────────────────────────────────────────────────

// The list beside the text from 1024px (240px wide), 64px apart.
const layoutStyles = "grid items-start gap-10 lg:grid-cols-[15rem_1fr] lg:gap-16";

// The list of policies: a row of pills that wraps on phones, a column
// from 1024px that stays in view while the text scrolls.
const sideListStyles = "flex flex-wrap gap-2 lg:sticky lg:top-24 lg:flex-col lg:gap-1";

// Each policy link: 40px tall, 14px, rounded.
const sideLinkStyles =
  "inline-flex min-h-10 items-center rounded-control px-3 text-sm font-medium " +
  "transition-colors duration-150";
const sideLinkIdleStyles = "text-muted-foreground hover:bg-muted hover:text-foreground";
const sideLinkCurrentStyles = "bg-store-primary-soft text-store-primary";

// The text: at most about 70 letters wide.
const articleStyles = "max-w-180";
const summaryStyles = "text-lg leading-8 text-foreground";
const sectionStyles = "mt-10";
const sectionHeadingStyles = "font-heading text-xl font-semibold text-foreground";
const paragraphStyles = `${bodyTextStyles} mt-3`;
const updatedStyles = `${supportingTextStyles} mt-12 border-t border-border pt-6`;

export function StorePolicyView({ store, builtWebsite, policyKey }: StorePolicyViewProps) {
  const { policies } = useStoreWebsite(builtWebsite);

  // The page checked that the store has this policy, and the editor never
  // removes one, so this is only for a saved website changed by hand.
  const policy = policies.find((item) => item.key === policyKey);
  if (policy === undefined) {
    return null;
  }

  return (
    <>
      <StorePageTitle
        title={policy.title}
        breadcrumbItems={[{ label: "Home", href: storefrontHref(store) }]}
      />

      <StoreContainer className={sectionSpacing}>
        <div className={layoutStyles}>
          <nav aria-label="Policies">
            <ul role="list" className={sideListStyles}>
              {policies.map((item) => {
                const isCurrent = item.key === policy.key;
                let classes = `${sideLinkStyles} ${sideLinkIdleStyles}`;
                if (isCurrent) {
                  classes = `${sideLinkStyles} ${sideLinkCurrentStyles}`;
                }
                return (
                  <li key={item.key}>
                    <Link
                      href={storePolicyHref(store, item.key)}
                      aria-current={isCurrent ? "page" : undefined}
                      className={classes}
                    >
                      {item.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <article className={articleStyles}>
            <p className={summaryStyles}>{policy.summary}</p>

            {policy.sections.map((section) => (
              <section key={section.heading} className={sectionStyles}>
                <h2 className={sectionHeadingStyles}>{section.heading}</h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} className={paragraphStyles}>
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}

            <p className={updatedStyles}>
              Last updated{" "}
              <time dateTime={policy.updatedOn}>{formatLongDate(policy.updatedOn)}</time>
            </p>
          </article>
        </div>
      </StoreContainer>
    </>
  );
}
