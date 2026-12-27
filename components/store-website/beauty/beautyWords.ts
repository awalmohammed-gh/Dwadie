import type { StoreWebsite } from "@/lib/types";

// Headings that name beauty only in a store that sells it (17.35): any store
// can choose the Beauty design, and a fashion store has no "beauty routine".

type BeautyWords = {
  offers: string;
  concerns: string;
  related: string;
};

const beautyStoreWords: BeautyWords = {
  offers: "Beauty deals",
  concerns: "Shop by concern",
  related: "Complete your beauty routine",
};

const otherStoreWords: BeautyWords = {
  offers: "On offer now",
  concerns: "Shop by collection",
  related: "You may also like",
};

export function beautyWords(businessType: StoreWebsite["businessType"]): BeautyWords {
  return businessType === "beauty" ? beautyStoreWords : otherStoreWords;
}
