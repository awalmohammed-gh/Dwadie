import type { Page } from "@playwright/test";
import { websiteFor } from "@/lib/store-website";
import { findStorefront } from "@/lib/storefront";
import { expect, test } from "./site-test";

// An Artisan store's homepage (17.59) and shop (17.60). Phones are in
// phone.test.ts.

const shop = "/bolgaweavers/shop";

function products(page: Page) {
  return page.getByRole("list", { name: /products$/ }).getByRole("article");
}

/** Ama's Fashion as it looks after its vendor chooses the Artisan design. */
async function openFashionInArtisan(page: Page, address: string) {
  const store = findStorefront("amasfashion");
  if (store === undefined) {
    throw new Error("Ama's Fashion is missing");
  }
  const websites = { [store.slug]: { ...websiteFor(store), templateId: "artisan" } };
  await page.addInitScript((saved) => {
    localStorage.setItem("dwadie-websites", saved);
  }, JSON.stringify({ version: 1, websites }));
  await page.goto(address);
}

test("the homepage shows one piece large, and not in the row above too", async ({ page }) => {
  await page.goto("/bolgaweavers");
  const closeUp = page.getByRole("region", { name: "A closer look" });
  await expect(closeUp.getByRole("heading", { name: "Woven Basket" })).toBeVisible();
  await expect(closeUp.getByRole("definition")).toHaveText([
    "Elephant grass and leather",
    "40 x 30 cm",
    "Wipe with a damp cloth and dry in the shade",
  ]);

  const featured = page.getByRole("region", { name: "Featured products" });
  await expect(featured.getByRole("article")).toHaveCount(4);
  await expect(featured.getByRole("link", { name: "Woven Basket" })).toHaveCount(0);

  await closeUp.getByRole("button", { name: /Add to cart/ }).click();
  await expect(page.getByRole("banner").getByRole("link", { name: "Cart, 1 item" })).toBeVisible();
});

test("a material on the homepage opens the shop with it chosen", async ({ page }) => {
  await page.goto("/bolgaweavers");
  await page
    .getByRole("region", { name: "Shop by material" })
    .getByRole("link", { name: "Leather 3 products" })
    .click();
  await expect(page).toHaveURL(`${shop}?material=Leather`);
  await expect(products(page)).toHaveCount(3);
  await expect(page.getByRole("button", { name: "Leather", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

test("the shop's filters stay after a refresh and are removed one by one", async ({ page }) => {
  await page.goto(shop);
  await expect(products(page)).toHaveCount(10);

  const materials = page.getByRole("group", { name: "Material", exact: true });
  await materials.getByRole("button", { name: "Kente" }).click();
  await materials.getByRole("button", { name: "Clay" }).click();
  await expect(products(page)).toHaveCount(3);
  // Everything is in stock, so that filter would change nothing.
  await expect(page.getByRole("checkbox", { name: "In stock" })).toHaveCount(0);
  await page.getByRole("checkbox", { name: "On sale" }).check();
  await expect(products(page)).toHaveCount(1);

  await page.reload();
  await expect(products(page)).toHaveCount(1);
  await expect(products(page)).toContainText("Kente Cushion");

  const chosen = page.getByRole("group", { name: "Chosen filters" });
  await chosen.getByRole("button", { name: "Remove On sale" }).click();
  await expect(products(page)).toHaveCount(3);
  await chosen.getByRole("button", { name: "Clear all" }).click();
  await expect(products(page)).toHaveCount(10);
  await expect(page).toHaveURL(shop);
});

test("a price opens under its button, and a search finds a material", async ({ page }) => {
  await page.goto(shop);
  await page.getByRole("button", { name: "Price", exact: true }).click();
  const price = page.getByRole("group", { name: "Price", exact: true });
  await price.getByRole("textbox").last().fill("100");
  await page.keyboard.press("Escape");
  await expect(price).toBeHidden();
  await expect(products(page)).toHaveCount(3);

  const search = page.getByRole("banner").getByRole("search").filter({ visible: true });
  await search.getByRole("searchbox").fill("clay");
  await search.getByRole("button", { name: "Search" }).click();
  await expect(page).toHaveURL("/bolgaweavers/search?q=clay");
  await expect(page.getByRole("link", { name: "Earthenware Pot" })).toBeVisible();
});

test("a fashion shop in this design shows its offers, its sizes and a second page", async ({
  page,
}) => {
  await openFashionInArtisan(page, "/amasfashion");
  const offers = page.getByRole("region", { name: "On offer now" });
  await expect(offers.getByRole("article").first()).toBeVisible();

  await page.goto("/amasfashion/shop");
  await expect(products(page)).toHaveCount(12);
  await expect(page.getByRole("button", { name: "Size", exact: true })).toBeVisible();
  await page
    .getByRole("navigation", { name: "Product pages" })
    .getByRole("link", { name: "Page 2" })
    .click();
  await expect(page).toHaveURL("/amasfashion/shop?page=2");
  await expect(products(page)).toHaveCount(5);
});
