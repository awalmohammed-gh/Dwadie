import type { Page } from "@playwright/test";
import { templateSections } from "@/lib/store-sections";
import type { StoreTemplateId } from "@/lib/types";
import { expect, notFoundHeading, openEditor, saveChanges, test } from "./site-test";

// The website editor's Sections page and the homepage's banners (18.9).

/** A shop of each template. */
const shops: Record<StoreTemplateId, string> = {
  tech: "kojosgadgets",
  boutique: "amasfashion",
  fresh: "kofissnacks",
  beauty: "abenasnaturals",
  fragrance: "scentatelier",
  artisan: "bolgaweavers",
};

/** One section's panel on the Sections page. */
function panel(page: Page, title: string) {
  return page.getByRole("region", { name: title, exact: true });
}

/** The parts of a shop's homepage after its opening, which always stays. */
function partsAfterOpening(page: Page) {
  return page
    .getByRole("main")
    .getByRole("region")
    .filter({ visible: true, hasNot: page.getByRole("heading", { level: 1 }) });
}

for (const [templateId, slug] of Object.entries(shops)) {
  test(`${templateId}: every section can be switched off and on again`, async ({
    context,
    page,
  }) => {
    const shop = await context.newPage();
    await shop.goto(`/${slug}`);
    await expect(partsAfterOpening(shop).first()).toBeVisible();
    const partsBefore = await partsAfterOpening(shop).count();

    await openEditor(page, `/dashboard/${slug}/website/sections`);
    // The story and the WhatsApp help are one section with two switches.
    const switches = page.getByRole("switch");
    const count = templateSections[templateId as StoreTemplateId].length + 1;
    await expect(switches).toHaveCount(count);
    for (let index = 0; index < count; index += 1) {
      await switches.nth(index).uncheck();
    }
    await saveChanges(page);

    await expect(partsAfterOpening(shop)).toHaveCount(0);
    await expect(shop.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(shop.getByRole("contentinfo")).toBeVisible();

    for (let index = 0; index < count; index += 1) {
      await switches.nth(index).check();
    }
    await saveChanges(page);
    await expect(partsAfterOpening(shop)).toHaveCount(partsBefore);
  });
}

test("headings and products are the vendor's own, and an empty heading is the template's", async ({
  context,
  page,
}) => {
  const shop = await context.newPage();
  await shop.goto("/kojosgadgets");
  await openEditor(page, "/dashboard/kojosgadgets/website/sections");

  await panel(page, "Deals").getByLabel("Heading (optional)").fill("Weekend offers");
  await panel(page, "Categories").getByLabel("Heading (optional)").fill("Find your gadget");

  // The row shows five, so the others can't be ticked until one is taken out.
  const arrivals = panel(page, "New arrivals");
  await arrivals.getByRole("button", { name: "Choose products" }).click();
  await expect(arrivals.getByRole("checkbox", { name: "Smartwatch" })).toBeDisabled();
  await arrivals.getByRole("checkbox", { name: "Laptop (15.6-inch)" }).uncheck();
  await arrivals.getByRole("checkbox", { name: "Smartwatch" }).check();
  await expect(arrivals.getByText("5 of 5 chosen.")).toBeVisible();
  await saveChanges(page);

  await expect(shop.getByRole("heading", { name: "Weekend offers" })).toBeVisible();
  await expect(shop.getByRole("heading", { name: "Top deals" })).toHaveCount(0);
  await expect(shop.getByRole("heading", { name: "Find your gadget" })).toBeVisible();
  const row = shop.getByRole("region", { name: "New arrivals" }).getByRole("listitem");
  await expect(row).toHaveCount(5);
  await expect(row.last()).toContainText("Smartwatch");

  await panel(page, "Deals").getByLabel("Heading (optional)").fill("");
  await saveChanges(page);
  await expect(shop.getByRole("heading", { name: "Top deals" })).toBeVisible();
});

test("a new group in a Beauty shop has a page of its own", async ({ context, page }) => {
  await openEditor(page, "/dashboard/abenasnaturals/website/sections");
  const groups = panel(page, "Product groups");
  await expect(groups.getByRole("button", { name: "Add a group" })).toBeDisabled();
  await groups.getByRole("button", { name: "Remove group 4" }).click();
  await groups.getByRole("button", { name: "Add a group" }).click();
  await page.locator('[name="groups.3.title"]').fill("Gift ideas");
  await groups.getByRole("button", { name: "Choose products" }).last().click();
  await groups.getByRole("checkbox", { name: "Shea Butter", exact: true }).last().check();
  await saveChanges(page);

  const shop = await context.newPage();
  await shop.goto("/abenasnaturals");
  await shop.getByRole("link", { name: /Gift ideas/ }).click();
  await expect(shop).toHaveURL("/abenasnaturals/concerns/gift-ideas");
  await expect(shop.getByRole("heading", { name: "Gift ideas", level: 1 })).toBeVisible();
  await expect(shop.getByRole("list", { name: "Gift ideas" }).getByRole("listitem")).toHaveCount(1);

  // Renaming it keeps its address, even after a refresh.
  await page.locator('[name="groups.3.title"]').fill("Presents");
  await saveChanges(page);
  await shop.reload();
  await expect(shop.getByRole("heading", { name: "Presents", level: 1 })).toBeVisible();

  await shop.goto("/abenasnaturals/concerns/nothing-here");
  await expect(shop.getByRole("heading", { name: notFoundHeading })).toBeVisible();
});

test("a group in a Fragrance shop is a row under its name", async ({ context, page }) => {
  await openEditor(page, "/dashboard/scentatelier/website/sections");
  const groups = panel(page, "Product groups");
  await expect(groups.getByText("It shows once a group has products.")).toBeVisible();
  await groups.getByRole("button", { name: "Add a group" }).click();

  // A group without a name can't be saved.
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(groups.getByText("Enter a name, or remove this group.")).toBeVisible();
  await groups.getByLabel("Name").fill("Offers");
  await groups.getByRole("button", { name: "Choose products" }).click();
  await groups.getByRole("searchbox", { name: "Find products" }).fill("oud");
  await expect(groups.getByRole("checkbox", { name: "Rose Elixir" })).toHaveCount(0);
  await groups.getByRole("checkbox", { name: /oud/i }).first().check();
  await saveChanges(page);

  const shop = await context.newPage();
  await shop.goto("/scentatelier");
  const row = shop.getByRole("region", { name: "Offers", exact: true });
  await expect(row.getByRole("list").getByRole("listitem").first()).toBeVisible();
});

test("a promotion switched off keeps its words, and both pages agree", async ({
  context,
  page,
}) => {
  const shop = await context.newPage();
  await shop.goto("/amasfashion");
  const banner = shop.getByRole("heading", { name: "Everyday essentials" });
  await expect(banner).toBeVisible();

  await openEditor(page, "/dashboard/amasfashion/website");
  await page.getByRole("switch", { name: "Show a promotion" }).uncheck();
  await saveChanges(page);
  await expect(banner).toHaveCount(0);

  const tabs = page.getByRole("navigation", { name: "Your website" }).filter({ visible: true });
  await tabs.getByRole("link", { name: "Sections" }).click();
  const show = page.getByRole("switch", { name: "Show the promotion" });
  await expect(show).not.toBeChecked();
  await show.check();
  await saveChanges(page);
  await expect(banner).toBeVisible();

  // Next.js kept the Homepage page as it was left.
  await tabs.getByRole("link", { name: "Homepage" }).click();
  await expect(page.getByRole("switch", { name: "Show a promotion" })).toBeChecked();
  await expect(page.locator('[name="promotion.heading"]')).toHaveValue("Everyday essentials");
});

test("a Tech shop writes its small banners and its second promotion", async ({
  context,
  page,
}) => {
  const shop = await context.newPage();
  await shop.goto("/kojosgadgets");
  await openEditor(page, "/dashboard/kojosgadgets/website");

  const first = page.getByRole("group", { name: "First banner" });
  await first.getByLabel("Heading").fill("");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(first.getByText("Enter a heading.")).toBeVisible();
  await first.getByLabel("Heading").fill("Back to school");

  const second = page.getByRole("group", { name: "Second banner", exact: true }).last();
  await second.getByLabel("Heading").fill("Sound for less");
  await saveChanges(page);
  await expect(shop.getByRole("heading", { name: "Back to school" })).toBeVisible();
  await expect(shop.getByRole("heading", { name: "Sound for less" })).toBeVisible();

  await second.getByRole("switch", { name: "Show a second banner beside it" }).uncheck();
  await saveChanges(page);
  await expect(shop.getByRole("heading", { name: "Sound for less" })).toHaveCount(0);
  await expect(shop.getByRole("heading", { name: "Power your productivity." })).toBeVisible();
});

test("a Boutique shop writes its two banners, with words above the headings", async ({
  context,
  page,
}) => {
  const shop = await context.newPage();
  await shop.goto("/amasfashion");
  await openEditor(page, "/dashboard/amasfashion/website");

  await page.locator('[name="promotion.eyebrow"]').fill("For work");
  await page.locator('[name="secondPromotion.heading"]').fill("Wedding guests");
  await saveChanges(page);
  await expect(shop.getByText("For work", { exact: true })).toBeVisible();
  await expect(shop.getByRole("heading", { name: "Wedding guests" })).toBeVisible();

  // Without words above it, the heading stands alone.
  await page.locator('[name="promotion.eyebrow"]').fill("");
  await page.getByRole("switch", { name: "Show a second banner beside it" }).uncheck();
  await saveChanges(page);
  await expect(shop.getByRole("heading", { name: "Wedding guests" })).toHaveCount(0);
  await expect(shop.getByText("For work", { exact: true })).toHaveCount(0);
  await expect(shop.getByRole("heading", { name: "Everyday essentials" })).toBeVisible();
});

test("the offers band waits for a second discount", async ({ page }) => {
  await page.goto("/amasfashion");
  await expect(page.getByRole("region", { name: "Style offers" })).toBeVisible();

  // Hood Hub has one, which its menu still leads to.
  await page.goto("/hoodhub");
  const menu = page.getByRole("navigation", { name: "Hood Hub main navigation" });
  await expect(menu.getByRole("link", { name: "Offers" })).toBeVisible();
  await expect(page.getByRole("region", { name: "Style offers" })).toHaveCount(0);
});

test("only shops with room for them are asked for more banners", async ({ page }) => {
  await openEditor(page, "/dashboard/bolgaweavers/website");
  await expect(page.getByRole("region", { name: "Promotion" })).toBeVisible();
  await expect(page.getByRole("switch", { name: "Show a second banner beside it" })).toHaveCount(0);
  await expect(page.getByRole("region", { name: "Banners beside the opening picture" })).toHaveCount(0);
});
