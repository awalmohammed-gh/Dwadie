import { expect, test } from "./site-test";

// Adding and editing a product in the dashboard (18.2).

test("the form asks for what fits the product and saves it", async ({ page }) => {
  await page.goto("/dashboard/amasfashion/products/new");
  await page.getByRole("textbox", { name: /^Product name/ }).fill("Osu Oud");
  await page.getByRole("combobox", { name: /^Category/ }).selectOption("Dresses");
  await expect(page.getByRole("combobox", { name: "Type" })).toHaveValue("Dresses");
  await expect(page.getByRole("textbox", { name: "Material" })).toBeVisible();

  await page.getByRole("combobox", { name: "Kind of product" }).selectOption("Beauty");
  await page.getByRole("combobox", { name: "Type" }).selectOption("Perfume");
  await expect(page.getByRole("textbox", { name: "Material" })).toBeHidden();
  await page.getByRole("combobox", { name: "Concentration" }).selectOption("Eau de parfum");
  await page.getByRole("textbox", { name: "Scent notes" }).fill("Oud, rose");
  await page.getByRole("textbox", { name: "Regular price" }).fill("300");

  // The bottle size becomes an option, with its own prices and stock.
  await page.getByRole("switch", { name: "I count my stock" }).check();
  await page.getByRole("button", { name: "Bottle size", exact: true }).click();
  await expect(page.getByRole("textbox", { name: "Bottle size", exact: true })).toBeHidden();
  await page.getByRole("textbox", { name: "Choices for Bottle size" }).fill("30 ml, 50 ml");
  await page.keyboard.press("Enter");
  await page.getByRole("textbox", { name: "Price of 50 ml in GHS" }).fill("450.50");
  await page.getByRole("textbox", { name: "Stock of 30 ml" }).fill("6");

  // One count is missing: the page goes to it.
  await page.getByRole("button", { name: "Publish product" }).click();
  const missingCount = page.getByRole("textbox", { name: "Stock of 50 ml" });
  await expect(missingCount).toBeFocused();
  await expect(missingCount).toBeInViewport();
  await missingCount.fill("0");
  await page.getByRole("radio", { name: "Marketplace only" }).check();
  await page.getByRole("button", { name: "Publish product" }).click();
  await expect(
    page.getByText("“Osu Oud” is saved and marked as published in your product list."),
  ).toBeVisible();

  // Everything is there again on its edit page.
  await page.getByRole("link", { name: "View all products" }).click();
  await page.getByRole("table").getByRole("link", { name: "Osu Oud" }).click();
  await expect(page.getByRole("heading", { name: "Edit product" })).toBeVisible();
  await expect(page.getByRole("combobox", { name: "Concentration" })).toHaveValue("Eau de parfum");
  await expect(page.getByRole("textbox", { name: "Price of 50 ml in GHS" })).toHaveValue("450.5");
  await expect(page.getByRole("textbox", { name: "Price of 30 ml in GHS" })).toHaveValue("");
  await expect(page.getByRole("textbox", { name: "Stock of 30 ml" })).toHaveValue("6");
  await expect(page.getByRole("radio", { name: "Marketplace only" })).toBeChecked();
});

test("a taken web address and product code are refused", async ({ page }) => {
  await page.goto("/dashboard/amasfashion/products/new");
  await page.getByRole("textbox", { name: /^Product name/ }).fill("Kente Top");
  await page.getByRole("textbox", { name: /^Product code/ }).fill("af-top-001");
  await page.getByRole("button", { name: "Save draft" }).click();

  const address = page.getByRole("textbox", { name: "Product URL slug" });
  await expect(address).toBeFocused();
  await expect(page.getByText("“Kente Top” already uses this address.")).toBeVisible();
  await expect(page.getByText("“Kente Top” already has this code.")).toBeVisible();

  await page.getByRole("button", { name: "Use kente-top-2 instead" }).click();
  await expect(address).toHaveValue("kente-top-2");
  await page.getByRole("textbox", { name: /^Product code/ }).fill("AF-TOP-002");
  await page.getByRole("button", { name: "Save draft" }).click();
  await expect(page.getByText("“Kente Top” has been saved as a draft.")).toBeVisible();
});

test("with Other, the vendor writes the details", async ({ page }) => {
  await page.goto("/dashboard/amasfashion/products/new");
  await page.getByRole("combobox", { name: "Kind of product" }).selectOption("Other");
  await expect(page.getByRole("combobox", { name: "Type" })).toBeHidden();
  await page.getByRole("button", { name: "Add a detail" }).click();
  await page.getByRole("textbox", { name: "Detail" }).fill("Pages");
  await page.getByRole("textbox", { name: "Answer" }).fill("240");

  const preview = page.getByRole("region", { name: "Storefront product preview" });
  await expect(preview.getByRole("definition")).toHaveText("240");
  await page.getByRole("button", { name: "Remove Pages" }).click();
  await expect(preview.getByRole("definition")).toHaveCount(0);
});
