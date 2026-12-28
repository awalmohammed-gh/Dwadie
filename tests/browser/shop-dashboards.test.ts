import type { Page } from "@playwright/test";
import { findStorefront, allProducts, sampleStorefronts } from "@/lib/storefront";
import { expect, notFoundHeading, test } from "./site-test";

// Each sample shop's own dashboard, and switching between them (18.5).

/** The names of a shop's products. */
function productNames(storeSlug: string): string[] {
  const store = findStorefront(storeSlug);
  return store === undefined ? [] : allProducts(store).map(({ name }) => name);
}

/** The product names in the list, in order. */
function shownNames(page: Page) {
  return page.getByRole("table").locator("tbody").getByRole("link").filter({ visible: true });
}

async function switchTo(page: Page, name: string) {
  await page.getByRole("button", { name: "Switch shop" }).filter({ visible: true }).click();
  await page.getByRole("group", { name: "Sample shops" }).getByRole("link", { name }).click();
}

for (const { slug, name } of sampleStorefronts) {
  test(`${name}: the dashboard shows its own products only`, async ({ page }) => {
    await page.goto(`/dashboard/${slug}`);
    await expect(
      page.getByRole("link", { name: `${name} ` }).filter({ visible: true }).first(),
    ).toHaveAttribute("href", `/dashboard/${slug}`);
    await expect(page.getByRole("link", { name: /View storefront/ })).toHaveAttribute(
      "href",
      `/${slug}`,
    );

    // The most viewed products are the shop's own.
    const own = productNames(slug);
    const topProducts = page.getByRole("region", { name: "Top performing products" });
    const topRows = topProducts.locator("tbody").getByRole("row");
    await expect(topRows).not.toHaveCount(0);
    for (const row of await topRows.allInnerTexts()) {
      expect(own.some((product) => row.includes(product)), row).toBe(true);
    }

    await page.goto(`/dashboard/${slug}/products`);
    await expect(shownNames(page)).toHaveCount(own.length);
    expect((await shownNames(page).allInnerTexts()).sort()).toEqual([...own].sort());

    // The Branding page's drawing of the shop, too.
    await page.goto(`/dashboard/${slug}/settings/branding`);
    await expect(page.getByText("Your website", { exact: true })).toBeVisible();
    const shown = await page.locator("main").innerText();
    const others = sampleStorefronts.flatMap((store) =>
      store.slug === slug ? [] : productNames(store.slug),
    );
    expect(others.filter((other) => shown.includes(other) && !own.includes(other))).toEqual([]);
  });
}

test("switching shop keeps the page, and every link stays in the new shop", async ({ page }) => {
  await page.goto("/dashboard/amasfashion/website/story");
  await switchTo(page, "Kojo's Gadgets");
  await expect(page).toHaveURL("/dashboard/kojosgadgets/website/story");
  const pages = page.getByRole("navigation", { name: "Dashboard" }).filter({ visible: true });
  await expect(pages.getByRole("link")).not.toHaveCount(0);
  for (const link of await pages.getByRole("link").all()) {
    await expect(link).toHaveAttribute("href", /^\/dashboard\/kojosgadgets/);
  }

  // A refresh keeps the shop. One product's page goes to the other's list.
  await page.goto("/dashboard/kojosgadgets/products");
  await shownNames(page).first().click();
  await expect(page.getByRole("heading", { name: "Edit product" })).toBeVisible();
  await page.reload();
  await expect(page).toHaveURL(/^[^?]*\/dashboard\/kojosgadgets\/products\/.+\/edit$/);
  await switchTo(page, "Hood Hub");
  await expect(page).toHaveURL("/dashboard/hoodhub/products");
  await expect(shownNames(page)).toHaveCount(productNames("hoodhub").length);
});

test("a change in one shop stays in that shop", async ({ page }) => {
  await page.goto("/dashboard/scentatelier/products");
  const count = productNames("scentatelier").length;
  // Reading the names doesn't wait for the list, so this does.
  await expect(shownNames(page)).toHaveCount(count);
  const [firstName = ""] = await shownNames(page).allInnerTexts();
  await page.getByRole("button", { name: `Actions for ${firstName}`, exact: true }).click();
  await page.getByRole("menuitem", { name: "Make a copy" }).click();
  await expect(shownNames(page)).toHaveCount(count + 1);

  await switchTo(page, "Bolga Weavers");
  await expect(shownNames(page)).toHaveCount(productNames("bolgaweavers").length);
  await switchTo(page, "Scent Atelier");
  await expect(shownNames(page)).toHaveCount(count + 1);
});

test("the product form offers the shop's own categories and address", async ({ page }) => {
  await page.goto("/dashboard/kojosgadgets/products/new");
  const categories = page.getByRole("combobox", { name: "Category" });
  await expect(categories.getByRole("option", { name: "Dresses" })).toHaveCount(0);
  await expect(page.getByText("https://dwadie.co/kojosgadgets/products/your-product")).toBeVisible();
});

test("settings, website and plan are the shop's own", async ({ page }) => {
  await page.goto("/dashboard/kofissnacks/settings");
  await expect(page.getByRole("textbox", { name: "Business name" })).toHaveValue("Kofi's Snacks");
  await page.goto("/dashboard/kofissnacks/settings/account");
  await expect(page.getByRole("textbox", { name: "Full name" })).toHaveValue("Kofi Mensah");

  // A plan that ran out says so and can be renewed.
  await page.goto("/dashboard/kofissnacks/subscription");
  await expect(page.getByText("Expired", { exact: true })).toBeVisible();
  await expect(page.getByText("Ended on")).toBeVisible();
  await page.getByRole("button", { name: "Renew Growth" }).click();
  await page.getByRole("dialog").getByRole("button", { name: /Confirm/ }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Done" }).click();
  await expect(page.getByText("Active", { exact: true })).toBeVisible();
});

test("the old addresses open the example shop's dashboard", async ({ page }) => {
  await page.goto("/dashboard");
  await expect(page).toHaveURL("/dashboard/amasfashion");
  await page.goto("/dashboard/website/policies");
  await expect(page).toHaveURL("/dashboard/amasfashion/website/policies");
});

test("another shop's product isn't here", async ({ page }) => {
  const store = findStorefront("hoodhub");
  const [product] = store === undefined ? [] : allProducts(store);
  await page.goto(`/dashboard/kojosgadgets/products/${product?.id}/edit`);
  await expect(page.getByText("This product isn't here")).toBeVisible();
  await expect(page.getByRole("link", { name: "See your products" })).toHaveAttribute(
    "href",
    "/dashboard/kojosgadgets/products",
  );
});

test.describe("a shop that doesn't exist", () => {
  test.use({ expectedError: /404|not found/i });

  test("has no dashboard", async ({ page }) => {
    await page.goto("/dashboard/no-such-shop");
    await expect(page.getByRole("heading", { name: notFoundHeading })).toBeVisible();
  });
});
