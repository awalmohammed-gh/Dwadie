// Shared TypeScript types: only types used by more than one file (rule N7, decision TY5).
// A type used by a single component stays in that component's file.
// Types only: this file adds no code to the browser.

// Button (2.1). Used by Button.tsx and the component preview page.
export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive";

// ButtonLink (2.1b). Used by ButtonLink.tsx and the component preview page.
export type ButtonLinkVariant = "primary" | "secondary" | "outline" | "ghost";

// Badge (2.9). Used by Badge.tsx and the component preview page.
export type BadgeVariant =
  | "neutral"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "brand";

// Avatar (2.10). Used by Avatar.tsx and the component preview page.
// "profile" is 64px on phones and 88px from 640px, for a store page (10.5).
export type AvatarSize = "sm" | "md" | "lg" | "xl" | "profile";

// Spinner (2.11). Used by Spinner.tsx and the component preview page.
export type SpinnerSize = "sm" | "md" | "lg";

// Category (3.15). Used by lib/categories.ts and CategoryList.tsx.
export type Category = {
  /** Shown under the picture. */
  name: string;
  /** The category's page. */
  href: string;
  /** Picture address. */
  imageSrc: string;
};

// Business (3.16). Used by lib/businesses.ts and BusinessCard.tsx.
export type Business = {
  /** e.g. "Hood Hub". */
  name: string;
  /** e.g. "Fashion & Clothing". */
  category: string;
  /** e.g. "Accra, Ghana". */
  location: string;
  /** The business's store page. */
  href: string;
  /** 16:9 cover photo address. */
  coverImageSrc: string;
  /** Logo address. Without it, the avatar shows the business's initials. */
  logoSrc?: string;
  /** The "Verified" badge shows only when this is true (BU6). */
  verified?: boolean;
};

// Pricing plan (3.22). Used by lib/pricing.ts, PricingCard.tsx and PricingGrid.tsx.
export type PricingPlan = {
  /** e.g. "Growth". */
  name: string;
  /** One short sentence under the name. */
  description: string;
  /** Shown large, e.g. "GH₵49". */
  price: string;
  /** Shown after the price, e.g. "/ month". */
  period: string;
  /** What the plan includes, one short line each. */
  features: string[];
  /** The button's text and address. */
  actionLabel: string;
  actionHref: string;
  /** Shows the "Recommended" badge and the solid button (3.23). */
  recommended?: boolean;
};

// FAQ entry (3.25). Used by lib/faqs.ts and FaqGroup.tsx.
export type FaqEntry = {
  question: string;
  answer: string;
};

// Navigation link (3.2). Moved here from lib/navigation.ts in 3.36, when the
// navbars got a `links` prop. Used by lib/navigation.ts, DesktopNavLinks.tsx,
// MobileNavPanel.tsx, DesktopNavbar.tsx and MobileNavbar.tsx.
export type NavLink = {
  label: string;
  href: string;
};

// Footer link (3.29). Used by lib/footer.ts, FooterLinkGroup.tsx and FooterCopyright.tsx.
export type FooterLink = {
  label: string;
  href: string;
};

// A titled group of footer links (3.29). Used by lib/footer.ts and Footer.tsx.
export type FooterLinkGroupData = {
  title: string;
  links: FooterLink[];
};

// Social platforms with an icon in FooterSocialLinks (3.30). Used by
// lib/footer.ts and FooterSocialLinks.tsx.
export type SocialPlatform = "whatsapp" | "instagram" | "facebook" | "tiktok";

// One official social account (3.30).
export type SocialLink = {
  platform: SocialPlatform;
  /** The account's full address. Only real, official accounts belong here. */
  href: string;
};

// Search suggestions (4.3). Used by lib/search-suggestions.ts,
// SearchSuggestions.tsx and MarketplaceSearch.tsx.
// `kind` tells the two apart, so code can check which one it has.

/** A product suggested under the marketplace search. */
export type ProductSuggestion = {
  kind: "product";
  /** e.g. "Ankara Dress". */
  name: string;
  /** e.g. "Fashion". Shown on the row's grey detail line. */
  category: string;
};

/** A business suggested under the marketplace search. */
export type BusinessSuggestion = {
  kind: "business";
  /** e.g. "Ama's Kitchen". */
  name: string;
  /** e.g. "Food & Drinks". */
  category: string;
  /** e.g. "Kumasi". The detail line shows "Food & Drinks, Kumasi". */
  town: string;
  /** The business's store page, for when choosing it opens the page (4.27). */
  href: string;
};

/** Either kind of suggestion: what onSuggestionSelect receives. */
export type SearchSuggestion = ProductSuggestion | BusinessSuggestion;

/** Products and businesses together: what can be suggested, and what matched. */
export type SuggestionSource = {
  products: ProductSuggestion[];
  businesses: BusinessSuggestion[];
};

// A product in the marketplace (4.15). Used by ProductCard.tsx,
// ProductGrid.tsx, lib/sample-marketplace.ts and the preview page.
export type MarketplaceProduct = {
  /** Unique, e.g. "amas-fashion-ankara-dress". Two shops can sell products
      with the same name, so the grid tells cards apart by this (PG5). */
  id: string;
  /** e.g. "Ankara Dress". */
  name: string;
  /** The shop selling it, e.g. "Ama's Fashion". */
  businessName?: string;
  /** Its category, one of the category pill names, e.g. "Fashion" (MA2). */
  category?: string;
  /** The shop's town, one of the location choices, e.g. "Accra" (MA2). */
  town?: string;
  /** Photo address. Leave out to show the "No photo" stand-in. */
  imageSrc?: string;
  /** The price now, in cedis. */
  price: number;
  /** The price before a discount, in cedis. */
  originalPrice?: number;
  /** How many are in stock. Leave out when the seller doesn't track stock. */
  stockCount?: number;
  /** The product's page. When given, its card opens it (PG5). */
  href?: string;
};

// Marketplace filters (4.18 to 4.23). Used by lib/marketplace-filters.ts, the
// filter components and the marketplace page.

/** A price range in cedis. A missing end means no limit on that side. */
export type PriceRange = {
  min?: number;
  max?: number;
};

/** Everything the filter sidebar and the mobile filter sheet can set. */
export type MarketplaceFilters = {
  price: PriceRange;
  /** Hide products whose stock count says out of stock. */
  hideOutOfStock: boolean;
  /** Business names to show. Empty means every business. */
  businesses: string[];
};

/** The sorting choices (4.21). "recommended" keeps the list's own order. */
export type ProductSort = "recommended" | "price-low-high" | "price-high-low";

// ── Main Marketplace Homepage Showcase Types ─────────────────

export type HomeCategoryId =
  | "All"
  | "Fashion"
  | "Beauty"
  | "Food & Drinks"
  | "Groceries"
  | "Electronics"
  | "Home & Living"
  | "Arts & Crafts";

export type HomeBusinessIconKind =
  | "monogram-a"
  | "bowl"
  | "monogram-k"
  | "weave"
  | "leaf"
  | "cocoa"
  | "beads"
  | "plantain";

export type HomeBusiness = {
  id: string;
  name: string;
  tagline: string;
  location: string;
  category: Exclude<HomeCategoryId, "All">;
  coverImage: string;
  avatarBg: string;
  avatarText: string;
  iconKind: HomeBusinessIconKind;
  overlayAvatar?: boolean;
};

export type HomeProduct = {
  id: string;
  name: string;
  vendorName: string;
  vendorSlug: string;
  price: string;
  numericPrice: number;
  location: string;
  category: Exclude<HomeCategoryId, "All">;
  imageSrc: string;
};

export type HomeInterest = {
  id: string;
  titleLine1: string;
  titleLine2: string;
  category: Exclude<HomeCategoryId, "All">;
  imageSrc: string;
};

// ── Phase 8: Product Management Types ────────────────────────

export type VendorProductStatus = "published" | "draft" | "archived";

export type VendorProductAvailability = "in_stock" | "out_of_stock";

export type ProductStatusFilterValue = "all" | VendorProductStatus;

export type ProductAvailabilityFilterValue = "all" | VendorProductAvailability;

export type VendorProductImage = {
  id: string;
  url: string;
  fileName?: string;
  isPrimary?: boolean;
};

export type VendorProductOptionGroup = {
  id: string;
  name: string;
  values: string[];
};

export type VendorProductVariant = {
  id: string;
  name: string;
  price: number;
  available: boolean;
};

export type VendorProduct = {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  price: number;
  discountPrice?: number;
  status: VendorProductStatus;
  availability: VendorProductAvailability;
  images: VendorProductImage[];
  optionGroups: VendorProductOptionGroup[];
  variants: VendorProductVariant[];
  updatedAt: string;
};

export type ProductFormValues = {
  name: string;
  slug: string;
  description: string;
  category: string;
  price: string;
  discountPrice: string;
  status: VendorProductStatus;
  availability: VendorProductAvailability;
  images: VendorProductImage[];
  optionGroups: VendorProductOptionGroup[];
  variants: VendorProductVariant[];
};

export type ProductFormErrors = {
  name?: string;
  slug?: string;
  description?: string;
  category?: string;
  price?: string;
  discountPrice?: string;
};

// ── Phase 9: Category Management Types ───────────────────────

export type VendorCategoryStatus = "active" | "inactive";

export type VendorCategory = {
  id: string;
  name: string;
  slug: string;
  description: string;
  status: VendorCategoryStatus;
  productCount: number;
  imageSrc?: string;
};

export type CategoryFormValues = {
  name: string;
  slug: string;
  description: string;
  status: VendorCategoryStatus;
};

export type CategoryFormErrors = {
  name?: string;
  slug?: string;
};

// ── Phase 10: Public storefront types ────────────────────────
// Used by lib/storefront.ts, components/storefront/ and the store pages.

/** One store's public page details (10.28). */
export type StorefrontStore = {
  /** The store's part of its address: /amasfashion. */
  slug: string;
  /** e.g. "Ama's Fashion". */
  name: string;
  /** Logo address. Leave out to show the store's initials (SF2). */
  logoSrc?: string;
  /** Wide cover photo address. Leave out for the plain green cover (SV3). */
  coverSrc?: string;
  /** e.g. "Fashion". Shown before the location. */
  category: string;
  /** e.g. "Accra, Ghana". */
  location: string;
  /** A few sentences about the store, shown under its name. */
  description: string;
  /** Shows the verified mark only when true (10.7). */
  verified: boolean;
  /** The number shoppers' WhatsApp orders go to, with its country code,
      e.g. "+233 24 123 4567". */
  whatsAppNumber: string;
  /** The store's own accounts. Only real accounts belong here (3.30). */
  socialLinks: SocialLink[];
};

// The cart (Phase 11, 11.1). One cart per business, never mixed (CA1).

/** One product and option in a shopper's cart (CT1). Two sizes of the same
    product are two items. */
export type CartItem = {
  /** The product and its chosen option together, e.g. "ankara-dress:M",
      so each size is its own item (cartItemId in lib/cart.ts). */
  id: string;
  /** The product's page address part, e.g. "ankara-dress". */
  productSlug: string;
  productName: string;
  /** The chosen option, e.g. "M" or "M / Red". Empty when the product has
      no options. */
  variantName: string;
  /** The price of one, in cedis, as it was when added (CT4). */
  unitPrice: number;
  /** A whole number from 1 to 10 (CT5). The cart's actions keep it there. */
  quantity: number;
  /** The product's main photo, if it has one. */
  imageSrc?: string;
};

/** One business's cart (CT2): the store it belongs to and its items, in
    the order they were first added. The store's name and WhatsApp number
    are not kept here: they are looked up from the store's data when shown
    or sent, so a saved cart never sends to an old number. */
export type BusinessCart = {
  /** The store's address name, e.g. "amasfashion". */
  storeSlug: string;
  items: CartItem[];
};

/** Every business's cart, found by the store's address name (CT3). A store
    with nothing in its cart has no entry at all. */
export type CartsByStore = Record<string, BusinessCart>;

/** What the shopper may add at checkout (11.14 to 11.16, CT6). Kept apart
    from the cart and never saved. Each is "" when left empty. */
export type CheckoutDetails = {
  customerName: string;
  deliveryArea: string;
  notes: string;
};
