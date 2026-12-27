import { ShoppingBag } from "lucide-react";
import { StoreAskPanel } from "@/components/store-website/StoreAskPanel";
import { StoreProductCard } from "@/components/store-website/StoreProductCard";
import { BeautyProductCard } from "@/components/store-website/beauty/BeautyProductCard";
import { BoutiqueProductCard } from "@/components/store-website/boutique/BoutiqueProductCard";
import { FragranceProductCard } from "@/components/store-website/fragrance/FragranceProductCard";
import { FreshProductCard } from "@/components/store-website/fresh/FreshProductCard";
import { TechProductCard } from "@/components/store-website/tech/TechProductCard";
import { EmptyState } from "@/components/ui/EmptyState";
import type {
  StoreLayoutStyle,
  StoreProductCard as CardData,
  StoreTemplateId,
} from "@/lib/types";

// A store website's products in responsive rows (16.18, 16.56):
//
//   phones       2 across
//   from 768px   3 across (tablets)
//   from 1024px  4 across (laptops)
//   from 1280px  5 across (wide desktops)
//
// A Boutique store shows its photos larger (17.32): 2 across, then 3 from
// 768px. Its one full row is 4 across from 1024px.
//
// A Tech store shows bordered cards with their specifications (17.33): 2
// across, then 3 from 768px and 4 from 1024px. Its one full row is as wide as
// the number of products in it: up to 5, and one or two have wide cards.
//
// A Beauty store has larger photos (17.35): 2 across, then 3 from 768px and 4
// from 1024px.
//
// A Fresh or Artisan store with only one to three products has larger cards in
// its homepage's row, and an invitation to ask fills what is left (17.37).
//
// Dispatches each product card to the active template's card design
// (Tech, Boutique, Fresh, Beauty, Fragrance or Artisan) so homepage featured rows,
// Shop, Collections, Search and Wishlist pages all share one cohesive
// visual identity per vendor.
//
// Server Component: individual product cards run as Client Components.

type StoreProductGridProps = {
  cards: CardData[];
  storeSlug: string;
  layoutStyle: StoreLayoutStyle;
  /** Active template ID selecting the matching product card component. */
  templateId?: StoreTemplateId;
  /** Accessible name for the product list, e.g. "Featured products". */
  label: string;
  /** Keep the grid to one full row at every breakpoint (homepage featured row). */
  oneRow?: boolean;
  /** Opens a WhatsApp chat with the store. Given for the homepage's main row
      only, where it fills the row of a store with few products. */
  askHref?: string;
  /** Empty state title and description when `cards` is empty. */
  emptyTitle?: string;
  emptyDescription?: string;
  /** Layout spacing classes only. */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

const gridStyles =
  "grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6 xl:grid-cols-5";

/** Up to three products: 3 across from 768px, whose photos are larger. */
const mostFewCards = 3;
const fewCardsStyles = "grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6";
const fewPhotoSizes = "(min-width: 1320px) 392px, (min-width: 768px) 33vw, 50vw";

/** Where the invitation goes beside one or two cards: the rest of the row. On
    phones, under two cards, a row of its own. */
const askPlaces: Record<number, string> = {
  1: "md:col-span-2",
  2: "max-md:col-span-2",
};

const boutiqueGridStyles =
  "grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:gap-x-6 lg:gap-y-12";
const boutiqueRowStyles =
  "grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6";
const boutiquePhotoSizes = "(min-width: 1320px) 392px, (min-width: 768px) 33vw, 50vw";

const beautyGridStyles =
  "grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-y-12";
const beautyPhotoSizes = "(min-width: 1024px) 300px, (min-width: 768px) 33vw, 50vw";

const fragranceGridStyles =
  "grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5";
const fragrancePhotoSizes = "(min-width: 1024px) 240px, (min-width: 768px) 33vw, 50vw";

const techGaps = "grid gap-3 lg:gap-4";
const techGridStyles = `${techGaps} grid-cols-2 md:grid-cols-3 lg:grid-cols-4`;
const techPhotoSizes = "(min-width: 1320px) 306px, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw";

/** A Tech store's one full row, by how many products are in it. */
function techRowStyles(count: number): string {
  if (count >= 5) {
    return `${techGridStyles} xl:grid-cols-5`;
  }
  if (count === 4) {
    return techGridStyles;
  }
  if (count === 3) {
    return `${techGaps} grid-cols-2 md:grid-cols-3`;
  }
  if (count === 2) {
    return `${techGaps} grid-cols-2 sm:grid-cols-1 lg:grid-cols-2`;
  }
  return techGaps;
}

/** One or two products alone in a row have wide cards, so the row is full. */
const mostWideCards = 2;
const wideTechPhotoSizes = "(min-width: 640px) 490px, 100vw";

const photoSizes =
  "(min-width: 1320px) 240px, (min-width: 1280px) 20vw, (min-width: 1024px) 25vw, " +
  "(min-width: 768px) 33vw, 50vw";

const oneRowVisibility = ["", "", "", "md:max-lg:hidden", "hidden xl:block"];

type TemplateProductCardProps = {
  card: CardData;
  storeSlug: string;
  templateId: StoreTemplateId;
  layoutStyle: StoreLayoutStyle;
  /** How wide the photo is shown, for the browser to pick a file size. */
  imageSizes: string;
  /** One or two Tech cards alone in a row (17.33). */
  wide?: boolean;
};

/** A product in the design of the store's template. */
export function TemplateProductCard({
  card,
  storeSlug,
  templateId,
  layoutStyle,
  imageSizes,
  wide = false,
}: TemplateProductCardProps) {
  switch (templateId) {
    case "tech":
      return (
        <TechProductCard
          card={card}
          storeSlug={storeSlug}
          imageSizes={imageSizes}
          wide={wide}
        />
      );
    case "boutique":
      return (
        <BoutiqueProductCard
          card={card}
          storeSlug={storeSlug}
          imageSizes={imageSizes}
        />
      );
    case "fresh":
      return (
        <FreshProductCard
          card={card}
          storeSlug={storeSlug}
          imageSizes={imageSizes}
        />
      );
    case "beauty":
      return (
        <BeautyProductCard
          card={card}
          storeSlug={storeSlug}
          imageSizes={imageSizes}
        />
      );
    case "fragrance":
      return (
        <FragranceProductCard
          card={card}
          storeSlug={storeSlug}
          imageSizes={imageSizes}
        />
      );
    case "artisan":
      return (
        <StoreProductCard
          card={card}
          storeSlug={storeSlug}
          layoutStyle={layoutStyle}
          imageSizes={imageSizes}
        />
      );
  }
}

export function StoreProductGrid({
  cards,
  storeSlug,
  layoutStyle,
  templateId = "artisan",
  label,
  oneRow = false,
  askHref,
  emptyTitle = "No products here yet",
  emptyDescription = "Have a look at the rest of the shop.",
  className,
}: StoreProductGridProps) {
  if (cards.length === 0) {
    return (
      <EmptyState
        icon={<ShoppingBag />}
        title={emptyTitle}
        description={emptyDescription}
        className={className}
      />
    );
  }

  const hasFewCards = askHref !== undefined && cards.length <= mostFewCards;
  let columns = hasFewCards ? fewCardsStyles : gridStyles;
  let cardPhotoSizes = hasFewCards ? fewPhotoSizes : photoSizes;
  let mostInOneRow = oneRowVisibility.length;
  if (templateId === "boutique") {
    columns = boutiqueGridStyles;
    cardPhotoSizes = boutiquePhotoSizes;
    if (oneRow) {
      columns = boutiqueRowStyles;
      mostInOneRow = 4;
    }
  }

  if (templateId === "beauty") {
    columns = beautyGridStyles;
    cardPhotoSizes = beautyPhotoSizes;
  }
  if (templateId === "fragrance") {
    columns = fragranceGridStyles;
    cardPhotoSizes = fragrancePhotoSizes;
  }

  const wideCards = oneRow && cards.length <= mostWideCards;
  if (templateId === "tech") {
    columns = oneRow ? techRowStyles(cards.length) : techGridStyles;
    cardPhotoSizes = wideCards ? wideTechPhotoSizes : techPhotoSizes;
  }

  const gridClasses = [columns, className].filter(Boolean).join(" ");
  const shownCards = oneRow ? cards.slice(0, mostInOneRow) : cards;
  const askPlace = askPlaces[cards.length];

  return (
    <ul role="list" aria-label={label} className={gridClasses}>
      {shownCards.map((card, index) => (
        <li
          key={card.slug}
          className={oneRow ? oneRowVisibility[index] : undefined}
        >
          <TemplateProductCard
            card={card}
            storeSlug={storeSlug}
            templateId={templateId}
            layoutStyle={layoutStyle}
            imageSizes={cardPhotoSizes}
            wide={wideCards}
          />
        </li>
      ))}
      {askHref !== undefined && askPlace !== undefined && (
        <li className={askPlace}>
          <StoreAskPanel whatsAppHref={askHref} />
        </li>
      )}
    </ul>
  );
}
