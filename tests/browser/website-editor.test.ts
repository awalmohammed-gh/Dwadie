import {
  expect,
  openEditor,
  samplePictures,
  savedPicture,
  saveChanges,
  test,
} from "./site-test";

// The vendor's website editor: what is saved shows on the store.

test("homepage changes show in an open store tab and stay after a reload", async ({
  context,
  page,
}) => {
  const store = await context.newPage();
  await store.goto("/amasfashion");
  await openEditor(page, "/dashboard/amasfashion/website");

  await page.locator("[name=announcement]").fill("");
  await page.locator("[name=heading]").fill("Harmattan sale");
  await page.locator("[name=secondButtonLabel]").fill("");
  await page.locator("[name=buttonPage]").selectOption("product:kente-top");
  await page.getByRole("switch", { name: /Show a promotion/ }).click();
  await saveChanges(page);

  await expect(store.getByRole("heading", { name: "Harmattan sale", level: 1 })).toBeVisible();
  await store.reload();
  await expect(store.getByRole("heading", { name: "Harmattan sale", level: 1 })).toBeVisible();
  await expect(store.getByText("Clothing • Footwear • Accessories")).toHaveCount(0);
  await expect(store.getByRole("heading", { name: "Everyday essentials" })).toHaveCount(0);
  await store.getByRole("link", { name: "Shop Collection" }).click();
  await expect(store).toHaveURL("/amasfashion/products/kente-top");

  // Another shop is untouched.
  await store.goto("/bolgaweavers");
  await expect(store.getByRole("heading", { name: "Harmattan sale" })).toHaveCount(0);
});

test("reasons to buy show on a Boutique store, and removing them all hides the strip", async ({
  context,
  page,
}) => {
  // Ama's Fashion uses the Boutique design.
  const store = await context.newPage();
  await store.goto("/amasfashion");
  const strip = store.getByRole("region", { name: "Why shop with Ama's Fashion" });
  await expect(strip.getByRole("listitem")).toHaveCount(3);

  await openEditor(page, "/dashboard/amasfashion/website");
  await page.locator('[name="highlights.0.title"]').fill("Free gift wrapping");
  await saveChanges(page);
  await expect(strip.getByText("Free gift wrapping")).toBeVisible();
  await expect(strip.getByText("Order via WhatsApp")).toHaveCount(0);

  // Each removal moves the next reason up to first place.
  for (let removed = 0; removed < 3; removed += 1) {
    await page.getByRole("button", { name: "Remove reason 1" }).click();
  }
  await saveChanges(page);
  await expect(strip).toHaveCount(0);
});

test("a new picture needs a description before it can be saved", async ({ context, page }) => {
  await openEditor(page, "/dashboard/amasfashion/website");
  await page.locator("input[name=picture]").setInputFiles(samplePictures.cover);
  const description = page.locator("[name=pictureDescription]");
  await expect(description).toHaveValue("");

  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(description).toBeFocused();
  await expect(page.getByText("Describe the picture for people who can't see it.")).toBeVisible();

  await description.fill("A basket and shea butter");
  await saveChanges(page);
  const store = await context.newPage();
  await store.goto("/amasfashion");
  await expect(store.getByRole("img", { name: "A basket and shea butter" })).toHaveAttribute(
    "src",
    savedPicture,
  );
});

test("the other tabs show on their pages and keep each other's changes", async ({
  context,
  page,
}) => {
  const store = await context.newPage();

  await openEditor(page, "/dashboard/amasfashion/website/story");
  await page.locator("[name=story]").fill("One.\n\nTwo.");
  await page.locator("[name=foundedYear]").fill("2015");
  await saveChanges(page);

  await openEditor(page, "/dashboard/amasfashion/website/contact");
  await page.locator("[name=address]").fill("Community 1, Tema");
  await saveChanges(page);

  await openEditor(page, "/dashboard/amasfashion/website/questions");
  await page.getByRole("button", { name: "Add a question" }).click();
  await page.locator('[name$=".question"]').last().fill("Do you wrap gifts?");
  await page.locator('[name$=".answer"]').last().fill("Yes, free of charge.");
  await saveChanges(page);

  await openEditor(page, "/dashboard/amasfashion/website/policies");
  await page.locator('[name="returns.0.text"]').fill("Seven days to change your mind.");
  await saveChanges(page);

  await store.goto("/amasfashion/about");
  await expect(store.getByText("Started in 2015")).toBeVisible();
  await expect(store.getByText("Two.", { exact: true })).toBeVisible();
  await store.goto("/amasfashion/contact");
  await expect(store.getByRole("main").getByText("Community 1, Tema")).toBeVisible();
  await store.goto("/amasfashion/faq");
  await expect(store.getByText("Do you wrap gifts?")).toBeVisible();
  await store.goto("/amasfashion/policies/returns");
  await expect(store.getByText("Seven days to change your mind.")).toBeVisible();
});

test("leaving with unsaved changes asks first, and Cancel puts them back", async ({ page }) => {
  await openEditor(page, "/dashboard/amasfashion/website");
  const heading = page.locator("[name=heading]");
  const before = await heading.inputValue();
  await heading.fill("Not saved");

  page.once("dialog", (dialog) => dialog.dismiss());
  await page.getByRole("link", { name: "Policies", exact: true }).click();
  await expect(page).toHaveURL("/dashboard/amasfashion/website");
  await expect(heading).toHaveValue("Not saved");

  await page.getByRole("button", { name: "Cancel" }).click();
  await expect(heading).toHaveValue(before);
  await page.getByRole("link", { name: "Policies", exact: true }).click();
  await expect(page).toHaveURL("/dashboard/amasfashion/website/policies");
});

test("when the browser can't save, it says so and keeps what was typed", async ({ page }) => {
  await openEditor(page, "/dashboard/amasfashion/website");
  await page.evaluate(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException("Full", "QuotaExceededError");
    };
  });
  await page.locator("[name=heading]").fill("Too much");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText("Your changes couldn't be saved.")).toBeVisible();
  await expect(page.locator("[name=heading]")).toHaveValue("Too much");
  await expect(page.getByRole("button", { name: "Save changes" })).toBeEnabled();
});
