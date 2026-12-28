import {
  choose,
  expect,
  openEditor,
  samplePictures,
  savedPicture,
  saveChanges,
  test,
} from "./site-test";

// The Branding tab: the logo, cover and colours show wherever the shop does.

const branding = "/dashboard/amasfashion/settings/branding";

test("a new logo and cover show across the site", async ({ context, page }) => {
  await openEditor(page, branding);
  await page.locator("input[name=logo]").setInputFiles(samplePictures.logo);
  await expect(page.getByText("New logo not saved yet.")).toBeVisible();
  await page.locator("input[name=cover]").setInputFiles(samplePictures.cover);
  await expect(page.getByText("New cover not saved yet.")).toBeVisible();
  await saveChanges(page);

  await page.goto("/dashboard/amasfashion");
  await expect(page.getByRole("link", { name: "Change store logo" })).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Ama's Fashion Fashion dashboard" }).locator("img"),
  ).toHaveAttribute("src", savedPicture);

  const shopper = await context.newPage();
  await shopper.goto("/amasfashion");
  await expect(shopper.locator("header img")).toHaveAttribute("src", savedPicture);

  await shopper.goto("/");
  const card = shopper
    .getByRole("article")
    .filter({ has: shopper.getByRole("heading", { name: "Ama's Fashion" }) })
    .first();
  await expect(card.locator('img[src^="data:image/jpeg"]')).toHaveCount(2);
  // Only this shop changed.
  await expect(shopper.locator('main img[src^="data:"]')).toHaveCount(2);
});

// The opening section and story have photos of their own, so they keep them.
// How they follow a cover they show is in tests/logic/website-editor.test.ts.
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
  await expect(store.locator("main img")).toHaveCount(1);
  await expect(store.locator("header img")).toHaveCount(0);
  await expect(store.locator("header").getByRole("link", { name: "Ama's Fashion", exact: true })).toBeVisible();

  await store.goto("/");
  const card = store
    .getByRole("article")
    .filter({ has: store.getByRole("heading", { name: "Ama's Fashion" }) })
    .first();
  await expect(card).toBeVisible();
  // The first link is the cover. The photos under it are the store's products.
  await expect(card.locator("a").first().locator("img")).toHaveCount(0);
});

test("another template shows on every page of the store", async ({ context, page }) => {
  await openEditor(page, branding);
  await choose(page.getByRole("radio", { name: /^Tech/ }));
  await saveChanges(page);

  const store = await context.newPage();
  for (const address of ["/amasfashion", "/amasfashion/shop", "/amasfashion/about"]) {
    await store.goto(address);
    await expect(store.locator('[data-store-template="tech"]')).toBeVisible();
  }
  // The template brings its own colour, because none was chosen.
  await store.goto("/amasfashion");
  await expect(store.getByRole("link", { name: "Shop Collection" })).toHaveCSS(
    "background-color",
    "rgb(11, 80, 230)",
  );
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
  // The swatch itself, not the hidden radio in it: Playwright then waits for
  // the page to stop scrolling.
  await mainColour.locator("label", { hasText: "Royal blue" }).click();
  await saveChanges(page);

  const store = await context.newPage();
  await store.goto("/amasfashion");
  await expect(store.getByRole("link", { name: "Shop Collection" })).toHaveCSS(
    "background-color",
    "rgb(29, 78, 216)",
  );
});
