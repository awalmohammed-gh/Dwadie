// A row of product cards on a marketplace product page: "More from" the
// store and "You may also like".
//
// Below 1024px the row scrolls sideways, with the next card peeking in to
// show there is more. From 1024px it is five columns. A store with fewer
// products than that ends its row with a panel about the store, so the row
// never stops halfway.

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MarketplaceProductCard } from "@/app/_components/MarketplaceProductCard";
import { MarketplaceSectionHeader } from "@/app/_components/MarketplaceSectionHeader";
import { StoreAvatar } from "@/components/store-website/StoreAvatar";
import type { MarketplaceCardProduct, QuickAdd, StorefrontStore } from "@/lib/types";

/** The most cards a row shows: one for each column. */
export const shelfColumns = 5;

type MarketplaceProductShelfProps = {
  /** The heading's id, unique on the page. */
  id: string;
  title: string;
  /** The link on the right, e.g. "View all" + "from Hood Hub". */
  action: { label: string; subject: string; href: string };
  products: MarketplaceCardProduct[];
  onAddToBag: (quickAdd: QuickAdd) => void;
  /** Words for the panel that fills a short row. */
  store?: Pick<StorefrontStore, "slug" | "name" | "logoSrc" | "description">;
};

// ── Styles ───────────────────────────────────────────────────

const rowStyles =
  "-mx-1 mt-4 grid auto-cols-[minmax(10rem,44%)] grid-flow-col gap-3 p-1 " +
  "overflow-x-auto overscroll-x-contain [scrollbar-width:thin] motion-safe:scroll-smooth " +
  "sm:auto-cols-[30%] " +
  "lg:mx-0 lg:mt-5 lg:grid-flow-row lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:p-0";

const storePanelStyles =
  "hidden flex-col items-start justify-center rounded-xl bg-sand p-6 lg:flex xl:px-8";

const storeLinkStyles =
  "mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl border border-forest px-4 " +
  "text-sm font-bold text-forest hover:bg-surface";

// How many columns the panel fills, by how many the cards leave empty.
const panelWidths: Record<number, string> = {
  1: "col-span-1",
  2: "col-span-2",
  3: "col-span-3",
  4: "col-span-4",
};

export function MarketplaceProductShelf({
  id,
  title,
  action,
  products,
  onAddToBag,
  store,
}: MarketplaceProductShelfProps) {
  if (products.length === 0) {
    return null;
  }

  const panelWidth = panelWidths[shelfColumns - products.length];

  return (
    <section aria-labelledby={id}>
      <MarketplaceSectionHeader
        id={id}
        title={title}
        actionLabel={action.label}
        actionSubject={action.subject}
        actionHref={action.href}
      />
      <ul role="list" className={rowStyles}>
        {products.map((product) => (
          <li key={product.id} className="min-w-0">
            <MarketplaceProductCard product={product} onAddToBag={onAddToBag} photoShape="wide" />
          </li>
        ))}
        {store && panelWidth && (
          <li className={`${storePanelStyles} ${panelWidth}`}>
            <StoreAvatar storeSlug={store.slug} name={store.name} logoSrc={store.logoSrc} size="lg" />
            <p className="mt-4 font-heading text-lg leading-tight font-extrabold text-forest">{store.name}</p>
            <p className="mt-2 line-clamp-5 max-w-sm text-sm leading-relaxed text-foreground/80">
              {store.description}
            </p>
            <Link href={action.href} className={storeLinkStyles}>
              Visit store <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </li>
        )}
      </ul>
    </section>
  );
}
