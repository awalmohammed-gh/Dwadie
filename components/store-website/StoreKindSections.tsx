import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreAskPanel } from "@/components/store-website/StoreAskPanel";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { TemplateProductCard } from "@/components/store-website/StoreProductGrid";
import { ArtisanProductCard } from "@/components/store-website/artisan/ArtisanProductCard";
import type { KindSection } from "@/lib/store-kinds";
import type { StoreLayoutStyle, StoreTemplateId } from "@/lib/types";

// The departments of a store that sells several kinds of products (17.38), on
// its homepage: one block for each kind, like the departments of a large shop.
//
//   from 1024px  a panel on the left with the kind's name, its categories and
//                "Shop all"; its products beside it
//   smaller      the panel on top, with the products in a row to swipe
//
// Every template has the same blocks with its own colours, headings and
// product cards (looks). Artisan's panel has a photo on top (17.59).
// lib/store-kinds.ts chooses what is in them.
//
// Server Component: the cards themselves run in the browser.

type StoreKindSectionsProps = {
  /** From kindSections. Nothing shows when it is empty. */
  sections: KindSection[];
  storeSlug: string;
  templateId: StoreTemplateId;
  layoutStyle: StoreLayoutStyle;
  /** Opens a WhatsApp chat with the store, if its number can be used. */
  whatsAppHref?: string;
};

const mostCategories = 6;

// ── Styles ───────────────────────────────────────────────────

const blockStyles =
  "lg:grid lg:grid-cols-[15.5rem_minmax(0,1fr)] lg:gap-5 xl:grid-cols-[17rem_minmax(0,1fr)]";

const panelStyles = "flex flex-col gap-4 p-5 lg:p-7";
const panelTopStyles = "flex items-baseline justify-between gap-4 lg:block";

// The photo takes the height that is left from 1024px, and the words go under
// it.
const withPhotoStyles = "overflow-hidden rounded-xl lg:flex lg:flex-col";
const photoStyles = "relative aspect-5/2 bg-store-band sm:aspect-4/1 lg:aspect-auto lg:min-h-44 lg:flex-1";

const headingStyles = "font-heading text-2xl leading-tight lg:text-[1.75rem]";

const categoriesStyles = "flex flex-wrap gap-x-5 lg:flex-col lg:gap-0";
const categoryStyles =
  "inline-flex min-h-10 items-center text-[15px] leading-5 underline-offset-4 hover:underline";

const descriptionStyles = "max-w-80 text-[15px] leading-6 opacity-90";

const shopAllStyles =
  "group inline-flex min-h-11 shrink-0 items-center justify-center gap-2 text-[15px] font-semibold " +
  "transition-colors duration-150";
// "Shop all" is a plain link beside the name on small screens, and a button at
// the bottom of the panel from 1024px.
const shopAllOnTop = "underline-offset-4 hover:underline lg:hidden";
const shopAllAtBottom = "mt-auto self-start px-5 max-lg:hidden";
const arrowStyles =
  "size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5";

// Three or more products: a row to swipe below 1024px, reaching both edges of
// the screen. relative keeps the cards' hidden words inside it.
const swipeRowStyles =
  "relative -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 " +
  "[scrollbar-width:none] sm:-mx-5 sm:scroll-px-5 sm:gap-4 sm:px-5 " +
  "lg:mx-0 lg:grid lg:gap-5 lg:overflow-visible lg:p-0";
const swipeItemStyles =
  "w-[56%] max-w-64 shrink-0 snap-start sm:w-[36%] md:w-[29%] lg:w-auto lg:max-w-none";
const sideBySideStyles = "grid grid-cols-2 gap-3 sm:gap-4 lg:gap-5";
const itemStyles = "min-w-0";

const threeColumns = "lg:grid-cols-3";
// The fourth product shows from 1280px, where there is room.
const fourColumns = "lg:grid-cols-3 xl:grid-cols-4";
const fourthStyles = "lg:max-xl:hidden";

const photoSizes = "(min-width: 1280px) 290px, (min-width: 1024px) 230px, (min-width: 640px) 36vw, 56vw";

type KindLook = {
  /** The space under the last block, in templates whose sections bring their
      own. Most templates space their sections themselves. */
  spacing?: string;
  panel: string;
  heading: string;
  /** "Shop all" as a button. */
  button: string;
  /** The space between the products, when it is not the usual one. */
  products?: string;
  /** The panel starts with a photo of one of the kind's categories. */
  hasPhoto?: boolean;
};

const looks: Record<StoreTemplateId, KindLook> = {
  tech: {
    panel: "rounded-xl bg-store-primary text-surface [&_a:focus-visible]:outline-surface",
    heading: "font-bold tracking-[-0.02em]",
    button: "rounded-control bg-surface text-store-action hover:bg-store-band",
  },
  boutique: {
    spacing: "py-5 lg:py-7",
    panel: "rounded-sm bg-store-band text-foreground",
    heading: "font-normal tracking-[-0.02em] lg:text-[2rem]",
    button: "rounded-sm bg-store-action text-surface hover:bg-store-action-hover",
  },
  fresh: {
    panel: "rounded-md bg-store-band text-foreground",
    heading: "font-extrabold tracking-tight text-store-primary",
    button: "rounded-lg bg-store-primary text-surface hover:bg-store-primary-hover",
    // Side by side, their labels join into one shelf edge (17.61).
    products: "gap-0! max-lg:pl-2.5! sm:max-lg:pl-3!",
  },
  beauty: {
    panel: "rounded-xl bg-store-band text-store-primary",
    heading: "font-semibold tracking-[-0.015em]",
    button: "rounded-control bg-store-primary text-surface hover:bg-store-primary-hover",
  },
  fragrance: {
    panel: "rounded-control bg-store-band text-store-primary",
    heading: "font-medium tracking-[-0.015em]",
    button: "rounded-control bg-store-primary text-surface hover:bg-store-primary-hover",
  },
  artisan: {
    panel: "bg-store-band",
    heading: "font-semibold tracking-[-0.01em]",
    button: "rounded-lg bg-store-action text-surface hover:bg-store-action-hover",
    hasPhoto: true,
  },
};

export function StoreKindSections({ sections, ...shared }: StoreKindSectionsProps) {
  if (sections.length === 0) {
    return null;
  }

  return (
    <div className={`flex flex-col gap-10 lg:gap-12 ${looks[shared.templateId].spacing ?? ""}`}>
      {sections.map((section) => (
        <KindBlock key={section.slug} section={section} {...shared} />
      ))}
    </div>
  );
}

type KindBlockProps = Omit<StoreKindSectionsProps, "sections"> & { section: KindSection };

function KindBlock({
  section,
  storeSlug,
  templateId,
  layoutStyle,
  whatsAppHref,
}: KindBlockProps) {
  const look = looks[templateId];
  const headingId = `kind-${section.slug}`;
  const { cards, categories } = section;
  const onlyCategory = categories.length === 1 ? categories[0] : undefined;

  const photoSrc = look.hasPhoto
    ? categories.find(({ imageSrc }) => imageSrc !== undefined)?.imageSrc
    : undefined;

  const isSwiped = cards.length > 2;
  const rowStyles = isSwiped ? swipeRowStyles : sideBySideStyles;
  const cardStyles = isSwiped ? swipeItemStyles : itemStyles;

  const shopAllWords = (
    <>
      Shop all
      <span className="sr-only"> {section.name}</span>
      <ArrowRight aria-hidden="true" className={arrowStyles} />
    </>
  );

  return (
    <section aria-labelledby={headingId}>
      <StoreContainer>
        <div className={blockStyles}>
          <KindPanel photoSrc={photoSrc} className={look.panel}>
            <div className={panelTopStyles}>
              <h2 id={headingId} className={`${headingStyles} ${look.heading}`}>
                {section.name}
              </h2>
              <Link href={section.href} className={`${shopAllStyles} ${shopAllOnTop}`}>
                {shopAllWords}
              </Link>
            </div>

            {/* One category is the same as "Shop all", so its words show
                instead of a link. */}
            {onlyCategory !== undefined ? (
              <p className={descriptionStyles}>{onlyCategory.description ?? onlyCategory.name}</p>
            ) : (
              <ul role="list" className={categoriesStyles}>
                {categories.slice(0, mostCategories).map((category) => (
                  <li key={category.slug}>
                    <Link href={category.href} className={categoryStyles}>
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            <Link
              href={section.href}
              className={`${shopAllStyles} ${shopAllAtBottom} ${look.button}`}
            >
              {shopAllWords}
            </Link>
          </KindPanel>

          <ul
            role="list"
            aria-labelledby={headingId}
            className={`max-lg:mt-4 ${rowStyles} ${look.products ?? ""} ${cards.length > 3 ? fourColumns : threeColumns}`}
          >
            {cards.map((card, index) => (
              <li key={card.slug} className={`${cardStyles} ${index === 3 ? fourthStyles : ""}`}>
                {templateId === "artisan" ? (
                  <ArtisanProductCard card={card} storeSlug={storeSlug} imageSizes={photoSizes} />
                ) : (
                  <TemplateProductCard
                    card={card}
                    storeSlug={storeSlug}
                    templateId={templateId}
                    layoutStyle={layoutStyle}
                    imageSizes={photoSizes}
                  />
                )}
              </li>
            ))}

            {/* An invitation to ask fills the row of one or two products. */}
            {whatsAppHref !== undefined && !isSwiped && (
              <li className={cards.length === 1 ? "lg:col-span-2" : "max-lg:hidden"}>
                <StoreAskPanel
                  whatsAppHref={whatsAppHref}
                  colour={["artisan", "fresh"].includes(templateId) ? "band" : "tint"}
                />
              </li>
            )}
          </ul>
        </div>
      </StoreContainer>
    </section>
  );
}

type KindPanelProps = {
  /** Shown above the words, when the template has photos here. */
  photoSrc?: string;
  /** The template's own panel. */
  className: string;
  children: ReactNode;
};

function KindPanel({ photoSrc, className, children }: KindPanelProps) {
  if (photoSrc === undefined) {
    return <div className={`${panelStyles} ${className}`}>{children}</div>;
  }
  return (
    <div className={`${withPhotoStyles} ${className}`}>
      <div className={photoStyles}>
        <Image
          src={photoSrc}
          alt=""
          fill
          sizes="(min-width: 1024px) 272px, 100vw"
          className="object-cover"
        />
      </div>
      <div className={panelStyles}>{children}</div>
    </div>
  );
}
