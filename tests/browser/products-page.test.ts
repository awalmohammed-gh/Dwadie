import { readFile } from "node:fs/promises";
import type { Page } from "@playwright/test";
import { sampleVendorProducts } from "@/lib/products";
import { expect, test } from "./site-test";

// The dashboard's Products page (18.1), and the add and edit pages that share
// its list. Nothing is saved yet: a refresh brings the sample products back.

// Every sample product, and those that are published.
const all = sampleVendorProducts.length;
const published = sampleVendorProducts.filter(({ status }) => status === "published").length;
const drafts = sampleVendorProducts.filter(({ status }) => status === "draft").length;

function row(page: Page, name: string) {
  return page.getByRole("row").filter({ has: page.getByRole("link", { name, exact: true }) });
}

/** The names in the table, in order. */
function shownNames(page: Page) {
  return page.getByRole("table").locator("tbody").getByRole("link");
}

function message(page: Page, text: string) {
  return page.getByRole("status").filter({ hasText: text });
}

async function chooseInMenu(page: Page, name: string, item: string) {
  await page.getByRole("button", { name: `Actions for ${name}`, exact: true }).click();
  await page.getByRole("menuitem", { name: item, exact: true }).click();
}

test("tabs, search, filters and order narrow the list down", async ({ page }) => {
  await page.goto("/dashboard/amasfashion/products");
  await expect(shownNames(page)).toHaveCount(all);

  await page.getByRole("button", { name: /^Published/ }).click();
  await expect(shownNames(page)).toHaveCount(published);
  await page.getByRole("combobox", { name: "Filter by stock" }).selectOption("Out of stock");
  await expect(shownNames(page)).toHaveText(["Cross-Strap Leather Sandals"]);
  await page.getByRole("searchbox").fill("dress");
  await expect(page.getByText("No products match")).toBeVisible();

  // Both buttons clear everything.
  await page.getByRole("button", { name: "Clear filters" }).last().click();
  await expect(shownNames(page)).toHaveCount(all);
  await page.getByRole("combobox", { name: "Sort products" }).selectOption("Lowest price");
  await expect(shownNames(page).first()).toHaveText("Adinkra Earrings");
});

test("several products are published, unpublished and deleted together", async ({ page }) => {
  await page.goto("/dashboard/amasfashion/products");
  const chosen = page.getByRole("group", { name: "Chosen products" });

  await page.getByRole("checkbox", { name: "Select every product shown" }).check();
  await expect(chosen).toContainText(`${all} selected`);
  await chosen.getByRole("button", { name: "Unpublish" }).click();
  await expect(message(page, `${all - drafts} products are unpublished.`)).toBeVisible();
  await expect(chosen).toBeHidden();
  await expect(page.getByRole("button", { name: /^Drafts/ })).toHaveText(`Drafts${all}`);

  for (const name of ["Kente Top", "Kente Tunic"]) {
    await page.getByRole("checkbox", { name: `Select ${name}` }).check();
  }
  // Partly chosen.
  await expect(
    page.getByRole("checkbox", { name: "Select every product shown" }),
  ).toBeChecked({ indeterminate: true });
  await chosen.getByRole("button", { name: "Publish", exact: true }).click();
  await expect(message(page, "2 products are published.")).toBeVisible();
  await expect(row(page, "Kente Top")).toContainText("Published");

  for (const name of ["Kente Top", "Kente Tunic"]) {
    await page.getByRole("checkbox", { name: `Select ${name}` }).check();
  }
  await chosen.getByRole("button", { name: "Delete" }).click();
  const dialog = page.getByRole("dialog", { name: "Delete 2 products?" });
  await expect(dialog.getByRole("listitem")).toHaveText(["Kente Top", "Kente Tunic"]);
  await dialog.getByRole("button", { name: "Cancel" }).click();
  await expect(shownNames(page)).toHaveCount(all);
  await chosen.getByRole("button", { name: "Delete" }).click();
  await dialog.getByRole("button", { name: "Delete 2 products" }).click();
  await expect(message(page, "2 products are deleted.")).toBeVisible();
  await expect(shownNames(page)).toHaveCount(all - 2);

  await page.reload();
  await expect(shownNames(page)).toHaveCount(all);
});

test("only the products that are showing are changed", async ({ page }) => {
  await page.goto("/dashboard/amasfashion/products");
  await page.getByRole("checkbox", { name: "Select Kente Top" }).check();
  await page.getByRole("checkbox", { name: "Select Ankara Dress" }).check();
  await page.getByRole("searchbox").fill("dress");
  const chosen = page.getByRole("group", { name: "Chosen products" });
  await expect(chosen).toContainText("1 selected");
  await chosen.getByRole("button", { name: "Unpublish" }).click();
  await expect(message(page, "“Ankara Dress” is unpublished.")).toBeVisible();
  await page.getByRole("searchbox").fill("");
  await expect(row(page, "Kente Top")).toContainText("Published");
});

test("a copy can be edited, and the list shows the changes", async ({ page }) => {
  await page.goto("/dashboard/amasfashion/products");
  await chooseInMenu(page, "Ankara Dress", "Make a copy");
  await expect(shownNames(page).first()).toHaveText("Copy of Ankara Dress");
  await expect(row(page, "Copy of Ankara Dress")).toContainText("Draft");

  await page.getByRole("link", { name: "Edit the copy" }).click();
  await expect(page.getByRole("heading", { name: "Edit product" })).toBeVisible();
  await page.getByRole("textbox", { name: /^Product name/ }).fill("Ankara Gown");
  await page.getByRole("button", { name: "Save & publish" }).click();
  await expect(page.getByText("“Ankara Gown” is saved and marked as published in your product list.")).toBeVisible();
  await page.getByRole("link", { name: "Back to products" }).click();
  await expect(row(page, "Ankara Gown")).toContainText("Published");
  await expect(shownNames(page)).toHaveCount(all + 1);
  // The message from before is gone.
  await expect(page.getByRole("link", { name: "Edit the copy" })).toBeHidden();
});

test("the edit page follows changes made in the list", async ({ page }) => {
  await page.goto("/dashboard/amasfashion/products");
  await shownNames(page).getByText("Kente Top").click();
  await expect(page.getByRole("heading", { name: "Edit product" })).toBeVisible();
  await page.getByRole("link", { name: "Back to products" }).click();
  await chooseInMenu(page, "Kente Top", "Delete");
  await page.getByRole("dialog").getByRole("button", { name: "Delete product" }).click();
  await expect(message(page, "“Kente Top” is deleted.")).toBeVisible();
  await page.goBack();
  await expect(page.getByText("This product isn't here")).toBeVisible();
  await page.getByRole("link", { name: "See your products" }).click();
  await expect(shownNames(page)).toHaveCount(all - 1);
});

test("a new product goes to the top of the list, once", async ({ page }) => {
  await page.goto("/dashboard/amasfashion/products");
  await page.getByRole("link", { name: "Add product" }).click();
  const nameField = page.getByRole("textbox", { name: /^Product name/ });
  await nameField.fill("Beaded Bracelet");
  await page.getByRole("button", { name: "Save draft" }).click();
  await expect(page.getByText("“Beaded Bracelet” has been saved as a draft.")).toBeVisible();
  await nameField.fill("Beaded Anklet");
  await page.getByRole("button", { name: "Save draft" }).click();
  await expect(page.getByText("“Beaded Anklet” has been saved as a draft.")).toBeVisible();

  await page.getByRole("link", { name: "View all products" }).click();
  await expect(shownNames(page)).toHaveCount(all + 1);
  await expect(shownNames(page).first()).toHaveText("Beaded Anklet");

  // Without a category and a price it stays a draft.
  await chooseInMenu(page, "Beaded Anklet", "Publish");
  await expect(
    message(page, "“Beaded Anklet” needs a category and a price before it can be published."),
  ).toBeVisible();

  // The form starts again for the next product.
  await page.getByRole("link", { name: "Add product" }).click();
  await expect(nameField).toHaveValue("");
});

test("the list downloads as a file, all of it or what is chosen", async ({ page }) => {
  await page.goto("/dashboard/amasfashion/products");
  const wholeList = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download list" }).click();
  const file = await wholeList;
  expect(file.suggestedFilename()).toMatch(/^amasfashion-products-\d{4}-\d{2}-\d{2}\.csv$/);
  const text = await readFile(await file.path(), "utf8");
  expect(text.split("\r\n")).toHaveLength(all + 1);

  await page.getByRole("checkbox", { name: "Select Kente Tunic" }).check();
  const chosenOnly = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download", exact: true }).click();
  const chosenText = await readFile(await (await chosenOnly).path(), "utf8");
  expect(chosenText.split("\r\n")).toHaveLength(2);
  await expect(message(page, "“Kente Tunic” is downloaded.")).toBeVisible();
});

test("a long list is shown 25 products at a time", async ({ page }) => {
  await page.goto("/dashboard/amasfashion/products");
  await expect(page.getByRole("navigation", { name: "Product pages" })).toBeHidden();
  for (let copies = 1; copies <= 20; copies += 1) {
    await chooseInMenu(page, "Ankara Dress", "Make a copy");
    // The dress moves down one row with every copy, so wait for it.
    await expect(page.getByRole("button", { name: /^All/ })).toHaveText(`All${all + copies}`);
  }
  const pages = page.getByRole("navigation", { name: "Product pages" });
  await expect(pages).toContainText(`1 to 25 of ${all + 20} products`);
  await expect(pages.getByRole("button", { name: "Previous" })).toBeDisabled();
  await pages.getByRole("button", { name: "Next" }).click();
  await expect(shownNames(page)).toHaveCount(all + 20 - 25);
  await expect(pages.getByRole("button", { name: "Next" })).toBeDisabled();
  // A filter starts again from the first page.
  await page.getByRole("button", { name: /^Drafts/ }).click();
  await expect(shownNames(page)).toHaveCount(drafts + 20);
});

test("a product sold in the shop only sends marketplace visitors there", async ({ page }) => {
  await page.goto("/marketplace/amasfashion/kente-top");
  await expect(page).toHaveURL("/amasfashion/products/kente-top");
  await expect(page.getByRole("heading", { name: "Kente Top", level: 1 })).toBeVisible();
});
