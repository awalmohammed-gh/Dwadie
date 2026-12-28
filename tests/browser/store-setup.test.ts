import { choose, expect, openEditor, samplePictures, saveChanges, savedPicture, test } from "./site-test";

// Setting up a store (17.36), what it looks like while it is empty (17.37),
// and changing the same choices later.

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
  await choose(page.getByRole("radio", { name: "Electronics" }));
  await expect(preview.getByText("Tech template")).toBeVisible();
  await choose(page.getByRole("radio", { name: "Beauty" }));

  // Suggested categories are ticked. One goes, and Enter adds another.
  await choose(page.getByRole("checkbox", { name: "Fragrance" }), { checked: false });
  await page.getByLabel(/add your own/i).fill("Gift Sets");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Remove Gift Sets" })).toBeVisible();
  await next.click();

  // The design is chosen already, and the opening can be changed.
  await expect(page.getByRole("radio", { name: /^Big photo/ })).toBeChecked();
  await choose(page.getByRole("radio", { name: /^Product showcase/ }));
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
  await expect(page.getByRole("heading", { name: "Your store is set up" })).toBeFocused();

  // The website is empty: only what the vendor gave, and no sample photos.
  await page.getByRole("link", { name: "See your website" }).click();
  await expect(
    page.getByRole("heading", { name: "Efua's Corner is opening soon" }),
  ).toBeVisible();
  const willSell = page.getByRole("region", { name: "What we'll sell" }).getByRole("listitem");
  await expect(willSell.filter({ hasText: "Gift Sets" })).toBeVisible();
  await expect(willSell.filter({ hasText: "Fragrance" })).toHaveCount(0);
  // Next.js keeps the setup page, with its samples, out of sight for "Back".
  await expect(page.locator("img").filter({ visible: true })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Message us on WhatsApp" })).toHaveAttribute(
    "href",
    /^https:\/\/wa\.me\/233241234567\?text=Hello%20Efua's%20Corner/,
  );

  // The dashboard starts with the to-do list.
  await page.getByRole("link", { name: "Back to your dashboard" }).click();
  await expect(page.getByRole("heading", { name: "Welcome, Efua's Corner" })).toBeVisible();
  await expect(page.getByText("0 of 6 done")).toBeVisible();
  await expect(page.getByRole("link", { name: "Add a product" })).toHaveAttribute(
    "href",
    "/dashboard/amasfashion/products/new",
  );
});

test("a new store shows its own logo and photo, and remembers its link was shared", async ({
  context,
  page,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/onboarding");
  const next = page.getByRole("button", { name: "Continue" });
  await page.getByLabel(/business name/i).fill("Efua's Corner");
  await next.click();
  await page.getByRole("checkbox", { name: "Beauty", exact: true }).check();
  await next.click();
  await page.locator('input[type="file"]').first().setInputFiles(samplePictures.logo);
  await page.locator('input[type="file"]').last().setInputFiles(samplePictures.cover);
  await next.click();
  await page.getByLabel(/number/i).first().fill("241234567");
  await page.getByLabel(/region/i).selectOption({ index: 1 });
  await page.getByLabel(/city/i).fill("Accra");
  await next.click();
  await page.getByRole("button", { name: "Create my store" }).click();

  await page.getByRole("link", { name: "Go to your dashboard" }).click();
  await expect(page.getByText("2 of 6 done")).toBeVisible();
  // The dashboard carries the vendor's own name and logo (18.6).
  const ownStore = page.getByRole("link", { name: "Efua's Corner Beauty dashboard" });
  await expect(ownStore).toHaveAttribute("href", "/dashboard/welcome");
  await expect(ownStore.locator("img")).toHaveAttribute("src", savedPicture);
  const share = page.getByRole("listitem").filter({ hasText: "Share your store link" });
  await share.getByRole("button", { name: "Copy link" }).click();
  await expect(page.getByText("3 of 6 done")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(/\/efuas-?corner$/);

  await page.reload();
  await expect(page.getByText("3 of 6 done")).toBeVisible();

  await page.goto("/onboarding/website");
  await expect(page.locator("header img")).toHaveAttribute("src", savedPicture);
  await expect(page.locator("main img")).toHaveAttribute("src", savedPicture);
});

test("a browser without a new store is told so", async ({ page }) => {
  for (const address of ["/onboarding/website", "/dashboard/welcome"]) {
    await page.goto(address);
    await expect(page.getByRole("link", { name: "Set up your store" })).toBeVisible();
  }
});

test("a vendor changes how the homepage opens", async ({ page }) => {
  await openEditor(page, "/dashboard/amasfashion/settings/branding");
  await choose(page.getByRole("radio", { name: /^Product showcase/ }));
  await saveChanges(page);

  await page.goto("/amasfashion");
  const opening = page.getByRole("region", { name: "Welcome" });
  await expect(opening.getByRole("link", { name: "Ankara Dress" })).toBeVisible();
});

test("a store category can be listed elsewhere on the marketplace", async ({ page }) => {
  await page.goto("/dashboard/amasfashion/categories");
  await page.getByRole("button", { name: /add category/i }).first().click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel(/category name/i).fill("Hair Care");
  await dialog.getByLabel("Place on the marketplace").selectOption("Beauty");
  await dialog.getByRole("button", { name: "Create category" }).click();
  await expect(page.getByText("Hair Care").first()).toBeVisible();
});
