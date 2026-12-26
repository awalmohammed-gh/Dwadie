import {
  expect,
  openEditor,
  samplePictures,
  savedPicture,
  saveChanges,
  test,
} from "./site-test";

// The Branding tab: the logo, cover and colours show wherever the shop does.

const branding = "/dashboard/settings/branding";

test("a new logo and cover show across the site", async ({ context, page }) => {
  await openEditor(page, branding);
  await page.locator("input[name=logo]").setInputFiles(samplePictures.logo);
  await expect(page.getByText("New logo not saved yet.")).toBeVisible();
  await page.locator("input[name=cover]").setInputFiles(samplePictures.cover);
  await expect(page.getByText("New cover not saved yet.")).toBeVisible();
  await saveChanges(page);

  await page.goto("/dashboard");
  await expect(page.getByRole("link", { name: "Change store logo" })).toBeVisible();

  const shopper = await context.newPage();
  await shopper.goto("/amasfashion");
  await expect(shopper.locator("header img")).toHaveAttribute("src", savedPicture);
  const cover = shopper.getByRole("img", { name: "Cover picture of Ama's Fashion" });
  await expect(cover).toHaveAttribute("src", savedPicture);

  await shopper.goto("/");
  const card = shopper
    .getByRole("article")
    .filter({ has: shopper.getByRole("heading", { name: "Ama's Fashion" }) })
    .first();
  await expect(card.locator('img[src^="data:image/jpeg"]')).toHaveCount(2);
  // Only this shop changed.
  await expect(shopper.locator('main img[src^="data:"]')).toHaveCount(2);
});

test("a removed cover is gone, and a shop without a logo shows its name", async ({
  context,
  page,
}) => {
  await openEditor(page, branding);
  await page.getByRole("button", { name: "Remove cover image" }).click();
  await saveChanges(page);

  const store = await context.newPage();
  await store.goto("/amasfashion/about");
  await expect(store.getByRole("heading", { name: "Our story", level: 1 })).toBeVisible();
  await expect(store.locator("main img")).toHaveCount(0);
  await expect(store.locator("header img")).toHaveCount(0);
  await expect(store.locator("header").getByRole("link", { name: "Ama's Fashion", exact: true })).toBeVisible();
});

test("a file that isn't a picture is refused", async ({ page }) => {
  await openEditor(page, branding);
  await page.locator("input[name=logo]").setInputFiles({
    name: "logo.png",
    mimeType: "image/png",
    buffer: Buffer.from("not a picture"),
  });
  await expect(page.getByText("This picture couldn't be opened.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Save changes" })).toBeDisabled();
});

test("a chosen colour shows on the store, and a pale one is refused", async ({
  context,
  page,
}) => {
  await openEditor(page, branding);
  const mainColour = page.getByRole("region", { name: "Main colour" });
  const typed = mainColour.getByRole("textbox", { name: "Custom colour (optional)" });
  await typed.fill("#FFD700");
  await typed.blur();
  await expect(mainColour.getByText(/too light/)).toBeVisible();

  await typed.fill("");
  await mainColour.getByRole("radio", { name: "Royal blue" }).check({ force: true });
  await saveChanges(page);

  const store = await context.newPage();
  await store.goto("/amasfashion");
  await expect(store.getByRole("link", { name: "Shop the collection" })).toHaveCSS(
    "background-color",
    "rgb(29, 78, 216)",
  );
});
