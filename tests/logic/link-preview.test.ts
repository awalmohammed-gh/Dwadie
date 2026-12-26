import { expect, test } from "@playwright/test";
import { productPreviewText, shortText } from "@/lib/link-preview";
import { siteAddress } from "@/lib/site-address";
import { amasFashion, findStorefrontProduct } from "@/lib/storefront";

// What a shared link shows (lib/link-preview.ts) and the site's own address
// (lib/site-address.ts).

test("the chosen address is used first", () => {
  expect(siteAddress({ SITE_ADDRESS: "https://shop.example/", VERCEL_URL: "a.example" })).toBe(
    "https://shop.example",
  );
  expect(siteAddress({ SITE_ADDRESS: "shop.example" })).toBe("https://shop.example");
  expect(() => siteAddress({ SITE_ADDRESS: "https://" })).toThrow();
});

test("without one, a copy on Vercel uses Vercel's address", () => {
  const vercel = {
    VERCEL_PROJECT_PRODUCTION_URL: "live.example",
    VERCEL_BRANCH_URL: "branch.example",
  };
  expect(siteAddress({ ...vercel, VERCEL_ENV: "production" })).toBe("https://live.example");
  expect(siteAddress({ ...vercel, VERCEL_ENV: "preview" })).toBe("https://branch.example");
  expect(siteAddress({})).toBe("http://localhost:3000");
});

test("a product's words start with the price shoppers pay", () => {
  const earrings = findStorefrontProduct(amasFashion, "adinkra-earrings");
  if (earrings === undefined) {
    throw new Error("Ama's Fashion has no adinkra-earrings");
  }
  // The discount price, not the full one.
  expect(productPreviewText(earrings)).toBe(`GH₵140.00. ${earrings.description}`);
});

test("long text is cut after a whole word", () => {
  expect(shortText("Short.")).toBe("Short.");
  expect(shortText("Dresses, tops and beads", 12)).toBe("Dresses…");
});
