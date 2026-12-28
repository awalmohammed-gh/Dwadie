import type { Page } from "@playwright/test";
import { websiteFor } from "@/lib/store-website";
import { findStorefront } from "@/lib/storefront";
import { expect, test } from "./site-test";

// A Fresh store's homepage (17.61) and shop (17.62). Phones are in
// phone.test.ts.

const shop = "/kofissnacks/shop";

function products(page: Page) {
  return page.getByRole("list", { name: /products$/ }).getByRole("article");
}

function basketPanel(page: Page) {
  return page.getByRole("region", { name: "Your basket" });
}

/** Ama's Fashion as it looks after its vendor chooses the Fresh design. */
async function openFashionInFresh(page: Page, address: string) {
  const store = findStorefront("amasfashion");
  if (store === undefined) {
    throw new Error("Ama's Fashion is missing");
  }
  const websites = { [store.slug]: { ...websiteFor(store), templateId: "fresh" } };
  await page.addInitScript((saved) => {
    localStorage.setItem("dwadie-websites", saved);
  }, JSON.stringify({ version: 1, websites }));
  await page.goto(address);
}

test("the shelf label says what a price is per kilo, and the header the total", async ({
  page,
}) => {
  await page.goto("/kofissnacks");
  const picks = page.getByRole("region", { name: "Fresh Picks for Your Home" });
  await expect(picks.getByRole("article").filter({ hasText: "Gari" })).toContainText(
    "GH₵15.00 per kg",
  );
  // One kilo costs the price itself.
  await expect(picks.getByRole("article").filter({ hasText: "Tomatoes" })).not.toContainText(
    "per kg",
  );
  // Nothing is on offer, and the shop is too small for new arrivals.
  await expect(page.getByRole("region", { name: "On offer now" })).toHaveCount(0);
  await expect(page.getByRole("region", { name: "New arrivals" })).toHaveCount(0);

  await picks.getByRole("button", { name: "Add to Cart, Gari (5kg)" }).click();
  const header = page.getByRole("banner");
  await expect(header.getByRole("link", { name: "Cart, 1 item" })).toContainText("GH₵75.00");
});

test("the basket beside the products follows what is added and removed", async ({ page }) => {
  await page.goto(shop);
  const basket = basketPanel(page);
  await expect(basket).toContainText("Nothing in it yet.");

  await page.getByRole("button", { name: "Add to Cart, Gari (5kg)" }).click();
  await page.getByRole("button", { name: "Add to Cart, Plantain Chips (250g)" }).click();
  await expect(basket).toContainText("2 items");
  await expect(basket).toContainText("GH₵110.00");

  // The product's buttons and the basket's change the same quantity.
  await page.getByRole("button", { name: "Increase quantity of Gari (5kg)" }).click();
  await expect(basket).toContainText("GH₵185.00");
  await basket
    .getByRole("group", { name: "Quantity of Gari (5kg)" })
    .getByRole("button", { name: "Decrease quantity" })
    .click();
  await expect(page.getByRole("group", { name: "Quantity for Gari (5kg)" })).toContainText("1");
  await expect(basket).toContainText("GH₵110.00");

  await basket.getByRole("button", { name: "Remove Gari (5kg) from your basket" }).click();
  await expect(basket).toContainText("1 item");
  await expect(page.getByRole("button", { name: "Add to Cart, Gari (5kg)" })).toBeVisible();

  await basket.getByRole("link", { name: "Checkout" }).click();
  await expect(page).toHaveURL("/kofissnacks/checkout");
});

test("the price and the order stay after a refresh", async ({ page }) => {
  await page.goto(shop);
  await expect(products(page)).toHaveCount(6);
  // Everything is in stock and nothing is on sale, so neither is offered.
  await expect(page.getByRole("checkbox")).toHaveCount(0);

  const price = page.getByRole("region", { name: "Price" });
  await price.getByRole("textbox").last().fill("40");
  await page.keyboard.press("Enter");
  await expect(products(page)).toHaveCount(3);
  await page.getByRole("combobox", { name: /Sort by/ }).selectOption("Lowest price");
  await expect(products(page).first()).toContainText("Tomatoes");

  await page.reload();
  await expect(products(page)).toHaveCount(3);
  await expect(products(page).first()).toContainText("Tomatoes");

  await page.getByRole("button", { name: "Clear all" }).click();
  await expect(products(page)).toHaveCount(6);
});

test("a category is a page of the same shop", async ({ page }) => {
  await page.goto(shop);
  await page
    .getByRole("complementary", { name: "Filters" })
    .getByRole("link", { name: /^Drinks/ })
    .click();
  await expect(page).toHaveURL("/kofissnacks/collections/drinks");
  await expect(page.getByRole("heading", { level: 1, name: "Drinks" })).toBeVisible();
  await expect(basketPanel(page).filter({ visible: true })).toBeVisible();
});

test("a fashion shop in this design shows its offers, its sizes and a second page", async ({
  page,
}) => {
  await openFashionInFresh(page, "/amasfashion");
  const offers = page.getByRole("region", { name: "On offer now" });
  await expect(offers.getByRole("article").first()).toBeVisible();
  await expect(page.getByRole("region", { name: "New arrivals" })).toBeVisible();

  await page.goto("/amasfashion/shop");
  await expect(products(page)).toHaveCount(12);
  await expect(page.getByRole("region", { name: "Size" })).toBeVisible();
  await page
    .getByRole("navigation", { name: "Product pages" })
    .getByRole("link", { name: "Page 2" })
    .click();
  await expect(page).toHaveURL("/amasfashion/shop?page=2");
  await expect(products(page)).toHaveCount(5);
});
