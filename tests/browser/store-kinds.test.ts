import type { Page } from "@playwright/test";
import { websiteFor } from "@/lib/store-website";
import { findStorefront } from "@/lib/storefront";
import type { StoreTemplateId } from "@/lib/types";
import { expect, test } from "./site-test";

// A store that sells several kinds of products (17.38). Bolga Weavers sells
// crafts, homeware and fashion.

const kinds = ["Arts & Crafts", "Home & Living", "Fashion"];
const templates: StoreTemplateId[] = [
  "tech",
  "boutique",
  "fresh",
  "beauty",
  "artisan",
  "fragrance",
];

/** Opens Bolga Weavers as if its vendor had chosen another design. */
async function openInDesign(page: Page, templateId: StoreTemplateId, address = "/bolgaweavers") {
  const store = findStorefront("bolgaweavers");
  if (store === undefined) {
    throw new Error("Bolga Weavers is missing");
  }
  const saved = { version: 1, websites: { [store.slug]: { ...websiteFor(store), templateId } } };
  await page.addInitScript(
    (websites) => localStorage.setItem("dwadie-websites", websites),
    JSON.stringify(saved),
  );
  await page.goto(address);
}

for (const templateId of templates) {
  test(`the ${templateId} homepage has a section for each kind`, async ({ page }) => {
    await openInDesign(page, templateId);
    for (const kind of kinds) {
      const section = page.getByRole("region", { name: kind, exact: true });
      await expect(section.getByRole("link", { name: `Shop all ${kind}` })).toBeVisible();
      expect(await section.getByRole("button", { name: /Add/ }).count()).toBeGreaterThan(1);
    }
    // The shop sells no groceries and no beauty.
    await expect(page.getByText(/grocer|beauty/i)).toHaveCount(0);
  });
}

test("a kind's page shows only its products, and leads to its categories", async ({ page }) => {
  await page.goto("/bolgaweavers");
  await page
    .getByRole("region", { name: "Home & Living" })
    .getByRole("link", { name: "Shop all Home & Living" })
    .click();
  await expect(page).toHaveURL("/bolgaweavers/shop/home-living");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Home & Living");
  const main = page.getByRole("main");
  await expect(main.getByRole("link", { name: "Woven Stool" })).toBeVisible();
  // Next.js keeps the homepage in the document, hidden, so only what shows counts.
  await expect(main.getByRole("link", { name: "Woven Fan" })).toHaveCount(0);

  const filters = page.getByRole("navigation", { name: "Categories" });
  await filters.getByRole("link", { name: "Home Goods" }).click();
  await expect(page).toHaveURL("/bolgaweavers/collections/home-goods");
  await filters.getByRole("link", { name: "Fashion" }).click();
  await expect(page).toHaveURL("/bolgaweavers/shop/fashion");
});

test("a Beauty shop filters inside one kind", async ({ page }) => {
  await openInDesign(page, "beauty", "/bolgaweavers/shop/home-living");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Home & Living");

  // The shop's own design shows first, then the saved one replaces it. Only
  // Beauty has its filters in a column, so once it shows, its sorting is there.
  await expect(page.getByRole("complementary", { name: "Filters" })).toBeVisible();
  const count = page.getByRole("status").filter({ hasText: "4 products" });
  await expect(count).toBeVisible();
  await page.getByRole("combobox", { name: /sort/i }).selectOption("price-low-high");
  await expect(page).toHaveURL(/\/shop\/home-living\?sort=/);
  await expect(count).toBeVisible();
});

test("the all categories page groups them by kind", async ({ page }) => {
  await page.goto("/bolgaweavers");
  await page.getByRole("contentinfo").getByRole("link", { name: "All categories" }).click();
  await expect(page).toHaveURL("/bolgaweavers/collections");
  for (const kind of kinds) {
    await expect(page.getByRole("heading", { name: kind })).toBeVisible();
  }
  await page.getByRole("list", { name: "Fashion" }).getByRole("link", { name: /Bags & Cloth/ }).click();
  await expect(page).toHaveURL("/bolgaweavers/collections/bags-cloth");
});

test("the menu groups the categories by kind", async ({ page }) => {
  await page.goto("/bolgaweavers");
  const button = page.getByRole("button", { name: "Collections" });
  const allCategories = page.getByRole("link", { name: "All categories (3)" });
  await button.click();
  await expect(allCategories).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(button).toBeFocused();
  await expect(allCategories).toBeHidden();

  await button.click();
  await page.getByRole("banner").getByRole("link", { name: "Home Goods" }).click();
  await expect(page).toHaveURL("/bolgaweavers/collections/home-goods");
  await expect(allCategories).toBeHidden();
});
