import type { Page } from "@playwright/test";
import {
  choose,
  expect,
  notFoundHeading,
  openEditor,
  samplePictures,
  saveChanges,
  test,
} from "./site-test";

// The site on a phone. A page wider than the screen slides sideways under
// the thumb, the most common way a page breaks on a phone.

const pages = [
  "/",
  "/marketplace",
  "/marketplace/amasfashion/ankara-dress",
  "/marketplace/hoodhub/classic-low-sneakers",
  "/checkout",
  "/checkout/hoodhub?product=classic-low-sneakers&option=White/Burgundy / 42&quantity=1",
  "/favorites",
  "/start-selling",
  "/sign-in",
  "/sign-up",
  "/onboarding",
  "/cart",
  "/help",
  "/amasfashion",
  "/amasfashion/shop",
  "/amasfashion/products/ankara-dress",
  "/amasfashion/about",
  "/amasfashion/cart",
  "/kojosgadgets",
  "/kojosgadgets/shop",
  "/kojosgadgets/products/wireless-earbuds",
  "/abenasnaturals",
  "/abenasnaturals/shop",
  "/abenasnaturals/products/shea-butter",
  "/abenasnaturals/concerns/dry-skin",
  "/abenasnaturals/cart",
  "/abenasnaturals/checkout?product=shea-butter&quantity=1",
  "/scentatelier",
  "/scentatelier/shop",
  "/scentatelier/products/bloom-atelier",
  "/scentatelier/cart",
  "/scentatelier/checkout?product=rose-elixir&quantity=1",
  "/scentatelier/order",
  "/dashboard",
  "/dashboard/products",
  "/dashboard/products/new",
  "/dashboard/categories",
  "/dashboard/analytics",
  "/dashboard/subscription",
  "/dashboard/website",
  "/dashboard/website/policies",
  "/dashboard/settings",
  "/dashboard/settings/branding",
  "/admin",
  "/admin/businesses",
  "/admin/subscriptions",
  "/admin/plans",
];

for (const address of pages) {
  test(`${address} fits the screen`, async ({ page }) => {
    await page.goto(address);
    const heading = page.getByRole("heading", { level: 1 }).first();
    await expect(heading).toBeAttached();
    await expect(heading).not.toHaveText(notFoundHeading);
    const { pageWidth, screenWidth } = await page.evaluate(() => ({
      pageWidth: document.documentElement.scrollWidth,
      screenWidth: document.documentElement.clientWidth,
    }));
    expect(pageWidth).toBeLessThanOrEqual(screenWidth);
  });
}

/** Whether part of the shop's name at the top of its page is cut off. */
async function isNameCut(page: Page, storeSlug: string): Promise<boolean> {
  const homeLink = page.locator(`header a[href="/${storeSlug}"]:visible`).first();
  await expect(homeLink).toBeInViewport();
  return homeLink.evaluate((link) =>
    [link, ...link.querySelectorAll("span")].some(
      (element) =>
        getComputedStyle(element).overflow === "hidden" &&
        (element.scrollWidth > element.clientWidth + 1 ||
          element.scrollHeight > element.clientHeight + 2),
    ),
  );
}

// One store of each design.
const oneOfEachDesign = [
  "amasfashion",
  "kojosgadgets",
  "abenasnaturals",
  "amaskitchen",
  "bolgaweavers",
  "scentatelier",
];
for (const slug of oneOfEachDesign) {
  test(`the whole name of /${slug} shows at the top`, async ({ page }) => {
    await page.goto(`/${slug}`);
    expect(await isNameCut(page, slug)).toBe(false);
  });
}

test("the shop's whole name shows beside its logo", async ({ context, page }) => {
  await openEditor(page, "/dashboard/settings/branding");
  await page.locator("input[name=logo]").setInputFiles(samplePictures.logo);
  await expect(page.getByText("New logo not saved yet.")).toBeVisible();
  await saveChanges(page);

  const store = await context.newPage();
  await store.goto("/amasfashion");
  await expect(store.locator("header img")).toBeVisible();
  expect(await isNameCut(store, "amasfashion")).toBe(false);
});

test("the shop's menu opens and leads to its pages", async ({ page }) => {
  await page.goto("/amasfashion");
  await page.locator("header").getByRole("button", { name: /menu/i }).click();
  await page.getByRole("dialog").getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL("/amasfashion/about");
});

test("the menu of a shop with several kinds opens one kind at a time", async ({ page }) => {
  await page.goto("/bolgaweavers");
  await page.locator("header").getByRole("button", { name: /menu/i }).click();
  const menu = page.getByRole("dialog");
  const homeGoods = menu.getByRole("link", { name: "Home Goods" });
  await expect(homeGoods).toBeHidden();
  await menu.getByText("Home & Living", { exact: true }).click();
  await homeGoods.click();
  await expect(page).toHaveURL("/bolgaweavers/collections/home-goods");
});

test("a long cart total fits the screen", async ({ page }) => {
  await page.goto("/amasfashion/products/ankara-dress");
  await choose(page.getByRole("radio", { name: "M", exact: true }));
  const increaseButton = page.getByRole("button", { name: "Increase quantity" });
  for (let clicks = 0; clicks < 5; clicks += 1) {
    await increaseButton.click();
  }
  await page.getByRole("button", { name: "Add to cart", exact: true }).click();
  await expect(page.getByText("Added 6 x Ankara Dress (M) to your cart.")).toBeVisible();

  for (const address of ["/amasfashion/cart", "/cart"]) {
    await page.goto(address);
    await expect(page.getByText("GH₵1,488.00").first()).toBeVisible();
    const isTooWide = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(isTooWide).toBe(false);
  }
});

test("the bar at the bottom of a product page leads to the checkout", async ({ page }) => {
  await page.goto("/marketplace/hoodhub/classic-low-sneakers");
  const bar = page.getByRole("region", { name: "Buy this product" });
  await expect(bar).toBeInViewport();
  await bar.getByRole("button", { name: "Add to bag" }).click();
  await expect(bar.getByRole("button", { name: "Added" })).toBeVisible();
  await bar.getByRole("link", { name: "Buy now" }).click();
  await expect(page).toHaveURL(/\/checkout\/hoodhub\?product=classic-low-sneakers/);
  await expect(page.getByRole("heading", { name: "Checkout", level: 1 })).toBeVisible();
});

test("the cart window fits a phone, with its buttons in reach", async ({ page }) => {
  await page.goto("/marketplace");
  await page.getByRole("button", { name: "Add Adinkra Earrings to bag" }).click();
  await page.getByRole("banner").getByRole("button", { name: "Open your cart (1 item)" }).click();
  const cartWindow = page.getByRole("dialog", { name: "Your cart" });
  await expect(cartWindow.getByRole("link", { name: "View full cart" })).toBeInViewport({ ratio: 1 });
  await expect(cartWindow.getByRole("link", { name: "Check out" })).toBeInViewport({ ratio: 1 });
  const isTooWide = await cartWindow.evaluate((element) => element.scrollWidth > element.clientWidth);
  expect(isTooWide).toBe(false);
});

test("the product list is a list on phones, with its actions in reach", async ({ page }) => {
  await page.goto("/dashboard/products");
  const list = page.getByRole("list", { name: "Your products" });
  await expect(list.getByRole("listitem")).toHaveCount(7);
  await expect(page.getByRole("table")).toBeHidden();

  await list.getByRole("checkbox", { name: "Select Ankara Dress" }).check();
  const chosen = page.getByRole("group", { name: "Chosen products" });
  await expect(chosen.getByRole("button", { name: "Delete" })).toBeInViewport({ ratio: 1 });
  await chosen.getByRole("button", { name: "Unpublish" }).click();
  await expect(page.getByText("“Ankara Dress” is unpublished.")).toBeInViewport({ ratio: 1 });
  await expect(list.getByRole("listitem").first()).toContainText("Draft");
});

test("the dashboard shows the vendor's store, and Dwadie's name in small", async ({ page }) => {
  for (const address of ["/dashboard", "/dashboard/website", "/dashboard/settings"]) {
    await page.goto(address);
    const header = page.getByRole("banner");
    await expect(header.getByRole("link", { name: "Ama's Fashion dashboard" })).toBeInViewport();
    await expect(header.getByRole("link", { name: "Dwadie home" })).toHaveCount(0);
  }
  // Settings has it at the end of the page, and the menu at the bottom.
  await expect(page.getByRole("main").getByRole("link", { name: "Powered by Dwadie" })).toBeVisible();
  await page.getByRole("banner").getByRole("button", { name: /menu/i }).click();
  await expect(
    page.getByRole("dialog").getByRole("link", { name: "Powered by Dwadie" }),
  ).toHaveAttribute("href", "/");
});
