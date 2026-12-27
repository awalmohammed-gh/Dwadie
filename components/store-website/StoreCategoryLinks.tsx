import Link from "next/link";
import { severalKinds } from "@/lib/store-kinds";
import { storeShopHref } from "@/lib/store-website";
import type { StoreCategoryLink, StorefrontStore, StoreKind, StoreMenuLink } from "@/lib/types";

// The store's categories as a row of pill links above the products on
// the shop and category pages (16.22, 16.23): "All" (the shop) and one per
// category. The page being shown is filled with the store's colour and
// named "current page" for screen readers. On phones the row scrolls
// sideways instead of wrapping onto many lines.
//
// A store with several kinds of products has two rows (17.38): the kinds, and
// under them the categories of the kind being shown.
//
// Plain links, for the server or the browser.

type StoreCategoryLinksProps = {
  store: StorefrontStore;
  categories: StoreCategoryLink[];
  /** The kind being shown, in a store with several. */
  currentKind?: StoreKind;
  /** The category being shown, or undefined on the shop and a kind's page. */
  currentSlug?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// One row that scrolls sideways when it is too wide, 8px between pills.
// The -mx and px let the pills scroll to the screen's edges on phones.
const rowStyles = "-mx-4 flex gap-2 overflow-x-auto overscroll-x-none px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0";

// Each pill: 40px tall, fully rounded, 14px medium, a light border.
const pillStyles =
  "inline-flex min-h-10 shrink-0 items-center rounded-full border px-4 text-sm " +
  "font-medium whitespace-nowrap transition-colors duration-150";

// Not current: white with a grey border, darker on hover.
const pillIdleStyles = "border-border bg-surface text-foreground hover:border-input";

// Current: filled with the store's colour, white words.
const pillCurrentStyles = "border-store-primary bg-store-primary text-surface";

// The chosen kind, while one of its categories is shown: only outlined.
const pillOpenStyles = "border-store-primary bg-surface text-store-primary";

type PillLook = "idle" | "current" | "open";

const pillLooks: Record<PillLook, string> = {
  idle: pillIdleStyles,
  current: pillCurrentStyles,
  open: pillOpenStyles,
};

type Pill = StoreMenuLink & { look: PillLook };

export function StoreCategoryLinks({
  store,
  categories,
  currentKind,
  currentSlug,
  className = "",
}: StoreCategoryLinksProps) {
  if (categories.length === 0) {
    return null;
  }

  const kinds = severalKinds(store, categories);
  const showsWholeShop = currentKind === undefined && currentSlug === undefined;
  const all: Pill = {
    label: "All",
    href: storeShopHref(store),
    look: showsWholeShop ? "current" : "idle",
  };

  function categoryPill(category: StoreCategoryLink): Pill {
    const isCurrent = category.slug === currentSlug;
    return { label: category.name, href: category.href, look: isCurrent ? "current" : "idle" };
  }

  function kindPill(kind: StoreKind): Pill {
    let look: PillLook = "idle";
    if (kind.slug === currentKind?.slug) {
      look = currentSlug === undefined ? "current" : "open";
    }
    return { label: kind.name, href: kind.href, look };
  }

  if (kinds.length === 0) {
    return (
      <nav aria-label="Categories" className={className}>
        <PillRow pills={[all, ...categories.map(categoryPill)]} />
      </nav>
    );
  }

  return (
    <nav aria-label="Categories" className={`flex flex-col gap-3 ${className}`}>
      <PillRow pills={[all, ...kinds.map(kindPill)]} label="Kinds of products" />
      {currentKind !== undefined && (
        <PillRow pills={currentKind.categories.map(categoryPill)} label={currentKind.name} />
      )}
    </nav>
  );
}

function PillRow({ pills, label }: { pills: Pill[]; label?: string }) {
  return (
    <ul role="list" aria-label={label} className={rowStyles}>
      {pills.map(({ label: words, href, look }) => (
        <li key={href}>
          <Link
            href={href}
            aria-current={look === "current" ? "page" : undefined}
            className={`${pillStyles} ${pillLooks[look]}`}
          >
            {words}
          </Link>
        </li>
      ))}
    </ul>
  );
}
