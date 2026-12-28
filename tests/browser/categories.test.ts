import type { Page } from "@playwright/test";
import { sampleVendorProducts } from "@/lib/products";
import { expect, test } from "./site-test";

// A shop's categories and its products go together (18.9).

/** Goes to a dashboard page by its link, so the changes made so far stay. */
async function open(page: Page, name: string) {
  const pages = page.getByRole("navigation", { name: "Dashboard" }).filter({ visible: true });
  await pages.getByRole("link", { name, exact: true }).click();
  await expect(page.getByRole("heading", { name, level: 1 })).toBeVisible();
}

function categoryRow(page: Page, name: string) {
  return page.getByRole("row").filter({ has: page.getByRole("button", { name, exact: true }) });
}

function shownProducts(page: Page) {
  return page.getByRole("table").locator("tbody").getByRole("link").filter({ visible: true });
}

/** The product form's own box. The list's filter has "category" in its name
    too, and is still there while the form opens. */
function formCategory(page: Page) {
  return page.getByRole("combobox", { name: /^Category/ });
}

function categoryFilter(page: Page) {
  return page.getByRole("combobox", { name: "Filter by category" });
}

test("a new category is in the product form and the product filter", async ({ page }) => {
  await page.goto("/dashboard/amasfashion/categories");
  await page.getByRole("button", { name: /add category/i }).first().click();
  const dialog = page.getByRole("dialog");

  // Products name their category, so two can't share a name.
  await dialog.getByLabel(/category name/i).fill("dresses");
  await dialog.getByRole("button", { name: "Create category" }).click();
  await expect(dialog.getByText("You already have a category with this name.")).toBeVisible();

  await dialog.getByLabel(/category name/i).fill("Hair Care");
  await dialog.getByRole("button", { name: "Create category" }).click();
  await expect(categoryRow(page, "Hair Care")).toContainText("0 products");

  await open(page, "Products");
  await categoryFilter(page).selectOption("Hair Care");
  await expect(page.getByRole("button", { name: /^All/ })).toBeVisible();
  await expect(shownProducts(page)).toHaveCount(0);

  await page.getByRole("link", { name: "Add product" }).first().click();
  await formCategory(page).selectOption("Hair Care");
  await page.getByLabel(/Product name/).fill("Shea Hair Butter");
  await page.getByRole("button", { name: "Save draft" }).click();
  await expect(page.getByText("“Shea Hair Butter” has been saved as a draft.")).toBeVisible();

  await open(page, "Categories");
  await expect(categoryRow(page, "Hair Care")).toContainText("1 product");
});

test("renaming a category renames it on its products, and deleting it leaves them", async ({
  page,
}) => {
  await page.goto("/dashboard/amasfashion/products");
  await categoryFilter(page).selectOption("Dresses");
  await expect(shownProducts(page)).not.toHaveCount(sampleVendorProducts.length);
  const count = await shownProducts(page).count();
  expect(count).toBeGreaterThan(0);

  await open(page, "Categories");
  await page.getByRole("button", { name: "Dresses", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel(/category name/i).fill("Gowns");
  await dialog.getByRole("button", { name: "Save changes" }).click();
  await expect(categoryRow(page, "Gowns")).toContainText(`${count} product`);

  // The filter was on the old name, so the list shows everything again.
  await open(page, "Products");
  await expect(categoryFilter(page)).toHaveValue("all");
  await expect(shownProducts(page)).toHaveCount(sampleVendorProducts.length);
  await categoryFilter(page).selectOption("Gowns");
  await expect(shownProducts(page)).toHaveCount(count);
  await shownProducts(page).first().click();
  await expect(formCategory(page)).toHaveValue("Gowns");

  await open(page, "Categories");
  await page.getByRole("button", { name: "Actions for Gowns" }).click();
  await page.getByRole("menuitem", { name: "Delete category" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Delete category" }).click();
  await expect(categoryRow(page, "Gowns")).toHaveCount(0);

  await open(page, "Products");
  await categoryFilter(page).selectOption({ label: "No category yet" });
  await expect(shownProducts(page)).toHaveCount(count);
});
