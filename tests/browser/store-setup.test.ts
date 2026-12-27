import { expect, openEditor, saveChanges, test } from "./site-test";

// Setting up a store (17.36), and changing the same choices later.

test("a vendor who sells several things sets up a store", async ({ page }) => {
  await page.goto("/onboarding");
  const next = page.getByRole("button", { name: "Continue" });
  const preview = page.locator("#storefront-preview");

  await page.getByLabel(/business name/i).fill("Efua's Corner");
  await next.click();

  // The preview says its photos are not the vendor's.
  await expect(preview.getByText("Your website starts empty")).toBeVisible();

  // Nothing chosen: the page says so.
  await expect(page.getByRole("heading", { name: "What do you sell?" })).toBeVisible();
  await next.click();
  await expect(page.getByText("Choose at least one thing you sell.")).toBeVisible();

  // The first one picks the design, and the preview follows at once.
  await page.getByRole("checkbox", { name: "Beauty", exact: true }).check();
  await expect(preview.getByText("Beauty template")).toBeVisible();
  await page.getByRole("checkbox", { name: "Electronics", exact: true }).check();
  await expect(preview.getByText("Beauty template")).toBeVisible();

  // So does saying which one sells most.
  await page.getByRole("radio", { name: "Electronics" }).check({ force: true });
  await expect(preview.getByText("Tech template")).toBeVisible();
  await page.getByRole("radio", { name: "Beauty" }).check({ force: true });

  // Suggested categories are ticked. One goes, and Enter adds another.
  await page.getByRole("checkbox", { name: "Fragrance" }).uncheck({ force: true });
  await page.getByLabel(/add your own/i).fill("Gift Sets");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Remove Gift Sets" })).toBeVisible();
  await next.click();

  // The design is chosen already, and the opening can be changed.
  await expect(page.getByRole("radio", { name: /^Big photo/ })).toBeChecked();
  await page.getByRole("radio", { name: /^Product showcase/ }).check({ force: true });
  await expect(preview.getByText("Your product").first()).toBeVisible();
  await next.click();

  await page.getByLabel(/number/i).first().fill("241234567");
  await page.getByLabel(/region/i).selectOption({ index: 1 });
  await page.getByLabel(/city/i).fill("Accra");
  await next.click();

  const review = page.locator("form dl, dl").first();
  await expect(review).toContainText("Beauty, Electronics");
  await expect(review).toContainText("Gift Sets");
  await expect(review).not.toContainText("Fragrance");
  await expect(review).toContainText("Product showcase");

  await page.getByRole("button", { name: "Create my store" }).click();
  await expect(page.getByRole("heading", { name: "Check your details" })).toBeHidden();
});

test("a vendor changes how the homepage opens", async ({ page }) => {
  await openEditor(page, "/dashboard/settings/branding");
  await page.getByRole("radio", { name: /^Product showcase/ }).check({ force: true });
  await saveChanges(page);

  await page.goto("/amasfashion");
  const opening = page.getByRole("region", { name: "Welcome" });
  await expect(opening.getByRole("link", { name: "Ankara Dress" })).toBeVisible();
});

test("a store category can be listed elsewhere on the marketplace", async ({ page }) => {
  await page.goto("/dashboard/categories");
  await page.getByRole("button", { name: /add category/i }).first().click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel(/category name/i).fill("Hair Care");
  await dialog.getByLabel("Place on the marketplace").selectOption("Beauty");
  await dialog.getByRole("button", { name: "Create category" }).click();
  await expect(page.getByText("Hair Care").first()).toBeVisible();
});
