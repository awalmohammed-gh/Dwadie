"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import type { ShopperDetails } from "@/lib/product-details";
import type { ProductDetail, StorePolicy, StorePolicyKey } from "@/lib/types";

// What there is to read about a product, on a Beauty product page (17.35):
// its description with the vendor's short answers beside it, a tab for each
// long one, such as "Ingredients" (18.3), then how the store delivers, takes
// returns and is paid. The last three are the store's own policies.
//
// One part shows at a time. The left and right arrow keys move between the
// tabs, as in any tab list.
//
// Client Component: it remembers which part is shown.

type BeautyProductTabsProps = {
  description: string;
  /** What the vendor filled in. Leave out when the page shows it elsewhere. */
  details?: ShopperDetails;
  policies: StorePolicy[];
  /** For layout only (outer spacing). */
  className?: string;
};

type Tab = { key: string; label: string; content: ReactNode };

// Privacy stays in the footer: it isn't about the product.
const shownPolicies: StorePolicyKey[] = ["delivery", "returns", "payment"];

// ── Styles ───────────────────────────────────────────────────

// Phones swipe through the tabs when they don't fit.
const tabRowStyles =
  "relative flex gap-7 overflow-x-auto border-b border-store-primary/15 [scrollbar-width:none] lg:gap-10";
const tabStyles =
  "inline-flex min-h-13 shrink-0 items-center border-b-2 border-transparent text-base font-medium " +
  "text-muted-foreground -outline-offset-2 transition-colors duration-150 hover:text-store-primary";
const shownTabStyles = "border-b-store-primary text-store-primary";

const panelStyles = "pt-6 lg:pt-7";
const textStyles = "max-w-[42rem] text-base leading-7 text-foreground/85";

// The short answers: under the description on phones, beside it from 1024px.
const descriptionLayout =
  "grid gap-6 lg:grid-cols-[minmax(0,42rem)_minmax(0,26rem)] lg:justify-between lg:gap-14";
const factListStyles =
  "divide-y divide-store-primary/15 self-start border-y border-store-primary/15 text-base leading-6";
const factStyles = "grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 py-3";

const partHeadingStyles = "mb-1 font-sans text-base font-semibold text-foreground";

export function BeautyProductTabs({
  description,
  details,
  policies,
  className,
}: BeautyProductTabsProps) {
  const idPrefix = useId();
  const [shownIndex, setShownIndex] = useState(0);

  const tabs: Tab[] = [
    {
      key: "description",
      label: "Description",
      content: <DescriptionText description={description} facts={details?.short ?? []} />,
    },
  ];
  details?.long.forEach(({ name, value }, index) => {
    tabs.push({
      key: `detail-${index}`,
      label: name,
      content: <p className={`${textStyles} wrap-break-word whitespace-pre-line`}>{value}</p>,
    });
  });
  for (const key of shownPolicies) {
    const policy = policies.find((candidate) => candidate.key === key);
    if (policy !== undefined) {
      tabs.push({ key, label: policy.title, content: <PolicyText policy={policy} /> });
    }
  }

  const shownTab = tabs[shownIndex] ?? tabs[0];

  function moveWithArrows(event: KeyboardEvent<HTMLDivElement>) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (step === undefined) {
      return;
    }
    event.preventDefault();
    const nextIndex = (shownIndex + step + tabs.length) % tabs.length;
    setShownIndex(nextIndex);
    event.currentTarget.querySelectorAll<HTMLElement>("[role=tab]")[nextIndex]?.focus();
  }

  return (
    <section aria-label="About this product" className={className}>
      <div role="tablist" onKeyDown={moveWithArrows} className={tabRowStyles}>
        {tabs.map((tab, index) => {
          const isShown = index === shownIndex;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              id={`${idPrefix}-tab-${tab.key}`}
              aria-selected={isShown}
              aria-controls={`${idPrefix}-panel`}
              tabIndex={isShown ? 0 : -1}
              onClick={() => setShownIndex(index)}
              className={isShown ? `${tabStyles} ${shownTabStyles}` : tabStyles}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${idPrefix}-panel`}
        aria-labelledby={`${idPrefix}-tab-${shownTab?.key}`}
        className={panelStyles}
      >
        {shownTab?.content}
      </div>
    </section>
  );
}

function DescriptionText({ description, facts }: { description: string; facts: ProductDetail[] }) {
  if (facts.length === 0) {
    return <p className={textStyles}>{description}</p>;
  }
  return (
    <div className={descriptionLayout}>
      <p className={textStyles}>{description}</p>
      <dl className={factListStyles}>
        {facts.map(({ name, value }, index) => (
          <div key={index} className={factStyles}>
            <dt className="wrap-break-word text-muted-foreground">{name}</dt>
            <dd className="font-medium wrap-break-word">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function PolicyText({ policy }: { policy: StorePolicy }) {
  return (
    <div className={`${textStyles} space-y-4`}>
      {policy.sections.map((section) => (
        <div key={section.heading}>
          <h3 className={partHeadingStyles}>{section.heading}</h3>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      ))}
    </div>
  );
}
