import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StoreHeaderIcons } from "@/components/store-website/StoreHeaderIcons";
import { StoreMainNavigation } from "@/components/store-website/StoreMainNavigation";
import { StorePhoneMenu } from "@/components/store-website/StorePhoneMenu";
import { StoreWordmark } from "@/components/store-website/StoreWordmark";
import { storefrontHref } from "@/lib/storefront";
import type { StoreCategoryLink, StorefrontStore } from "@/lib/types";

// A store website's header (16.11, 16.45): cream like the page, 64px tall
// (72px from 1024px), staying at the top while the page scrolls.
//
//   phones and tablets  menu button, the store's logo and name, icons
//   from 1024px         logo and name, the main links, icons
//
// Only the store's own brand shows here (VS9): its name in the serif
// heading font, with its logo when it has one (StoreWordmark, 16.45).
//
// Server Component: the parts that need the browser (menu, links, counts)
// are Client Components of their own.

type StoreSiteHeaderProps = {
  store: StorefrontStore;
  /** The logo to show (17.18). Leave out for the name alone. */
  logoSrc?: string;
  /** The store's categories, for the Collections list and the phone menu. */
  categories: StoreCategoryLink[];
};

// ── Styles ───────────────────────────────────────────────────

// Cream with a light line under it, above the page while it scrolls.
const headerStyles = "sticky top-0 z-40 border-b border-border bg-cream";

// 64px tall, 72px from 1024px. The logo and links on the left take the
// spare room; the icons keep their size on the right.
const rowStyles = "flex h-16 items-center gap-2 lg:h-18 lg:gap-6";

// The menu button and the logo together on the left. min-w-0 lets a long
// store name shrink instead of pushing the icons off the screen.
const brandStyles = "flex min-w-0 flex-1 items-center gap-1 lg:flex-none";

// The main links, shown from 1024px, in the middle.
const navigationStyles = "hidden flex-1 justify-center lg:flex";

export function StoreSiteHeader({ store, logoSrc, categories }: StoreSiteHeaderProps) {
  return (
    <header className={headerStyles}>
      <StoreContainer>
        <div className={rowStyles}>
          <div className={brandStyles}>
            <StorePhoneMenu store={store} categories={categories} />
            <StoreWordmark
              name={store.name}
              logoSrc={logoSrc}
              href={storefrontHref(store)}
            />
          </div>

          <StoreMainNavigation
            store={store}
            categories={categories}
            className={navigationStyles}
          />

          <StoreHeaderIcons store={store} />
        </div>
      </StoreContainer>
    </header>
  );
}
