// The two white boxes beside the photos on a marketplace product page: how
// the order reaches the shopper, and who sells it.

import Link from "next/link";
import { ArrowRight, BadgeCheck, MapPin, Store, Truck } from "lucide-react";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { StoreAvatar } from "@/components/store-website/StoreAvatar";
import type { StorefrontStore } from "@/lib/types";

// ── Styles ───────────────────────────────────────────────────

const panelStyles = "rounded-2xl border border-border bg-surface p-4 sm:p-5";
const panelTitleStyles = "font-heading text-lg leading-tight font-extrabold text-forest";

const waysStyles = "mt-3.5 divide-y divide-border rounded-xl border border-border text-sm";
const wayStyles = "flex items-center gap-3.5 px-4 py-3";

// The store on the left, "Contact vendor" on the right after a thin line.
// Where they don't fit side by side, the button takes a line of its own.
const vendorRowStyles = "flex flex-wrap items-center gap-x-5 gap-y-4";
const contactStyles =
  "inline-flex min-h-11 grow items-center justify-center gap-2 rounded-xl px-4 " +
  "border border-forest text-sm font-bold text-forest hover:bg-primary-soft " +
  "min-[480px]:max-md:grow-0 xl:grow-0";

export function MarketplaceDeliveryPanel() {
  return (
    <section aria-labelledby="delivery-heading" className={panelStyles}>
      <h2 id="delivery-heading" className={`flex items-center gap-2.5 ${panelTitleStyles}`}>
        <Truck aria-hidden="true" className="size-5.5" /> Delivery &amp; pickup
      </h2>
      <ul role="list" className={waysStyles}>
        <li className={wayStyles}>
          <Truck aria-hidden="true" className="size-5 shrink-0 text-forest" />
          <span><strong>Doorstep delivery:</strong> arranged with the seller</span>
        </li>
        <li className={wayStyles}>
          <Store aria-hidden="true" className="size-5 shrink-0 text-forest" />
          <span><strong>Self pickup:</strong> collect from the seller</span>
        </li>
      </ul>
      <p className="mt-3 text-[13px] text-muted-foreground">
        Choose your preferred option at checkout.
      </p>
    </section>
  );
}

type MarketplaceVendorPanelProps = {
  store: StorefrontStore;
  storeHref: string;
  /** Opens WhatsApp. Left out when the store has no usable number. */
  contactHref?: string;
};

export function MarketplaceVendorPanel({ store, storeHref, contactHref }: MarketplaceVendorPanelProps) {
  return (
    <section aria-labelledby="vendor-heading" className={`${panelStyles} ${vendorRowStyles}`}>
      <div className="flex min-w-0 grow items-center gap-4">
        <StoreAvatar storeSlug={store.slug} name={store.name} logoSrc={store.logoSrc} size="lg" />
        <div className="min-w-0">
          <h2 id="vendor-heading" className={panelTitleStyles}>{store.name}</h2>
          {store.verified && (
            <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-forest">
              <BadgeCheck aria-hidden="true" className="size-4" /> Verified vendor
            </p>
          )}
          {store.location && (
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin aria-hidden="true" className="size-4 shrink-0" /> {store.location}
            </p>
          )}
          <Link
            href={storeHref}
            className="mt-1.5 inline-flex min-h-6 items-center gap-1.5 rounded-sm text-sm font-bold text-forest underline underline-offset-4 hover:no-underline"
          >
            Visit store <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
      {contactHref && (
        <>
          <span aria-hidden="true" className="hidden h-16 w-px bg-border xl:block" />
          <a href={contactHref} target="_blank" rel="noreferrer" className={contactStyles}>
            <WhatsAppIcon className="size-5" /> Contact vendor
          </a>
        </>
      )}
    </section>
  );
}
