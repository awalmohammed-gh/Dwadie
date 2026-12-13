import type { Business } from "@/lib/types";

// Business data for the landing page's featured businesses (BUT2).

/** Placeholder cover shared by every business until licensed photos are
    supplied (BU7). To use a real photo, change that business's `coverImageSrc`. */
export const businessCoverPlaceholder = "/placeholders/business-cover.svg";

/** SAMPLE DATA (BUT2): invented businesses, for previews only. Hood Hub comes
    from the wireframe. Placeholder addresses: these pages don't exist yet,
    so they show "page not found".
    No logos (`logoSrc`), so each avatar shows the business's initials. */
export const sampleBusinesses: Business[] = [
  {
    name: "Hood Hub",
    category: "Fashion & Clothing",
    location: "Accra, Ghana",
    href: "/businesses/hood-hub",
    coverImageSrc: businessCoverPlaceholder,
  },
  {
    name: "Ama's Kitchen",
    category: "Food & Drinks",
    location: "Kumasi, Ghana",
    href: "/businesses/amas-kitchen",
    coverImageSrc: businessCoverPlaceholder,
    verified: true,
  },
  {
    // A long name, to show it wrapping onto two lines.
    name: "Adjoa's Natural Hair & Beauty Studio",
    category: "Beauty",
    location: "Takoradi, Ghana",
    href: "/businesses/adjoas-natural-hair-beauty-studio",
    coverImageSrc: businessCoverPlaceholder,
  },
  {
    // Added in 3.17, so the featured grid has a full desktop row of four (FB3).
    name: "Kojo's Gadgets",
    category: "Electronics",
    location: "Tamale, Ghana",
    href: "/businesses/kojos-gadgets",
    coverImageSrc: businessCoverPlaceholder,
  },
];
