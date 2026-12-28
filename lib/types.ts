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

/** Dwadie's plans (17.17). Their details are in lib/pricing.ts. */
export type PlanId = "starter" | "growth" | "business";

/** The features a plan can switch on. Their words are in lib/pricing.ts. */
export type PlanFeatureKey =
  | "featuredListing"
  | "visitInsights"
  | "verifiedBadge"
  | "prioritySupport";

// Pricing plan (3.22). Used by lib/pricing.ts, PricingCard.tsx and PricingGrid.tsx.
export type PricingPlan = {
  /** e.g. "Growth". */
  name: string;
  /** One short sentence under the name. */
  description: string;
  /** Shown large, e.g. "GH₵49.00". */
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
  /** What the add to cart button puts in the cart. Left out when the
      shopper must first open the product's page, e.g. to choose a size. */
  quickAdd?: QuickAdd;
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
export type ProductSort = "recommended" | "price-low-high" | "price-high-low" | "highest-discount";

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

export type HomeBusiness = {
  id: string;
  /** The store website this card opens, by its slug, e.g. "amasfashion"
      (Phase 16, 16.38). */
  storeSlug: string;
  name: string;
  tagline: string;
  location: string;
  category: Exclude<HomeCategoryId, "All">;
  coverImage: string;
};

/** A business card on the marketplace homepage, with the address of its
    store website (16.38). Built by lib/marketplace-listings.ts. */
export type HomeBusinessCard = HomeBusiness & {
  storeHref: string;
  verified: boolean;
};

/** A product card on the marketplace homepage. Built from the store's own
    product by lib/marketplace-listings.ts (16.37), so the price, photo and
    name are the ones the vendor manages. */
export type HomeProduct = {
  /** Unique across stores, e.g. "amasfashion-ankara-dress". */
  id: string;
  name: string;
  vendorName: string;
  /** The store's slug, e.g. "amasfashion". */
  vendorSlug: string;
  productSlug: string;
  /** The product's marketplace page, e.g.
      "/marketplace/amasfashion/ankara-dress" (16.39, 16.40). */
  productHref: string;
  /** The store's website, e.g. "/amasfashion" (16.40). */
  vendorHref: string;
  price: string;
  originalPrice?: string;
  discountPercent?: number;
  inStock: boolean;
  location: string;
  category: Exclude<HomeCategoryId, "All">;
  imageSrc: string;
  /** What the bag button puts in the cart. Left out when the product is out
      of stock, or when the shopper must first open its page, e.g. to choose
      a size. */
  quickAdd?: QuickAdd;
  /** Opens WhatsApp with a message to the store about this product. Left
      out when it is out of stock or the store has no usable number. */
  whatsAppHref?: string;
};

/** A category card under "Today's Deals" on the homepage (17.42). */
export type HomeCategoryBox = {
  category: Exclude<HomeCategoryId, "All">;
  /** The card's own name for it, e.g. "Beauty & Wellness". */
  title: string;
  description: string;
  /** The biggest discount in the category, in percent. Left out when nothing
      in it is reduced. */
  biggestDiscount?: number;
  /** In fours: the card shows four, and the next four the day after. */
  products: HomeProduct[];
};

export type MarketplaceCardProduct = Omit<HomeProduct, "category" | "location" | "imageSrc"> & {
  imageSrc?: string;
  /** The store's town, after its name. */
  town?: string;
  /** The words of the badge on the photo, when there is no discount to show. */
  highlight?: "Best seller" | "New";
};

export type MarketplaceListing = MarketplaceProduct & Pick<HomeProduct, "vendorSlug" | "productSlug" | "vendorHref"> & {
  businessName: string;
  href: string;
  /** In the homepage's "Best Sellers" or "New Arrivals". */
  isBestSeller?: boolean;
  isNewArrival?: boolean;
};

/** How /marketplace shows its products (17.44). */
export type CatalogLayout = "small" | "large" | "list";

/** The banner at the top of /marketplace (17.44). */
export type FeaturedCollection = {
  title: string;
  description: string;
  /** The featured product's own price, e.g. "GH₵185.00". */
  price: string;
  /** The page with more of the same, on the store's website. */
  href: string;
  /** Two square photos: the featured product, and one more from the store. */
  photos: [string, string];
};

// ── Phase 8: Product Management Types ────────────────────────

export type VendorProductStatus = "published" | "draft" | "archived";

export type VendorProductAvailability = "in_stock" | "out_of_stock";

/** How much is left: "low" is only a few (lowStockLimit in lib/product-stock.ts). */
export type ProductStockLevel = "in" | "low" | "out";

/** Where shoppers can find a published product (18.1). A product is added
    once, however many places it is sold in. */
export type ProductPlace = "everywhere" | "shop" | "marketplace";

/** What can be done with one product in the dashboard's list (18.1). */
export type ProductListActions = {
  onSelect: (product: VendorProduct, selected: boolean) => void;
  onTogglePublish: (product: VendorProduct) => void;
  onCopy: (product: VendorProduct) => void;
  onDelete: (product: VendorProduct) => void;
};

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
  /** How many are left. Left out when the vendor doesn't count them. */
  stock?: number;
};

/** One fact about a product, e.g. "Material" and "100% cotton" (18.2). */
export type ProductDetail = { name: string; value: string };

export type VendorProduct = {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  /** The kind of product (lib/product-kinds.ts) and its type, e.g. "Fashion"
      and "Dresses". Left out for sample products that don't say. */
  kind?: string;
  type?: string;
  details?: ProductDetail[];
  /** The vendor's own product code. */
  sku?: string;
  price: number;
  discountPrice?: number;
  status: VendorProductStatus;
  availability: VendorProductAvailability;
  /** How many are left, for a product without options (18.1). With options,
      each one has its own. Left out when the vendor doesn't count them. */
  stock?: number;
  soldIn: ProductPlace;
  images: VendorProductImage[];
  optionGroups: VendorProductOptionGroup[];
  variants: VendorProductVariant[];
  /** The date and time of the last change, e.g. "2026-12-24T09:30:00Z". */
  updatedAt: string;
};

/** One option in the product form. Prices and counts are kept as typed. */
export type ProductFormOption = {
  id: string;
  name: string;
  /** Empty: the same price as the product. */
  price: string;
  available: boolean;
  stock: string;
};

export type ProductFormValues = {
  name: string;
  slug: string;
  description: string;
  category: string;
  kind: string;
  /** Empty when the vendor didn't choose one. */
  type: string;
  details: ProductDetail[];
  price: string;
  discountPrice: string;
  status: VendorProductStatus;
  /** Used while the vendor doesn't count stock. */
  availability: VendorProductAvailability;
  countsStock: boolean;
  stock: string;
  sku: string;
  soldIn: ProductPlace;
  images: VendorProductImage[];
  optionGroups: VendorProductOptionGroup[];
  variants: ProductFormOption[];
};

export type ProductFormOptionErrors = { price?: string; stock?: string };

/** What is wrong with the product form, by the name of the value. */
export type ProductFormErrors = {
  name?: string;
  slug?: string;
  /** A web address that is free, when the typed one is taken. */
  freeSlug?: string;
  category?: string;
  price?: string;
  discountPrice?: string;
  stock?: string;
  sku?: string;
  /** By the option group's id. */
  optionGroups?: Record<string, string>;
  /** By the option's id. */
  variants?: Record<string, ProductFormOptionErrors>;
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
  /** The marketplace category this category's products are listed under,
      e.g. "Home & Living" (Phase 16, 16.37). Leave out to use the store's
      own category. */
  marketplaceCategory?: string;
};

/** A shop in the dashboard's shop menu (18.5). */
export type SampleShop = Pick<StorefrontStore, "slug" | "name" | "category" | "logoSrc">;

export type CategoryFormValues = {
  name: string;
  slug: string;
  description: string;
  status: VendorCategoryStatus;
  /** Where its products are listed on the marketplace. "" for the store's
      own category. */
  marketplaceCategory: string;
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

// ── Phase 16 & Multi-Template Store Websites ─────────────────
// The content and template settings of a vendor's own website.
// The store's name, logo, location and products still come from
// StorefrontStore and the dashboard data: these types hold only what a
// website adds on top.

/** The five reusable e-commerce website templates Dwadie offers.
    "artisan" preserves the existing craft design alongside the four new
    category-matched templates. */
export type StoreTemplateId =
  | "tech"
  | "boutique"
  | "fresh"
  | "beauty"
  | "fragrance"
  | "artisan";

/** Controls which optional sections appear on a vendor's homepage. Any
    flag left undefined defaults to true (visible when it has content). */
export type StoreSectionVisibility = {
  announcement?: boolean;
  highlights?: boolean;
  categories?: boolean;
  /** The discounted products (18.9). */
  deals?: boolean;
  newArrivals?: boolean;
  featuredProducts?: boolean;
  promotionalCollections?: boolean;
  /** A section for each kind of product sold (17.38). */
  kinds?: boolean;
  /** One featured product shown large (Artisan, 17.59). */
  closeUp?: boolean;
  /** Links to the products by what they are made of (Artisan, 17.59). */
  materials?: boolean;
  promotion?: boolean;
  secondPromotion?: boolean;
  story?: boolean;
  whatsappHelp?: boolean;
};

/** The vendor's own headings for homepage sections (18.9). One left out is the
    template's own (sectionHeadings). */
export type StoreSectionHeadings = {
  categories?: string;
  deals?: string;
  newArrivals?: string;
  featuredProducts?: string;
  closeUp?: string;
  materials?: string;
  /** Above the product groups in Beauty. Elsewhere each group's own name is
      its heading. */
  groups?: string;
};

/** An optional named product row on the homepage (for example "Fresh
    arrivals" or "Pantry essentials" in the Fresh template). Rows with no
    published matching products are hidden automatically. */
export type StorePromotionalCollection = {
  id: string;
  title: string;
  productSlugs: string[];
};

/** A store's logo and cover, as picture addresses (17.18). Either is left
    out when the store has none. */
export type StorePictures = {
  logo?: string;
  cover?: string;
};

/** A photo and the words a screen reader says for it. */
export type StoreWebsiteImage = {
  /** Photo address, e.g. "/images/marketplace/biz-amas-fashion.jpg". */
  src: string;
  /** What the photo shows, for people who cannot see it. */
  alt: string;
};

/** A page of the store's website a button can lead to. Kept as a page
    name, not an address, so the address rules live in one place (16.2)
    and the content never holds a link that could go stale. */
export type StoreWebsiteDestination =
  /** With `scent`, the shop opens on one scent family (lib/fragrance.ts). */
  | { page: "shop"; scent?: string }
  | { page: "about" | "contact" | "faq" }
  | { page: "collection"; categorySlug: string }
  | { page: "product"; productSlug: string };

/** A link in a store website's menu (16.8, 16.10): its words and address. */
export type StoreMenuLink = {
  label: string;
  href: string;
};

/** A button: its words and the page it opens. */
export type StoreWebsiteAction = {
  label: string;
  to: StoreWebsiteDestination;
};

/** The large opening section of the homepage (16.14). */
export type StoreHeroContent = {
  /** A short line above the heading, e.g. "New season". Optional. */
  eyebrow?: string;
  heading: string;
  text: string;
  /** Leave out when the store has no photo: the hero then shows its words
      alone on the page (16.36, 16.46). */
  image?: StoreWebsiteImage;
  /** Optional directional overlay strength from 0.4 to 0.95 so vendors
      can tune contrast over brighter or darker banner photographs. */
  overlayOpacity?: number;
  action: StoreWebsiteAction;
  /** A second, quieter button, e.g. "Our story" (16.46). Optional. */
  secondaryAction?: StoreWebsiteAction;
};

/** One promotion on the homepage (16.15), e.g. a new collection. */
export type StorePromotion = {
  /** A few words above the heading, e.g. "Casual edit" (shown by Boutique). */
  eyebrow?: string;
  heading: string;
  /** A sentence under the heading. Optional: a short promotion may be
      only a heading and a button (16.50). */
  text?: string;
  action: StoreWebsiteAction;
  /** Optional: without a photo the banner shows colour only. */
  image?: StoreWebsiteImage;
};

/** The icons a highlight or shopping benefit can use (16.16). Each name is
    matched to an icon in one place in the component, so content never
    names an icon library. */
export type StoreHighlightIcon =
  | "delivery"
  | "pickup"
  | "handmade"
  | "whatsapp"
  | "quality"
  | "selection"
  | "support"
  | "sizing";

/** One short reason to buy or service offered, e.g. "Delivery across Accra".
    Only services actually configured by the business should be listed. */
export type StoreHighlight = {
  icon: StoreHighlightIcon;
  title: string;
  /** Optional second line shown by templates with two-line benefit strips
      (Tech, Fresh and Beauty). */
  description?: string;
};

/** One thing the store stands for, on the About page (16.30). */
export type StoreValue = {
  title: string;
  text: string;
};

/** The store's story: a short preview on the homepage (16.19) and the
    full About page (16.30). */
export type StoreStory = {
  heading: string;
  /** The homepage shows only the first paragraph. */
  paragraphs: string[];
  /** Leave out when the store has no photo. */
  image?: StoreWebsiteImage;
  /** The year the store started. Optional. */
  foundedYear?: number;
  values: StoreValue[];
};

/** One line of opening hours, e.g. "Monday to Friday", "9am to 6pm". */
export type StoreOpeningHours = {
  days: string;
  hours: string;
};

/** How to reach the store (16.31). The WhatsApp number is not here: it
    stays in StorefrontStore and is only ever used inside a WhatsApp link,
    never printed on a page. */
export type StoreContactDetails = {
  /** Leave out when the store has no email: the page then offers only
      WhatsApp (16.36). */
  email?: string;
  /** A general area, not a full street address, e.g. "Osu, Accra". */
  address: string;
  /** Where the store delivers, e.g. "All of Greater Accra". */
  areaServed: string;
  openingHours: StoreOpeningHours[];
  /** e.g. "We usually reply on WhatsApp within an hour". */
  responseTime: string;
};

/** The four policy pages every store website has (16.33). */
export type StorePolicyKey = "delivery" | "returns" | "payment" | "privacy";

/** One titled part of a policy. */
export type StorePolicySection = {
  heading: string;
  paragraphs: string[];
};

/** One policy page, e.g. the returns policy. */
export type StorePolicy = {
  key: StorePolicyKey;
  /** e.g. "Returns and exchanges". */
  title: string;
  /** One sentence shown under the title and in the footer's list. */
  summary: string;
  sections: StorePolicySection[];
  /** When the policy last changed, as "YYYY-MM-DD". */
  updatedOn: string;
};

/** The nine kinds of business a website can be styled for (16.3, VS19).
    Used by lib/store-business-types.ts. */
export type StoreBusinessType =
  | "fashion"
  | "food"
  | "electronics"
  | "beauty"
  | "groceries"
  | "furniture"
  | "appliances"
  | "arts-crafts"
  | "general";

/** How a store's homepage opens (17.36). See lib/store-heroes.ts. */
export type StoreHeroStyle = "photo" | "split" | "banners" | "products";

/** A store category chosen in store setup (17.36). */
export type StoreCategoryChoice = {
  name: string;
  /** The kind of product it holds (lib/product-kinds.ts). Its products are
      listed under that kind on the marketplace. */
  kind: string;
};

/** The few layout choices that make websites of different kinds of
    business look different (16.3, VS19). Plain words only: the components
    that draw the hero and the product photos turn them into classes. */
export type StoreLayoutStyle = {
  /** "beside": the hero photo sits beside the text. "full-width": the
      photo spans the page with the text over it. */
  heroLayout: "beside" | "full-width";
  /** Product photo frames: "tall" is 4 to 5, "square" is 1 to 1, "wide"
      is 4 to 3. */
  productPhotoShape: "tall" | "square" | "wide";
  /** "fill": the photo fills its frame and may be trimmed at the edges.
      "whole-item": the whole item shows on white, nothing trimmed. */
  productPhotoFit: "fill" | "whole-item";
  // Product grid columns are the same for every store (16.56): see
  // StoreProductGrid.
};

/** The colours a vendor chose for its website (16.4, VS8). Either may be
    left out, and one that is not readable is not used (VS15): Dwadie's
    colour shows instead. HEX colours, e.g. "#9F1239". */
export type StoreBrandColours = {
  /** Buttons, links, active navigation and selected options. White text
      sits on it. */
  primary?: string;
  /** Small highlights and the announcement bar. Dark text sits on it. */
  accent?: string;
};

/** One product as a store website's product card shows it (16.18).
    Built by toStoreProductCard in lib/store-catalog.ts from the vendor's
    real dashboard product data. */
export type StoreProductCard = {
  /** The product's address part, e.g. "ankara-dress". */
  slug: string;
  name: string;
  /** The name of its category, e.g. "Audio". */
  category: string;
  /** The product's page on the store's website. */
  href: string;
  /** The main photo. Leave out to show the "No photo" stand-in. */
  imageSrc?: string;
  /** The price now, in cedis. */
  price: number;
  /** The price before a discount, in cedis, shown crossed out. */
  originalPrice?: number;
  outOfStock: boolean;
  /** Sizes or colours to choose first: the card then opens the product's
      page instead of adding to the cart. */
  hasOptions: boolean;
  /** What the card's add to cart button adds when there are no options. */
  cartItem: CartItem;
  /** Short specification lines extracted from the product's real
      description when available (used by the Tech template). */
  specs?: string[];
  /** Package weight, volume or unit when stated on the product, e.g.
      "5kg" or "250ml" (used by the Fresh and Beauty templates). */
  unitLabel?: string;
  /** What that works out to, e.g. "GH₵15.00 per kg", when the size is clear
      (used by Fresh, lib/unit-price.ts). */
  unitPrice?: string;
  /** What the vendor answered in the product form, e.g. "Scent notes"
      (used by Fragrance). */
  details?: ProductDetail[];
  /** Available colour option names when the vendor configured a Colour
      option group on the product (used by Boutique and Beauty). */
  colourOptions?: string[];
  /** The colours it comes in, each on its own, to filter by (used by
      Boutique). */
  colours?: string[];
  /** The sizes that can be bought, when the product has sizes (used by
      Boutique). */
  sizeOptions?: string[];
  /** What a shopper chooses on the product's page, e.g. "Storage", with the
      values that can be bought (used by Tech). */
  options?: { name: string; values: string[] }[];
};

/** A product card with the words the store's search looks in (16.24). */
export type SearchableStoreProduct = {
  card: StoreProductCard;
  /** Name, category and description in small letters. */
  searchText: string;
};

/** A store category as the website lists it (16.17, 16.23). */
export type StoreCategoryLink = {
  name: string;
  slug: string;
  /** The kind of product it holds, e.g. "Electronics" (17.38): the marketplace
      category it is listed under, or else the store's own. */
  kind: string;
  /** The category's page, e.g. "/amasfashion/collections/dresses". */
  href: string;
  /** Short category description written by the vendor in the dashboard. */
  description?: string;
  /** How many of the store's visible products are in it. */
  productCount: number;
  /** The category's photo, or its first product's photo. */
  imageSrc?: string;
};

/** A kind of product a store sells, with its categories (17.38,
    lib/store-kinds.ts). */
export type StoreKind = {
  /** e.g. "Home & Living". */
  name: string;
  /** e.g. "home-living". */
  slug: string;
  /** Its page, e.g. "/bolgaweavers/shop/home-living". */
  href: string;
  categories: StoreCategoryLink[];
  productCount: number;
};

/** Every product a shopper saved on each store's website, by the store's
    address name (16.26). Kept in the browser, like the cart (VS6). */
export type WishlistsByStore = Record<string, string[]>;

/** Everything a store's website shows that its store page did not (16.1). */
export type StoreWebsite = {
  /** The store it belongs to, e.g. "amasfashion". */
  storeSlug: string;
  /** Which of the five website templates renders this store. Automatically
      recommended from the store's category unless overridden. */
  templateId: StoreTemplateId;
  /** The kind of business, which picks photo framing defaults (16.3). */
  businessType: StoreBusinessType;
  /** How the homepage opens (17.36). Leave out for the template's own. */
  heroStyle?: StoreHeroStyle;
  /** The logo and cover as saved in the Branding tab (17.18). Left out until
      the vendor changes one: the store's own logoSrc and coverSrc are used. */
  pictures?: StorePictures;
  /** A few words under the store's name, e.g. "African prints, made in Accra". */
  tagline: string;
  /** The vendor's custom colours (16.4). Leave out to use the selected
      template's recommended default palette. */
  brandColours?: StoreBrandColours;
  /** Optional toggles to show or hide homepage sections. */
  sectionVisibility?: StoreSectionVisibility;
  sectionHeadings?: StoreSectionHeadings;
  /** The thin bar above the header (16.7). Leave out to hide the bar. */
  announcement?: string;
  hero: StoreHeroContent;
  /** Up to two smaller banners beside the main one (17.34), shown when the
      homepage opens with banners. The store's first categories fill the
      places left. */
  heroTiles?: StorePromotion[];
  /** Read it through shownPromotion: one that is switched off stays here. */
  promotion?: StorePromotion;
  /** A second banner beside the promotion (used by Tech, Boutique and
      Fragrance). It shows only with the first (shownSecondPromotion). */
  secondPromotion?: StorePromotion;
  highlights: StoreHighlight[];
  /** Categories shown on the homepage, by slug, in this order. Each must be
      one of the store's active categories with products. */
  featuredCategorySlugs: string[];
  /** Products shown on the homepage, by slug, in this order. Each must be
      one of the store's published products. */
  featuredProductSlugs: string[];
  /** The newest products, by slug, newest first (used by every design but
      Fresh). The sample products have no dates, so they are listed by hand; the
      backend can work them out. Leave out for no "New arrivals". */
  newArrivalSlugs?: string[];
  /** Optional named product shelves (used by Fresh, Beauty and Fragrance;
      hidden when empty). */
  promotionalCollections?: StorePromotionalCollection[];
  story: StoreStory;
  contact: StoreContactDetails;
  faqs: FaqEntry[];
  /** One of each policy key, in the order the footer lists them. */
  policies: StorePolicy[];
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

/** One tap adding from the marketplace: the item, and the store whose cart
    it goes in. */
export type QuickAdd = {
  storeSlug: string;
  item: CartItem;
};

/** What the marketplace needs to know about a store to show its cart and
    send its order: a small part of StorefrontStore, so the browser doesn't
    load every store's data. */
export type CartShop = {
  slug: string;
  name: string;
  logoSrc?: string;
  /** The store's website, e.g. "/amasfashion". */
  href: string;
  /** The town, for collecting an order. */
  location: string;
  whatsAppNumber: string;
};

/** One store's part of what the shopper is buying. */
export type ShopOrder = {
  shop: CartShop;
  items: CartItem[];
};

/** One item in the marketplace's cart, with the store it comes from. */
export type CartLine = {
  shop: CartShop;
  item: CartItem;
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

// ── Dwadie's information pages ───────────────────────────────

/** One titled part of an information page. */
export type SitePageSection = {
  heading: string;
  paragraphs: string[];
  /** Where to go next, if anywhere. */
  link?: FooterLink;
};

/** An information page, e.g. "About Dwadie" (lib/site-pages.ts). */
export type SitePage = {
  title: string;
  /** One or two sentences under the title, also given to search engines. */
  summary: string;
  sections: SitePageSection[];
  /** True while the real text is still being written. Search engines are
      then asked not to list the page. */
  isDraft?: boolean;
};
