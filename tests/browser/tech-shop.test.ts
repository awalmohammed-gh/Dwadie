import type { Page } from "@playwright/test";
import { websiteFor } from "@/lib/store-website";
import { findStorefront } from "@/lib/storefront";
import { expect, test } from "./site-test";

// The shop of a Tech store (17.58): the filters across the top, the list and
// comparing products. Phones are in phone.test.ts.

const shop = "/kojosgadgets/shop";

/** The product cards or lines on the page. */
function products(page: Page) {
  return page.getByRole("list", { name: /products$/ }).getByRole("article");
}

test("filters stay after a refresh and are removed one by one", async ({ page }) => {
  await page.goto(shop);
  await expect(products(page)).toHaveCount(10);

  const filters = page.getByRole("group", { name: "Filters", exact: true });
  await filters.getByRole("button", { name: /^Storage/ }).click();
  await filters.getByRole("checkbox", { name: "256 GB" }).check();
  await filters.getByRole("button", { name: /^Condition/ }).click();
  await expect(filters.getByRole("checkbox", { name: "256 GB" })).toBeHidden();
  await filters.getByRole("checkbox", { name: "New", exact: true }).check();
  await page.keyboard.press("Escape");
  // The brand is never asked for: no product has one.
  await expect(filters.getByRole("button", { name: /^Brand/ })).toHaveCount(0);

  await expect(products(page)).toHaveCount(1);
  await expect(page).toHaveURL(`${shop}?storage=256+GB&condition=New`);

  await page.reload();
  await expect(products(page)).toHaveCount(1);
  const chosen = page.getByRole("group", { name: "Chosen filters" });
  await chosen.getByRole("button", { name: "Remove Condition: New" }).click();
  await expect(products(page)).toHaveCount(2);
  await chosen.getByRole("button", { name: "Clear all" }).click();
  await expect(products(page)).toHaveCount(10);
  await expect(chosen).toHaveCount(0);
});

test("the list shows the details of each product", async ({ page }) => {
  await page.goto("/kojosgadgets/collections/computers");
  const list = page.getByRole("button", { name: "List", exact: true });
  await list.click();
  await expect(list).toHaveAttribute("aria-pressed", "true");
  await expect(page).toHaveURL(/\?view=list$/);

  const laptop = page.getByRole("article").filter({ hasText: "Laptop (14-inch)" });
  await expect(laptop.getByRole("definition").filter({ hasText: "256 GB SSD" })).toBeVisible();
  await expect(laptop.getByRole("definition").filter({ hasText: "Refurbished" })).toBeVisible();
});

test("up to three products are compared, and forgotten after a refresh", async ({ page }) => {
  await page.goto(shop);
  const bar = page.getByRole("region", { name: "Compare products" });
  await expect(bar).toHaveCount(0);

  await page.getByRole("checkbox", { name: "Compare Laptop (14-inch)" }).check();
  await expect(bar.getByText("Choose one more to compare")).toBeVisible();
  await expect(bar.getByRole("button", { name: "Compare", exact: true })).toHaveCount(0);

  await page.getByRole("checkbox", { name: "Compare Laptop (15.6-inch)" }).check();
  await page.getByRole("checkbox", { name: "Compare Smartwatch" }).check();
  await expect(page.getByRole("checkbox", { name: "Compare Wireless Earbuds" })).toBeDisabled();

  await bar.getByRole("button", { name: "Compare", exact: true }).click();
  const compared = page.getByRole("dialog", { name: "Compare products" });
  const memory = compared.getByRole("row", { name: /^Memory/ });
  await expect(memory).toContainText("(different)");
  await expect(memory.getByRole("cell")).toHaveText(["8 GB", "16 GB", "Not stated"]);

  await compared.getByRole("button", { name: "Remove Smartwatch" }).click();
  await expect(memory.getByRole("cell")).toHaveText(["8 GB", "16 GB"]);
  await compared.getByRole("button", { name: "Add to cart" }).first().click();
  await compared.getByRole("button", { name: "Close" }).click();
  await expect(page.getByRole("checkbox", { name: "Compare Wireless Earbuds" })).toBeEnabled();

  await page.reload();
  await expect(products(page)).toHaveCount(10);
  await expect(bar).toHaveCount(0);
});

test("a longer shop has pages, and sizes when it sells clothes", async ({ page }) => {
  const store = findStorefront("amasfashion");
  if (store === undefined) {
    throw new Error("Ama's Fashion is missing");
  }
  const website = { ...websiteFor(store), templateId: "tech" };
  await page.addInitScript(
    (websites) => localStorage.setItem("dwadie-websites", websites),
    JSON.stringify({ version: 1, websites: { [store.slug]: website } }),
  );
  await page.goto("/amasfashion/shop?view=list");
  await expect(products(page)).toHaveCount(12);
  await expect(page.getByRole("button", { name: /^Size/ })).toBeVisible();

  const pages = page.getByRole("navigation", { name: "Product pages" });
  await pages.getByRole("link", { name: "2" }).click();
  await expect(page).toHaveURL("/amasfashion/shop?view=list&page=2");
  await expect(products(page)).toHaveCount(5);
});
