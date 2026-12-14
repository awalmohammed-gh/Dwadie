import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  mutedBodyTextStyles,
  pageHeadingStyles,
} from "@/components/store-website/storeWebsiteStyles";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { StoreMenuLink } from "@/lib/types";

// The top of a store website page that is not the homepage (16.29): the
// breadcrumbs, the page's heading and an optional sentence, on the light
// grey background with a line under it. Shop, category, search, wishlist,
// About, Contact, FAQ and policy pages all start with it, so they look
// alike.
//
// Server Component: no state.

type StorePageTitleProps = {
  /** The page's heading, also the breadcrumbs' last step. */
  title: string;
  /** The levels above this page, top first, e.g. Home, then Shop. */
  breadcrumbItems: StoreMenuLink[];
  /** A short grey sentence under the heading. Optional. */
  description?: string;
};

// The deeper cream band with a line under it (16.42): 16px above the
// breadcrumbs, 40px under the words (48px from 1024px).
const bandStyles = "border-b border-border bg-store-band pt-4 pb-10 lg:pb-12";

// The heading, 24px under the breadcrumbs.
const headingSpacing = "mt-6";

// The sentence: 12px under the heading, at most about 70 letters wide.
const descriptionStyles = "mt-3 max-w-160";

export function StorePageTitle({ title, breadcrumbItems, description }: StorePageTitleProps) {
  return (
    <div className={bandStyles}>
      <StoreContainer>
        <Breadcrumbs items={breadcrumbItems} current={title} />
        <h1 className={`${pageHeadingStyles} ${headingSpacing}`}>{title}</h1>
        {description !== undefined && (
          <p className={`${mutedBodyTextStyles} ${descriptionStyles}`}>{description}</p>
        )}
      </StoreContainer>
    </div>
  );
}
