import { MapPin } from "lucide-react";
import { StoreAvatar } from "@/components/store-website/StoreAvatar";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { StorefrontStore } from "@/lib/types";

// "Sold by" on a product's marketplace page (16.39): who sells the
// product, where they are, and a way to their own website, where the
// shopper sees everything else they sell. Shown under the order buttons.
//
// Server Component: no state.

type MarketplaceSoldByProps = {
  store: StorefrontStore;
  /** The store's website, e.g. "/amasfashion". */
  storeHref: string;
};

// ── Styles ───────────────────────────────────────────────────

// A light grey box with a line around it, 16px inside, 12px corners.
const panelStyles = "rounded-xl border border-border bg-background p-4";

// The store's logo or initials beside its name and town, 12px apart.
const identityStyles = "flex items-center gap-3";
const labelStyles = "text-xs font-medium text-muted-foreground";
const nameStyles = "font-heading text-base font-semibold text-foreground";
const townStyles = "mt-0.5 flex items-center gap-1 text-sm text-muted-foreground";

// "Visit store": full width under the name, 16px down.
const buttonStyles = "mt-4 w-full";

export function MarketplaceSoldBy({ store, storeHref }: MarketplaceSoldByProps) {
  return (
    <section aria-labelledby="sold-by-heading" className={panelStyles}>
      <div className={identityStyles}>
        <StoreAvatar
          storeSlug={store.slug}
          name={store.name}
          logoSrc={store.logoSrc}
          size="md"
        />
        <div className="min-w-0">
          <h2 id="sold-by-heading" className={labelStyles}>
            Sold by
          </h2>
          <p className={nameStyles}>{store.name}</p>
          <p className={townStyles}>
            <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
            {store.location}
          </p>
        </div>
      </div>
      <ButtonLink href={storeHref} variant="outline" className={buttonStyles}>
        Visit {store.name}
      </ButtonLink>
    </section>
  );
}
