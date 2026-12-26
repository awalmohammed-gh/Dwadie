"use client";

// The "Product details" tabs on a marketplace product page: Description,
// Specifications, Customer reviews and Shipping & returns.
//
// It follows the tabs pattern for screen readers and keyboards: only the
// chosen tab is in the Tab order, and the arrow keys, Home and End move
// between tabs and choose them.

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import type { VendorProduct } from "@/lib/types";

export type ProductPolicyLink = { title: string; summary: string; href: string };

const tabs = [
  { id: "description", label: "Description" },
  { id: "specifications", label: "Specifications" },
  { id: "reviews", label: "Customer reviews" },
  { id: "shipping", label: "Shipping & returns" },
] as const;

export function MarketplaceProductInformation({ product, policies }: {
  product: VendorProduct;
  policies: ProductPolicyLink[];
}) {
  const prefix = useId();
  const [selected, setSelected] = useState<(typeof tabs)[number]["id"]>("description");
  const controls = useRef<(HTMLButtonElement | null)[]>([]);
  const specifications = [
    { label: "Product category", value: product.category },
    ...product.optionGroups.map((group) => ({ label: group.name, value: group.values.join(", ") })),
  ].filter(({ value }) => value.trim());

  function navigateTabs(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let offset: number;
    switch (event.key) {
      case "ArrowRight": offset = (index + 1) % tabs.length; break;
      case "ArrowLeft": offset = (index - 1 + tabs.length) % tabs.length; break;
      case "Home": offset = 0; break;
      case "End": offset = tabs.length - 1; break;
      default: return;
    }
    const tab = tabs[offset];
    if (!tab) return;
    event.preventDefault();
    setSelected(tab.id);
    controls.current[offset]?.focus();
  }

  return (
    <section aria-labelledby={`${prefix}-title`} className="overflow-hidden rounded-2xl border border-border bg-surface">
      <h2 id={`${prefix}-title`} className="px-4 pt-4 font-heading text-lg font-extrabold tracking-tight text-primary sm:px-5 sm:pt-5 sm:text-xl">Product details</h2>
      <div role="tablist" aria-label="Product details" className="mt-3 grid grid-cols-2 gap-1 border-b border-border px-2 pb-2 sm:flex sm:flex-wrap sm:px-4">
        {tabs.map(({ id, label }, index) => (
          <button
            key={id}
            ref={(element) => { controls.current[index] = element; }}
            type="button"
            role="tab"
            id={`${prefix}-tab-${id}`}
            aria-controls={`${prefix}-panel-${id}`}
            aria-selected={selected === id}
            tabIndex={selected === id ? 0 : -1}
            onClick={() => setSelected(id)}
            onKeyDown={(event) => navigateTabs(event, index)}
            className={`min-h-10 rounded-lg px-2 py-1 text-sm font-semibold sm:px-3 ${selected === id ? "bg-primary-soft text-primary" : "text-muted-foreground hover:bg-muted hover:text-primary"}`}
          >
            {label}
          </button>
        ))}
      </div>
      {tabs.map(({ id }) => (
        <div
          key={id}
          id={`${prefix}-panel-${id}`}
          role="tabpanel"
          aria-labelledby={`${prefix}-tab-${id}`}
          hidden={id !== selected}
          tabIndex={id === selected ? 0 : -1}
          className="px-4 py-4 text-sm leading-relaxed text-muted-foreground sm:px-5 sm:py-5"
        >
          {id === "description" && (
            <p className="max-w-3xl wrap-anywhere whitespace-pre-line">{product.description || "The vendor has yet to add a description."}</p>
          )}
          {id === "specifications" && (
            specifications.length ? (
              <dl className="max-w-3xl divide-y divide-border rounded-xl border border-border">
                {specifications.map(({ label, value }) => (
                  <div key={label} className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-2 px-3 py-2.5 sm:px-4">
                    <dt className="wrap-anywhere font-semibold text-foreground">{label}</dt>
                    <dd className="wrap-anywhere">{value}</dd>
                  </div>
                ))}
              </dl>
            ) : <p>Specifications have yet to be provided by the vendor.</p>
          )}
          {id === "reviews" && <p>Customer reviews are currently unavailable for this product.</p>}
          {id === "shipping" && (
            <div className="max-w-3xl space-y-3">
              <p>Ask the vendor to confirm delivery availability, timing, fees, and pickup options for your location.</p>
              {policies.map(({ href, title, summary }) => (
                <div key={href}>
                  <Link href={href} className="font-semibold text-primary underline underline-offset-4">{title}</Link>
                  {summary && <p className="mt-0.5">{summary}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </section>
  );
}
