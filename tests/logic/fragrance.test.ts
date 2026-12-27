import { expect, test } from "@playwright/test";
import type { CheckoutValues } from "@/lib/checkout";
import { emptyCheckout } from "@/lib/checkout";
import { bottleLine, fragranceWords, notesLine, scentFamilies } from "@/lib/fragrance";
import {
  keepOrderRequest,
  orderReferenceFor,
  readOrderRequest,
} from "@/lib/order-request-store";
import { storeProductCards } from "@/lib/store-catalog";
import { cartShop, findStorefront } from "@/lib/storefront";
import type { ShopOrder, StorefrontStore, StoreProductCard } from "@/lib/types";

// The Fragrance design (lib/fragrance.ts) and the order its checkout sends
// (lib/order-request-store.ts).

function sampleStore(slug: string): StorefrontStore {
  const store = findStorefront(slug);
  if (store === undefined) {
    throw new Error(`No sample store ${slug}`);
  }
  return store;
}

function sampleCard(storeSlug: string, productSlug: string): StoreProductCard {
  const card = storeProductCards(sampleStore(storeSlug)).find(({ slug }) => slug === productSlug);
  if (card === undefined) {
    throw new Error(`No sample product ${productSlug}`);
  }
  return card;
}

test("a perfume's card says its strength, its size and its first notes", () => {
  const perfume = sampleCard("scentatelier", "rose-elixir");
  expect(bottleLine(perfume)).toBe("EDP · 50 ml");
  expect(notesLine(perfume)).toBe("Pink pepper · Rose");

  // Every size it comes in.
  expect(bottleLine(sampleCard("scentatelier", "bloom-atelier"))).toBe("EDP · 30 ml, 50 ml");
});

test("a product that isn't perfume has no perfume lines", () => {
  const dress = sampleCard("amasfashion", "ankara-dress");
  expect(bottleLine(dress)).not.toContain("EDP");
  expect(notesLine(dress)).toBe("");
});

test("scent families come from the products, the biggest first", () => {
  const families = scentFamilies(storeProductCards(sampleStore("scentatelier")));
  const counts = families.map(({ productCount }) => productCount);
  expect(families[0]?.name).toBe("Woody");
  expect(counts).toEqual(counts.toSorted((a, b) => b - a));
  expect(scentFamilies(storeProductCards(sampleStore("amasfashion")))).toEqual([]);
});

test("the design only speaks of fragrances in a store that sells them", () => {
  expect(fragranceWords(sampleStore("scentatelier")).all).toBe("All fragrances");
  const words = Object.values(fragranceWords(sampleStore("amasfashion"))).join(" ");
  expect(words).not.toMatch(/fragrance|scent|perfume/i);
});

test("sending the same order again keeps its reference", () => {
  const orders: ShopOrder[] = [{ shop: cartShop(sampleStore("scentatelier")), items: [] }];
  const customer: CheckoutValues = { ...emptyCheckout, fullName: "Kwame Mensah" };

  const reference = orderReferenceFor(orders, customer);
  expect(reference).toMatch(/^DW-[2-9A-HJ-NP-Z]{6}$/);
  keepOrderRequest({
    reference,
    writtenAt: "2026-12-27T12:00:00Z",
    orders,
    productOptions: {},
    customer,
    isFromBag: true,
  });
  expect(readOrderRequest()?.reference).toBe(reference);

  expect(orderReferenceFor(orders, { ...customer })).toBe(reference);
  expect(orderReferenceFor(orders, { ...customer, notes: "A gift" })).not.toBe(reference);
});
