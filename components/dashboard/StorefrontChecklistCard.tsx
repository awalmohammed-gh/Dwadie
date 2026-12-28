"use client";

import { useId } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { useStorePictures } from "@/components/store-website/useStorePictures";
import {
  useDashboardHref,
  useVendorDashboard,
} from "@/components/dashboard/VendorDashboardProvider";
import { useLiveProductCount } from "@/components/products/useVendorProducts";
import { storefrontChecklist } from "@/lib/dashboard";

// "Storefront checklist" on the overview: the steps that make a store look
// finished (logo, cover, WhatsApp, products), each with a tick or an empty
// circle and a small link to where it's done.
//
// Client Component: the logo and cover steps follow what the vendor saved in
// this browser (17.18).
//
// The tick and the empty circle are hidden from screen readers. They hear
// "Done:" or "Not done:" before each step instead, e.g. "Done: Add a store
// logo", from text that is read out but not shown. The same way, each link
// says what it's about, e.g. "Update store logo" (actionContext).

// ── Styles ───────────────────────────────────────────────────

// The same white card as the others.
const cardStyles = "rounded-xl border border-border bg-surface p-5";

const titleStyles = "font-heading text-base font-bold text-foreground";

// 12px grey line under the heading.
const introStyles = "mt-1 text-xs leading-relaxed text-muted-foreground";

// A thin light grey line between steps.
const listStyles = "mt-3 divide-y divide-border/75";

// One step: tick and text on the left, the link on the right; 12px above
// and below.
const rowStyles = "flex items-center justify-between gap-3 py-3";

// Tick and text, 10px apart. min-w-0 lets a long label shrink.
const leftGroup = "flex min-w-0 items-start gap-2.5";

// Done: a 20px filled dark green circle with a white tick.
const doneMarkStyles =
  "mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full " +
  "bg-primary text-surface";

// Not done: a 20px empty circle with a grey outline.
const openMarkStyles =
  "mt-0.5 inline-block size-5 shrink-0 rounded-full border-[1.75px] border-input";

const textColumn = "min-w-0";

// 13.5px label on one line, and an optional 12px grey note under it.
const labelStyles = "truncate text-[13.5px] font-medium text-foreground";
const noteStyles = "mt-0.5 text-xs text-muted-foreground";

// 12px dark green text link, underlined on hover.
const actionLinkStyles =
  "shrink-0 rounded-xs text-xs font-semibold text-primary underline-offset-4 hover:underline";

export function StorefrontChecklistCard() {
  const { business, pictures: builtPictures } = useVendorDashboard();
  const liveProductCount = useLiveProductCount();
  const dashboardHref = useDashboardHref();
  const pictures = useStorePictures(business.storeSlug, builtPictures);

  // A unique id, so the heading can name the section.
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className={cardStyles}>
      <h2 id={headingId} className={titleStyles}>
        Storefront checklist
      </h2>
      <p className={introStyles}>
        Complete these essentials to keep your storefront professional.
      </p>

      <ul className={listStyles}>
        {storefrontChecklist(pictures, liveProductCount).map((item) => {
          // Read out before the label, so the step's state comes first.
          let stateForScreenReaders = "Not done: ";
          if (item.completed) {
            stateForScreenReaders = "Done: ";
          }

          return (
            <li key={item.id} className={rowStyles}>
              <div className={leftGroup}>
                {item.completed ? (
                  <span aria-hidden="true" className={doneMarkStyles}>
                    <Check className="size-3 stroke-[2.75]" />
                  </span>
                ) : (
                  <span aria-hidden="true" className={openMarkStyles} />
                )}

                <div className={textColumn}>
                  <p className={labelStyles}>
                    {/* sr-only: read by screen readers, not shown on screen. */}
                    <span className="sr-only">{stateForScreenReaders}</span>
                    {item.label}
                  </p>
                  {item.note && <p className={noteStyles}>{item.note}</p>}
                </div>
              </div>

              <Link href={dashboardHref(item.actionPath)} className={actionLinkStyles}>
                {item.actionLabel}
                {/* Heard, not shown: "Update" becomes "Update store logo".
                    The visible word stays first, so voice control users can
                    still say "click Update". */}
                {item.actionContext && (
                  <span className="sr-only"> {item.actionContext}</span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
