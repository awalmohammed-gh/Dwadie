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

test("the featured stores slide to the next one, only when the customer slides them", async ({ page }) => {
  await page.goto("/");
  const stores = page.getByRole("region", { name: "Featured Brand Stores" });
  await stores.scrollIntoViewIfNeeded();
  const cards = stores.getByRole("article");
  await expect(cards).toHaveCount(10);

  // The next store peeks in, and nothing moves by itself.
  const row = stores.getByRole("list");
  await expect(cards.nth(1)).toBeInViewport();
  await page.waitForTimeout(3000);
  expect(await row.evaluate((list) => list.scrollLeft)).toBe(0);

  await row.evaluate((list) => list.scrollBy({ left: list.clientWidth }));
  await expect(cards.nth(1)).toBeInViewport({ ratio: 0.9 });
  await expect(cards.nth(0)).not.toBeInViewport({ ratio: 0.1 });
});

test("a Fresh store's checkout keeps the total and the button in view", async ({ page }) => {
  await page.goto("/kofissnacks/shop");
  for (const product of ["Fresh Vine Tomatoes (1kg)", "Gari (5kg)", "Plantain Chips"]) {
    await page.getByRole("button", { name: `Add to Cart, ${product}` }).click();
  }
  await page.goto("/kofissnacks/checkout");

  const sendButton = page.getByRole("button", { name: "Send order via WhatsApp" });
  await expect(sendButton).toHaveCount(1);
  await expect(sendButton).toBeInViewport({ ratio: 1 });
  await page.getByRole("textbox", { name: "Full name" }).scrollIntoViewIfNeeded();
  await expect(sendButton).toBeInViewport({ ratio: 1 });

  const widerThanScreen = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(widerThanScreen).toBeLessThanOrEqual(0);
});

test("the marketplace's checkout keeps the total and the button in view", async ({ page }) => {
  await page.goto("/checkout/hoodhub?product=classic-low-sneakers&option=White/Burgundy / 42&quantity=1");
  const confirmButton = page.getByRole("button", { name: "Confirm order" });
  await expect(confirmButton).toBeInViewport({ ratio: 1 });

  // It shows what is missing, and stays there at the end of the page.
  await confirmButton.click();
  await expect(page.getByRole("textbox", { name: "Full name" })).toBeFocused();
  const goBack = page.getByRole("link", { name: "Go back and continue shopping" });
  await goBack.scrollIntoViewIfNeeded();
  await expect(goBack).toBeInViewport({ ratio: 1 });
  await expect(confirmButton).toBeInViewport({ ratio: 1 });
});

test("a Tech store's checkout shows the total, and the order when it is tapped", async ({ page }) => {
  await page.goto("/kojosgadgets/checkout?product=wireless-earbuds&quantity=2");
  const orderBar = page.getByRole("button", { name: /^Your order, 2 items/ });
  await expect(orderBar).toBeInViewport({ ratio: 1 });
  await expect(orderBar).toContainText("GH₵700.00");
  const order = page.getByRole("region", { name: "Your order" });
  await expect(order.getByText("Wireless Earbuds")).toBeHidden();
  await orderBar.click();
  await expect(order.getByText("Wireless Earbuds")).toBeVisible();

  const widerThanScreen = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(widerThanScreen).toBeLessThanOrEqual(0);
});

test("the marketplace's filters open from the bottom and count what they show", async ({ page }) => {
  await page.goto("/marketplace");
  await page.getByRole("button", { name: "Filters", exact: true }).click();
  const filters = page.getByRole("dialog", { name: "Filters" });
  await filters.getByRole("radio", { name: /^Eastern Region,/ }).check();
  await filters.getByRole("button", { name: "Show 1 product" }).click();
  await expect(filters).toBeHidden();
  await expect(page.getByRole("list", { name: "All products" }).getByRole("listitem")).toHaveCount(1);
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
  await bar.getByRole("button", { name: "Add to cart" }).click();
  await expect(bar.getByRole("button", { name: "Added" })).toBeVisible();
  await bar.getByRole("link", { name: "Buy now" }).click();
  await expect(page).toHaveURL(/\/checkout\/hoodhub\?product=classic-low-sneakers/);
  await expect(page.getByRole("heading", { name: "Place your order", level: 1 })).toBeVisible();
});

test("the cart fills a phone's screen, with its buttons in reach", async ({ page }) => {
  await page.goto("/marketplace");
  await page.getByRole("button", { name: "Add Adinkra Earrings to cart" }).click();
  const openCart = page.getByRole("banner").getByRole("button", { name: "Cart, 1 item" });
  await openCart.click();
  const cartWindow = page.getByRole("dialog", { name: "Your cart" });
  // Read until the sliding is over.
  await expect(async () => {
    const box = await cartWindow.boundingBox();
    const screen = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      height: window.innerHeight,
    }));
    expect(box).toEqual({ x: 0, y: 0, ...screen });
  }).toPass();
  await expect(cartWindow.getByRole("link", { name: "View full cart" })).toBeInViewport({ ratio: 1 });
  await expect(cartWindow.getByRole("link", { name: "Checkout" })).toBeInViewport({ ratio: 1 });
  const isTooWide = await cartWindow.evaluate((element) => element.scrollWidth > element.clientWidth);
  expect(isTooWide).toBe(false);

  await cartWindow.getByRole("button", { name: "Close" }).click();
  await expect(cartWindow).toBeHidden();
  await expect(openCart).toBeFocused();

  // "Keep shopping" closes it too, on the page the shopper was on.
  await openCart.click();
  await cartWindow.getByRole("button", { name: "Keep shopping" }).click();
  await expect(cartWindow).toBeHidden();
  await expect(page).toHaveURL("/marketplace");
});

test("changing the items in the phone's cart", async ({ page }) => {
  await page.goto("/marketplace");
  await page.getByRole("button", { name: "Add Adinkra Earrings to cart" }).click();
  await page.goto("/marketplace?q=shea oil");
  await page.getByRole("button", { name: "Add Shea Oil (250ml) to cart" }).click();
  await page.goto("/");
  await page.getByRole("banner").getByRole("button", { name: "Cart, 2 items" }).click();

  // One list for both shops. Each item names its vendor.
  const cartWindow = page.getByRole("dialog", { name: "Your cart" });
  await expect(cartWindow.getByText("2 items", { exact: true })).toBeVisible();
  await expect(cartWindow.getByRole("list").getByRole("listitem")).toHaveCount(2);
  await expect(cartWindow.getByText("Your items are from 2 different vendors.")).toBeVisible();
  await expect(cartWindow.getByText("Sold by Ama's Fashion")).toBeVisible();
  await expect(cartWindow.getByText("Sold by Abena's Naturals")).toBeVisible();

  await cartWindow.getByRole("button", { name: "Remove Shea Oil (250ml) from your cart" }).click();
  await cartWindow.getByRole("button", { name: "Increase quantity" }).click();
  await expect(cartWindow.getByText("GH₵280.00").first()).toBeVisible();
  await cartWindow.getByRole("button", { name: "Remove Adinkra Earrings from your cart" }).click();
  await expect(cartWindow.getByText("Your cart is empty")).toBeVisible();
  await expect(cartWindow.getByRole("link", { name: "View full cart" })).toHaveCount(0);
  await expect(cartWindow.getByRole("group", { name: "Cart items" })).toBeFocused();
  await cartWindow.getByRole("link", { name: "Browse products" }).click();
  await expect(cartWindow).toBeHidden();
});

test("the phone's cart leads to the checkout, and closes on wide screens", async ({ page }) => {
  await page.goto("/marketplace");
  await page.getByRole("button", { name: "Add Adinkra Earrings to cart" }).click();
  await page.getByRole("banner").getByRole("button", { name: "Cart, 1 item" }).click();
  const cartWindow = page.getByRole("dialog", { name: "Your cart" });
  await expect(cartWindow).toBeVisible();

  // A tablet turned on its side: the window closes, and "Cart" is a link.
  const phoneScreen = page.viewportSize()!;
  await page.setViewportSize({ width: 1180, height: 820 });
  await expect(cartWindow).toBeHidden();
  await expect(page.getByRole("banner").getByRole("link", { name: "Cart, 1 item" })).toHaveAttribute("href", "/cart");

  await page.setViewportSize(phoneScreen);
  await page.getByRole("banner").getByRole("button", { name: "Cart, 1 item" }).click();
  await cartWindow.getByRole("link", { name: "Checkout" }).click();
  await expect(page).toHaveURL("/checkout");
  await expect(cartWindow).toBeHidden();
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
