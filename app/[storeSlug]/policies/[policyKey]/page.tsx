import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StorePageTitle } from "@/components/store-website/StorePageTitle";
import {
  bodyTextStyles,
  sectionSpacing,
  supportingTextStyles,
} from "@/components/store-website/storeWebsiteStyles";
import { storePolicyHref, websiteFor } from "@/lib/store-website";
import { findStorefront, sampleStorefronts, storefrontHref } from "@/lib/storefront";
import { formatLongDate } from "@/lib/subscription";
import type { StorefrontStore, StorePolicy } from "@/lib/types";

// One of a store's four policies, for example /amasfashion/policies/returns
// (16.33): delivery, returns, payment and privacy.
//
//   side   the four policies, this one marked (above the text on phones)
//   main   the summary, each titled part, and when it last changed
//
// Server Component: it reads the store's content.

/** The policy with this key on the store's website, or undefined. */
function findPolicy(store: StorefrontStore, policyKey: string): StorePolicy | undefined {
  return websiteFor(store).policies.find((policy) => policy.key === policyKey);
}

// Builds every policy page of every sample store ahead of time.
export function generateStaticParams() {
  return sampleStorefronts.flatMap((store) =>
    websiteFor(store).policies.map((policy) => ({
      storeSlug: store.slug,
      policyKey: policy.key,
    })),
  );
}

// The browser tab reads "Returns and exchanges | Ama's Fashion".
export async function generateMetadata({
  params,
}: PageProps<"/[storeSlug]/policies/[policyKey]">): Promise<Metadata> {
  const { storeSlug, policyKey } = await params;
  const store = findStorefront(storeSlug);
  if (store === undefined) {
    return { title: "Policy not found" };
  }

  const policy = findPolicy(store, policyKey);
  if (policy === undefined) {
    return { title: "Policy not found" };
  }

  return { title: policy.title, description: policy.summary };
}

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

export default async function StorePolicyPage({
  params,
}: PageProps<"/[storeSlug]/policies/[policyKey]">) {
  const { storeSlug, policyKey } = await params;

  const store = findStorefront(storeSlug);
  if (store === undefined) {
    notFound();
  }

  const policy = findPolicy(store, policyKey);
  if (policy === undefined) {
    notFound();
  }

  const { policies } = websiteFor(store);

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
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className={paragraphStyles}>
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
