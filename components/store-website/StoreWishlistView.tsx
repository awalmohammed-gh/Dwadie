"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { StoreProductListing } from "@/components/store-website/StoreProductListing";
import { mutedBodyTextStyles } from "@/components/store-website/storeWebsiteStyles";
import { useWishlist, useWishlistRestored } from "@/components/store-website/useWishlist";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { Spinner } from "@/components/ui/Spinner";
import type {
  StoreLayoutStyle,
  StoreProductCard,
  StoreTemplateId,
} from "@/lib/types";

// The saved products on a store's wishlist page (16.28).
//
//   still reading   a spinner, so a full wishlist never flashes up empty
//   nothing saved   the approved EmptyState, with a link to the shop
//   saved products  the count, the order and the cards, oldest first
//
// A product taken out here (its heart tapped) stays on the page, with an
// empty heart, until the shopper leaves. The card does not vanish under
// their finger, the keyboard focus is not lost, and a mistaken tap can be
// undone with a second tap. A saved product the store no longer shows is
// left out.
//
// Client Component: the wishlist lives in the browser (16.26).

type StoreWishlistViewProps = {
  storeSlug: string;
  /** Every product the store shows; the saved ones are picked from it. */
  cards: StoreProductCard[];
  shopHref: string;
  layoutStyle: StoreLayoutStyle;
  templateId?: StoreTemplateId;
};

// The spinner, centred with 64px above and below.
const waitingStyles = "flex justify-center py-16";

// The note under the products: 32px above it, 14px grey words.
const noteStyles = `${mutedBodyTextStyles} mt-8 text-sm`;

export function StoreWishlistView({
  storeSlug,
  cards,
  shopHref,
  layoutStyle,
  templateId,
}: StoreWishlistViewProps) {
  const wishlist = useWishlist(storeSlug);
  const restored = useWishlistRestored();

  // Every product saved at some point during this visit, in the order it
  // was first seen. Products taken out stay in it (see the note above).
  const [shownSlugs, setShownSlugs] = useState<string[]>([]);

  // Adds newly saved products to the list. Done while rendering, which
  // React allows when it only happens on a change.
  const newSlugs = wishlist.savedSlugs.filter((slug) => !shownSlugs.includes(slug));
  if (newSlugs.length > 0) {
    setShownSlugs([...shownSlugs, ...newSlugs]);
  }

  if (!restored) {
    return (
      <div className={waitingStyles}>
        <Spinner label="Loading your wishlist" />
      </div>
    );
  }

  // The cards to show, in the list's order, skipping removed products.
  const shownCards: StoreProductCard[] = [];
  for (const slug of shownSlugs) {
    const card = cards.find((candidate) => candidate.slug === slug);
    if (card !== undefined) {
      shownCards.push(card);
    }
  }

  if (shownCards.length === 0) {
    return (
      <EmptyState
        icon={<Heart />}
        title="Nothing saved yet"
        description="Tap the heart on a product to keep it here for later."
        action={<ButtonLink href={shopHref}>Browse the shop</ButtonLink>}
      />
    );
  }

  return (
    <>
      <StoreProductListing
        cards={shownCards}
        storeSlug={storeSlug}
        layoutStyle={layoutStyle}
        templateId={templateId}
        label="Saved products"
      />
      <p className={noteStyles}>
        Your wishlist is kept on this device only. Products you take out stay here until you
        leave the page.
      </p>
    </>
  );
}
