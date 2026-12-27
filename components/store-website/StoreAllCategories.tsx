import Image from "next/image";
import Link from "next/link";
import { ImageOff } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StorePageTitle } from "@/components/store-website/StorePageTitle";
import { StoreSectionHeader } from "@/components/store-website/StoreSectionHeader";
import { severalKinds } from "@/lib/store-kinds";
import { storeShopHref } from "@/lib/store-website";
import { storefrontHref } from "@/lib/storefront";
import type { StoreCategoryLink, StorefrontStore } from "@/lib/types";

// The "All categories" page of a store (17.38): each category's photo, name and
// number of products. A store with several kinds of products has them under a
// heading for each kind, with links at the top that jump to it.
//
// Every template shares it: the colours, corners and headings come from the
// store's theme.
//
// Server Component: no client state.

type StoreAllCategoriesProps = {
  store: StorefrontStore;
  categories: StoreCategoryLink[];
};

// ── Styles ───────────────────────────────────────────────────

const pageStyles = "flex flex-col gap-12 py-10 lg:gap-16 lg:py-14";

const jumpListStyles = "flex flex-wrap gap-2";
const jumpLinkStyles =
  "inline-flex min-h-11 items-center rounded-full border border-border bg-surface px-4 text-sm " +
  "font-medium text-foreground transition-colors duration-150 hover:border-store-primary " +
  "hover:text-store-primary";

// The heading stays clear of the header when a link jumps to it.
const kindStyles = "scroll-mt-28";

const gridStyles =
  "grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6 " +
  "lg:gap-y-10";

const photoBoxStyles =
  "relative grid aspect-[4/3] place-items-center overflow-hidden rounded-control bg-store-band " +
  "text-store-primary/50";
const photoStyles =
  "object-cover transition-transform duration-500 group-hover:scale-[1.03] " +
  "motion-reduce:transition-none motion-reduce:group-hover:scale-100";
const nameStyles =
  "mt-3 block font-heading text-base leading-snug font-semibold wrap-break-word text-foreground " +
  "underline-offset-4 group-hover:text-store-primary group-hover:underline lg:text-lg";
const countStyles = "mt-0.5 block text-sm text-muted-foreground";

const photoSizes = "(min-width: 1024px) 300px, (min-width: 640px) 33vw, 50vw";

export function StoreAllCategories({ store, categories }: StoreAllCategoriesProps) {
  const kinds = severalKinds(store, categories);

  return (
    <>
      <StorePageTitle
        title="All categories"
        breadcrumbItems={[
          { label: "Home", href: storefrontHref(store) },
          { label: "Shop", href: storeShopHref(store) },
        ]}
        description={`Everything ${store.name} sells, sorted so you can find it quickly.`}
      />

      <StoreContainer className={pageStyles}>
        {kinds.length === 0 && <CategoryGrid categories={categories} label="All categories" />}

        {kinds.length > 0 && (
          <nav aria-label="Kinds of products">
            <ul role="list" className={jumpListStyles}>
              {kinds.map((kind) => (
                <li key={kind.slug}>
                  <a href={`#${kind.slug}`} className={jumpLinkStyles}>
                    {kind.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {kinds.map((kind) => (
          <section key={kind.slug} aria-labelledby={kind.slug}>
            <div className={kindStyles}>
              <StoreSectionHeader
                id={kind.slug}
                title={kind.name}
                link={{ label: "Shop all", about: kind.name, href: kind.href }}
              />
            </div>
            <CategoryGrid categories={kind.categories} label={kind.name} className="mt-5 lg:mt-7" />
          </section>
        ))}
      </StoreContainer>
    </>
  );
}

type CategoryGridProps = {
  categories: StoreCategoryLink[];
  /** The list's name for screen readers. */
  label: string;
  /** For layout only (outer spacing). */
  className?: string;
};

function CategoryGrid({ categories, label, className = "" }: CategoryGridProps) {
  return (
    <ul role="list" aria-label={label} className={`${gridStyles} ${className}`}>
      {categories.map(({ slug, href, name, imageSrc, productCount }) => (
        <li key={slug}>
          <Link href={href} className="group block rounded-control">
            <span className={photoBoxStyles}>
              {imageSrc === undefined ? (
                <ImageOff aria-hidden="true" strokeWidth={1.5} className="size-8" />
              ) : (
                <Image src={imageSrc} alt="" fill sizes={photoSizes} className={photoStyles} />
              )}
            </span>
            <span className={nameStyles}>{name}</span>
            <span className={countStyles}>
              {productCount} {productCount === 1 ? "product" : "products"}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
