import { expect, test } from "@playwright/test";
import { noCarts } from "@/lib/cart";
import { cartStorageKey, readSavedCarts, saveCarts } from "@/lib/cart-storage";
import { amasFashionWebsite, websiteFor } from "@/lib/store-website";
import { sampleStorefronts } from "@/lib/storefront";
import type { CartItem } from "@/lib/types";
import {
  noWebsites,
  readSavedWebsites,
  saveWebsites,
  websiteStorageKey,
} from "@/lib/website-storage";
import { fakeStorage } from "./fake-storage";

// What the browser saved is checked before it is used (lib/cart-storage.ts,
// lib/website-storage.ts), because broken saved data would break the page.

const item: CartItem = {
  id: "ankara-dress:M",
  productSlug: "ankara-dress",
  productName: "Ankara Dress",
  variantName: "M",
  unitPrice: 248,
  quantity: 2,
};

test("a saved cart is read back the same", () => {
  fakeStorage();
  const carts = { amasfashion: { storeSlug: "amasfashion", items: [item] } };
  saveCarts(carts);
  expect(readSavedCarts()).toEqual(carts);
});

test("a broken item is dropped and the good ones are kept", () => {
  const broken = { ...item, id: "broken", unitPrice: "free" };
  const tooMany = { ...item, id: "ankara-dress:L", quantity: 500 };
  fakeStorage({
    [cartStorageKey]: JSON.stringify({
      version: 1,
      carts: { amasfashion: { storeSlug: "amasfashion", items: [broken, item, tooMany] } },
    }),
  });
  expect(readSavedCarts().amasfashion?.items.map(({ id, quantity }) => [id, quantity])).toEqual([
    ["ankara-dress:M", 2],
    ["ankara-dress:L", 10],
  ]);
});

for (const text of ["{oops", "null", "[]", '{"version":99,"carts":{}}', '{"version":1}']) {
  test(`unusable saved text ${text} counts as nothing saved`, () => {
    fakeStorage({ [cartStorageKey]: text, [websiteStorageKey]: text });
    expect(readSavedCarts()).toEqual(noCarts);
    expect(readSavedWebsites()).toEqual(noWebsites);
  });
}

test("a saved website is read back the same", () => {
  fakeStorage();
  const websites = {
    amasfashion: { ...amasFashionWebsite, pictures: { logo: "data:image/jpeg;base64,AA" } },
  };
  expect(saveWebsites(websites)).toBe(true);
  expect(readSavedWebsites()).toEqual(JSON.parse(JSON.stringify(websites)));
});

test("every store's website can be saved and read back", () => {
  for (const store of sampleStorefronts) {
    fakeStorage();
    const websites = { [store.slug]: websiteFor(store) };
    saveWebsites(websites);
    expect(readSavedWebsites(), store.name).toEqual(JSON.parse(JSON.stringify(websites)));
  }
});

test("a website with a missing part or an outside picture is not used", () => {
  const outsidePicture = { src: "https://example.com/a.jpg", alt: "" };
  const { hero, ...withoutHero } = amasFashionWebsite;
  const unusable = [
    withoutHero,
    { ...amasFashionWebsite, hero: { ...hero, image: outsidePicture } },
    { ...amasFashionWebsite, pictures: { cover: outsidePicture.src } },
    { ...amasFashionWebsite, pictures: { logo: "//example.com/a.jpg" } },
  ];
  for (const website of unusable) {
    fakeStorage({
      [websiteStorageKey]: JSON.stringify({ version: 1, websites: { amasfashion: website } }),
    });
    expect(readSavedWebsites()).toEqual({});
  }
});

test("full storage is reported, not hidden", () => {
  fakeStorage({}, true);
  expect(saveWebsites({ amasfashion: amasFashionWebsite })).toBe(false);
  // A cart still works on the open page, so saving it must not stop anything.
  expect(() => saveCarts(noCarts)).not.toThrow();
});
