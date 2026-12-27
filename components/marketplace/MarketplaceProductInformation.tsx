"use client";

// The tabs under the photos on a marketplace product page: Description,
// Specifications, and Delivery & returns.
//
// It follows the tabs pattern for screen readers and keyboards: only the
// chosen tab is in the Tab order, and the arrow keys, Home and End move
// between tabs and choose them.

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Link from "next/link";
import { shopperDetails } from "@/lib/product-details";
import type { VendorProduct } from "@/lib/types";

export type ProductPolicyLink = { title: string; summary: string; href: string };

type MarketplaceProductInformationProps = {
  product: VendorProduct;
  /** The description without the summary shown beside the photos. */
  details: string;
  storeName: string;
  /** The store's delivery and returns pages. */
  policies: ProductPolicyLink[];
};

// ── Styles ───────────────────────────────────────────────────

const boxStyles = "rounded-2xl border border-border bg-surface p-2 sm:p-3";

const tabRowStyles = "flex border-b border-border lg:gap-3";

// Smaller words and sides below 1024px, where the box is narrow, so all three
// tabs stay side by side. Below 360px a long name takes two lines.
const tabStyles =
  "relative min-h-11 rounded-t-lg px-2 text-[13px] leading-tight font-semibold " +
  "min-[360px]:px-2.5 min-[360px]:whitespace-nowrap lg:px-4 lg:text-sm";

// The chosen tab: pale green with a lime line along the bottom (after:),
// which covers the grey line under the row.
const chosenTabStyles =
  "bg-primary-soft font-bold text-forest " +
  "after:absolute after:inset-x-0 after:-bottom-px after:h-0.75 after:bg-[#a5cf1f]";
const otherTabStyles = "text-muted-foreground hover:text-forest";

const panelStyles = "px-2.5 py-4 text-sm leading-relaxed text-muted-foreground sm:px-4 sm:py-5";

export function MarketplaceProductInformation({
  product,
  details,
  storeName,
  policies,
}: MarketplaceProductInformationProps) {
  const idPrefix = useId();
  const [chosenIndex, setChosenIndex] = useState(0);
  const tabButtons = useRef<(HTMLButtonElement | null)[]>([]);

  // The category, what the vendor filled in (18.3), the options and the store.
  const { short, long } = shopperDetails(product);
  const specifications = [
    { label: "Category", value: product.category },
    ...short.map(({ name, value }) => ({ label: name, value })),
    ...product.optionGroups.map((group) => ({ label: group.name, value: group.values.join(", ") })),
    ...long.map(({ name, value }) => ({ label: name, value })),
    { label: "Sold by", value: storeName },
  ].filter(({ value }) => value.trim() !== "");

  const tabs: { id: string; label: string; content: ReactNode }[] = [
    {
      id: "description",
      label: "Description",
      content: (
        <p className="wrap-anywhere whitespace-pre-line">
          {details || "The vendor has yet to add a description."}
        </p>
      ),
    },
    {
      id: "specifications",
      label: "Specifications",
      content: (
        <dl className="divide-y divide-border">
          {specifications.map(({ label, value }, index) => (
            <div key={index} className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-3 py-2.5 first:pt-0 last:pb-0">
              <dt className="wrap-anywhere font-semibold text-foreground">{label}</dt>
              <dd className="wrap-anywhere whitespace-pre-line">{value}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      id: "delivery",
      label: "Delivery & returns",
      content: (
        <div className="space-y-3">
          <p>Ask {storeName} to confirm the delivery time, the fee and pickup for your area.</p>
          {policies.map(({ href, title, summary }) => (
            <div key={href}>
              <Link href={href} className="rounded-sm font-semibold text-forest underline underline-offset-4 hover:no-underline">
                {title}
              </Link>
              {summary && <p className="mt-0.5">{summary}</p>}
            </div>
          ))}
        </div>
      ),
    },
  ];

  function moveBetweenTabs(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number;
    switch (event.key) {
      case "ArrowRight": nextIndex = (index + 1) % tabs.length; break;
      case "ArrowLeft": nextIndex = (index - 1 + tabs.length) % tabs.length; break;
      case "Home": nextIndex = 0; break;
      case "End": nextIndex = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setChosenIndex(nextIndex);
    tabButtons.current[nextIndex]?.focus();
  }

  return (
    <section aria-labelledby={`${idPrefix}-title`} className={boxStyles}>
      <h2 id={`${idPrefix}-title`} className="sr-only">Product details</h2>
      <div role="tablist" aria-label="Product details" className={tabRowStyles}>
        {tabs.map(({ id, label }, index) => {
          const isChosen = index === chosenIndex;
          let stateStyles = otherTabStyles;
          let tabOrder = -1;
          if (isChosen) {
            stateStyles = chosenTabStyles;
            tabOrder = 0;
          }
          return (
            <button
              key={id}
              ref={(element) => { tabButtons.current[index] = element; }}
              type="button"
              role="tab"
              id={`${idPrefix}-tab-${id}`}
              aria-controls={`${idPrefix}-panel-${id}`}
              aria-selected={isChosen}
              tabIndex={tabOrder}
              onClick={() => setChosenIndex(index)}
              onKeyDown={(event) => moveBetweenTabs(event, index)}
              className={`${tabStyles} ${stateStyles}`}
            >
              {label}
            </button>
          );
        })}
      </div>
      {tabs.map(({ id, content }, index) => (
        <div
          key={id}
          id={`${idPrefix}-panel-${id}`}
          role="tabpanel"
          aria-labelledby={`${idPrefix}-tab-${id}`}
          hidden={index !== chosenIndex}
          tabIndex={0}
          className={panelStyles}
        >
          {content}
        </div>
      ))}
    </section>
  );
}
