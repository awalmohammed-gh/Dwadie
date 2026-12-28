import type { Page } from "@playwright/test";
import { sampleVendorProducts } from "@/lib/products";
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

/** The bar at the bottom of every marketplace page: Home, Categories, Cart,
    Wishlist and Account. */
function bottomBar(page: Page) {
  return page.getByRole("navigation", { name: "Main" });
}

const pages = [
  "/",
  "/marketplace",
  "/marketplace/amasfashion/ankara-dress",
  "/marketplace/hoodhub/classic-low-sneakers",
  "/checkout",
  "/order",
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
  "/amasfashion/checkout?product=ankara-dress&option=M&quantity=1",
  "/bolgaweavers",
  "/bolgaweavers/shop",
  "/bolgaweavers/collections/home-goods",
  "/bolgaweavers/products/woven-basket",
  "/bolgaweavers/checkout?product=woven-basket&quantity=1",
  "/kofissnacks",
  "/kofissnacks/shop",
  "/kofissnacks/collections/staples",
  "/kofissnacks/products/gari-5kg",
  "/kojosgadgets",
  "/kojosgadgets/shop",
  "/kojosgadgets/collections/computers?view=list",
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
  "/kojosgadgets/order",
  "/dashboard/amasfashion",
  "/dashboard/amasfashion/products",
  "/dashboard/amasfashion/products/new",
  "/dashboard/amasfashion/categories",
  "/dashboard/amasfashion/analytics",
  "/dashboard/amasfashion/subscription",
  "/dashboard/amasfashion/website",
  "/dashboard/amasfashion/website/sections",
  "/dashboard/amasfashion/website/policies",
  "/dashboard/amasfashion/settings",
  "/dashboard/amasfashion/settings/branding",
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
  await openEditor(page, "/dashboard/amasfashion/settings/branding");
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
  const stores = page.getByRole("region", { name: "Featured Stores" });
  await stores.scrollIntoViewIfNeeded();
  const cards = stores.getByRole("article");
  await expect(cards).toHaveCount(10);

  // The next store peeks in, and nothing moves by itself.
  const row = stores.getByRole("list").first();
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

test("a Fresh shop's basket is a bar at the bottom, and its filters a button", async ({ page }) => {
  await page.goto("/kofissnacks/shop");
  const bar = page.getByRole("button", { name: /^Your basket/ });
  await expect(page.getByRole("button", { name: "Add to Cart, Gari (5kg)" })).toBeVisible();
  await expect(bar).toHaveCount(0);

  await page.getByRole("button", { name: "Add to Cart, Gari (5kg)" }).click();
  await page.getByRole("button", { name: "Increase quantity of Gari (5kg)" }).click();
  await expect(bar).toHaveAccessibleName("Your basket, 2 items, GH₵150.00");
  await expect(bar).toBeInViewport({ ratio: 1 });

  await bar.click();
  const basket = page.getByRole("dialog", { name: "Your basket" });
  await basket.getByRole("button", { name: "Decrease quantity" }).click();
  await expect(basket.getByText("GH₵75.00")).toHaveCount(2);
  await expect(basket.getByRole("link", { name: "Checkout" })).toBeInViewport({ ratio: 0.95 });
  await page.keyboard.press("Escape");
  await expect(basket).toBeHidden();

  await page.getByRole("button", { name: /^Filters/ }).click();
  const filters = page.getByRole("dialog", { name: /^Filter/ });
  await expect(filters.getByRole("region", { name: "Categories" })).toBeVisible();
  await expect(filters.getByRole("region", { name: "Price" })).toBeVisible();
});

test("a Boutique store's checkout keeps the total and the button in view", async ({ page }) => {
  await page.goto("/amasfashion/checkout?product=ankara-dress&option=M&quantity=1");
  await expect(page.getByRole("region", { name: "Your order" })).toContainText("Ankara Dress");

  // From the first box to the last one.
  const sendButton = page.getByRole("button", { name: "Send order via WhatsApp" });
  for (const box of ["Full name", /A note for the shop/]) {
    await page.getByRole("textbox", { name: box }).focus();
    await expect(sendButton).toBeInViewport({ ratio: 1 });
    await expect(page.getByText("GH₵248.00").last()).toBeInViewport({ ratio: 1 });
  }
});

test("an Artisan store's checkout keeps the total and the button in view", async ({ page }) => {
  await page.goto("/bolgaweavers/checkout?product=woven-basket&quantity=1");
  await page.getByText("It's a gift").click();

  // From the first box to the last one, with the gift boxes open.
  const sendButton = page.getByRole("button", { name: "Send order via WhatsApp" });
  for (const box of ["Their name", "Full name", /A note for the shop/]) {
    await page.getByRole("textbox", { name: box }).focus();
    await expect(sendButton).toBeInViewport({ ratio: 1 });
    await expect(page.getByText("GH₵185.00").last()).toBeInViewport({ ratio: 1 });
  }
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

test("a large total leaves room for Confirm order on the smallest phones", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/checkout/kojosgadgets?product=everyday-work-laptop&quantity=9");
  await expect(page.getByRole("button", { name: "Confirm order" })).toBeInViewport({ ratio: 1 });
  const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(pageWidth).toBeLessThanOrEqual(320);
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

test("a large total in a Tech store's cart keeps clear of the buttons beside it", async ({ page }) => {
  await page.goto("/kojosgadgets/products/everyday-work-laptop");
  await page.getByRole("button", { name: "Add to cart", exact: true }).click();
  await page.getByRole("link", { name: "View cart" }).click();
  const items = page.getByRole("region", { name: "In your cart" });
  const total = await items.getByText("GH₵4,200.00", { exact: true }).boundingBox();
  const remove = await items.getByRole("button", { name: /^Remove/ }).boundingBox();
  if (total === null || remove === null) {
    throw new Error("The item's total or its remove button is missing.");
  }
  expect(total.x).toBeGreaterThanOrEqual(remove.x + remove.width);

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

test("an Artisan shop's materials are behind the Filters button", async ({ page }) => {
  await page.goto("/bolgaweavers/shop");
  const clay = page.getByRole("button", { name: "Clay", exact: true });
  await expect(clay.filter({ visible: true })).toHaveCount(0);

  await page.getByRole("button", { name: /^Filters/ }).click();
  const sheet = page.getByRole("dialog", { name: "Filters" });
  await sheet.getByRole("button", { name: "Clay", exact: true }).click();
  await sheet.getByRole("button", { name: "Show 1 product" }).click();
  await expect(sheet).toBeHidden();
  await expect(page).toHaveURL("/bolgaweavers/shop?material=Clay");
  await expect(page.getByRole("main").getByRole("article")).toHaveCount(1);
});

test("a Tech shop's filters open from the bottom", async ({ page }) => {
  await page.goto("/kojosgadgets/shop");
  await page.getByRole("button", { name: /^Filters/ }).click();
  const sheet = page.getByRole("dialog", { name: "Filters" });
  await sheet.getByRole("checkbox", { name: "256 GB" }).check();
  await sheet.getByRole("checkbox", { name: "New", exact: true }).check();
  await sheet.getByRole("button", { name: "Show 1 product" }).click();
  await expect(sheet).toBeHidden();
  const products = page.getByRole("list", { name: "Kojo's Gadgets products" });
  await expect(products.getByRole("article")).toHaveCount(1);
  await page.getByRole("button", { name: "Remove Storage: 256 GB" }).click();
  await expect(products.getByRole("article")).not.toHaveCount(1);
});

test("a Tech shop compares two products at a time, and slides to the third", async ({ page }) => {
  await page.goto("/kojosgadgets/shop");
  for (const name of ["Laptop (14-inch)", "Laptop (15.6-inch)", "Smartwatch"]) {
    await page.getByRole("checkbox", { name: `Compare ${name}` }).check();
  }
  const bar = page.getByRole("region", { name: "Compare products" });
  await bar.getByRole("button", { name: "Compare", exact: true }).tap();
  const compared = page.getByRole("dialog", { name: "Compare products" });
  const names = compared.getByRole("columnheader").getByRole("link");
  await expect(names.nth(0)).toBeInViewport({ ratio: 1 });
  await expect(names.nth(1)).toBeInViewport({ ratio: 1 });
  await expect(names.nth(2)).not.toBeInViewport({ ratio: 1 });
  await names.nth(2).scrollIntoViewIfNeeded();
  await expect(names.nth(2)).toBeInViewport({ ratio: 1 });
  // The names of the details stay beside the products.
  await expect(compared.getByRole("rowheader", { name: "Price" })).toBeInViewport({ ratio: 1 });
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
  await page.getByRole("button", { name: "Add to bag", exact: true }).click();
  await expect(page.getByText("Added 6 x Ankara Dress (M) to your bag.")).toBeVisible();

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
  const openCart = bottomBar(page).getByRole("button", { name: "Cart, 1 item" });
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
  // Only the list scrolls, never the drawer around it.
  await page.setViewportSize({ width: 320, height: 480 });
  const isTooTall = await cartWindow.evaluate((element) => element.scrollHeight > element.clientHeight);
  expect(isTooTall).toBe(false);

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
  await bottomBar(page).getByRole("button", { name: "Cart, 2 items" }).click();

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
  await bottomBar(page).getByRole("button", { name: "Cart, 1 item" }).click();
  const cartWindow = page.getByRole("dialog", { name: "Your cart" });
  await expect(cartWindow).toBeVisible();

  // A tablet turned on its side: the window closes, and "Cart" is a link.
  const phoneScreen = page.viewportSize()!;
  await page.setViewportSize({ width: 1180, height: 820 });
  await expect(cartWindow).toBeHidden();
  await expect(page.getByRole("banner").getByRole("link", { name: "Cart, 1 item" })).toHaveAttribute("href", "/cart");

  await page.setViewportSize(phoneScreen);
  await bottomBar(page).getByRole("button", { name: "Cart, 1 item" }).click();
  await cartWindow.getByRole("link", { name: "Checkout" }).click();
  await expect(page).toHaveURL("/checkout");
  await expect(cartWindow).toBeHidden();
});

test("the bar at the bottom of the screen leads around the marketplace", async ({ page }) => {
  await page.goto("/");
  const bar = bottomBar(page);
  await expect(bar.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");

  // The header keeps the logo, help and the search. The rest is in the bar.
  const header = page.getByRole("banner");
  await expect(header.getByRole("link", { name: "Dwadie" })).toBeVisible();
  await expect(header.getByRole("searchbox", { name: "Search marketplace" })).toBeVisible();
  await expect(header.getByRole("button", { name: "Deliver to Ghana" })).toHaveCount(0);
  await expect(header.getByRole("button", { name: "All Categories" })).toHaveCount(0);
  await expect(header.getByRole("link", { name: "Favorites" })).toHaveCount(0);
  await expect(header.getByRole("button", { name: /^Cart/ })).toHaveCount(0);

  // Categories opens the sheet, and closes on the button it came from.
  const openCategories = bar.getByRole("button", { name: "Categories" });
  await openCategories.click();
  const sheet = page.getByRole("dialog", { name: "Shop by category" });
  await expect(sheet.getByRole("list", { name: "All categories" }).getByRole("listitem")).toHaveCount(8);
  await sheet.getByRole("button", { name: "Close" }).click();
  await expect(sheet).toBeHidden();
  await expect(openCategories).toBeFocused();

  // A link to a part of the homepage goes there, clear of the header.
  await openCategories.click();
  await sheet.getByRole("link", { name: "New Arrivals" }).click();
  await expect(sheet).toBeHidden();
  await expect(page.getByRole("heading", { name: "New Arrivals" })).toBeInViewport();

  await openCategories.click();
  await sheet.getByRole("button", { name: "Beauty" }).click();
  await expect(page).toHaveURL("/marketplace?category=Beauty");
  await expect(sheet).toBeHidden();
  await openCategories.click();
  await expect(sheet.getByRole("button", { name: "Beauty" })).toHaveAttribute("aria-pressed", "true");
  await sheet.getByRole("button", { name: "Close" }).click();

  await bar.getByRole("link", { name: "Wishlist" }).click();
  await expect(page).toHaveURL("/favorites");
  await expect(bar.getByRole("link", { name: "Wishlist" })).toHaveAttribute("aria-current", "page");
  await bar.getByRole("link", { name: "Account" }).click();
  await expect(page).toHaveURL("/sign-in");
});

test("the header and the bottom bar stay on the screen while pages change", async ({ page }) => {
  await page.goto("/");
  const bar = bottomBar(page);
  await expect(bar).toBeVisible();

  // Looks at every frame, and counts those without the bar in its place.
  await page.evaluate(() => {
    const counts = { frames: 0, withoutBar: 0 };
    Object.assign(window, { counts });
    function look() {
      const bars = [...document.querySelectorAll('nav[aria-label="Main"]')];
      const isInPlace = bars.some((element) => {
        const box = element.getBoundingClientRect();
        return box.height > 0 && Math.abs(box.bottom - window.innerHeight) < 1;
      });
      counts.frames += 1;
      if (!isInPlace) {
        counts.withoutBar += 1;
      }
      requestAnimationFrame(look);
    }
    look();
  });

  await bar.getByRole("link", { name: "Wishlist" }).click();
  await expect(page).toHaveURL("/favorites");
  await bar.getByRole("button", { name: "Categories" }).click();
  await page.getByRole("dialog", { name: "Shop by category" }).getByRole("button", { name: "Fashion" }).click();
  await expect(page).toHaveURL("/marketplace?category=Fashion");
  await page.getByRole("link", { name: "Choose options for Ankara Dress" }).click();
  await expect(page).toHaveURL("/marketplace/amasfashion/ankara-dress");
  await bar.getByRole("link", { name: "Account" }).click();
  await expect(page).toHaveURL("/sign-in");
  await expect(bar.getByRole("link", { name: "Account" })).toHaveAttribute("aria-current", "page");
  await bar.getByRole("link", { name: "Home" }).click();
  await expect(page).toHaveURL("/");

  const counts = await page.evaluate(
    () => (window as unknown as { counts: { frames: number; withoutBar: number } }).counts,
  );
  expect(counts.frames).toBeGreaterThan(10);
  expect(counts.withoutBar).toBe(0);

  // The place the shopper is already in goes back to its top.
  await page.getByRole("heading", { name: "New Arrivals" }).scrollIntoViewIfNeeded();
  await bar.getByRole("link", { name: "Home" }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("a phone can put Dwadie on its home screen", async ({ page, request }) => {
  await page.goto("/");
  const address = await page.locator('link[rel="manifest"]').getAttribute("href");
  const app = await (await request.get(address!)).json();
  expect(app).toMatchObject({ name: "Dwadie", start_url: "/", display: "standalone" });
  for (const { src } of app.icons) {
    const icon = await request.get(src);
    expect(icon.ok(), src).toBe(true);
    expect(icon.headers()["content-type"]).toBe("image/png");
  }
});

test("the bottom bar never covers the end of a page or the buying bar", async ({ page }) => {
  await page.goto("/marketplace/hoodhub/classic-low-sneakers");
  const bar = bottomBar(page);
  const buyingBar = page.getByRole("region", { name: "Buy this product" });
  await expect(async () => {
    const barTop = (await bar.boundingBox())!.y;
    const buyingBox = (await buyingBar.boundingBox())!;
    expect(Math.abs(buyingBox.y + buyingBox.height - barTop)).toBeLessThanOrEqual(1);
  }).toPass();

  // Scrolled to the end, the footer's last line is above both bars.
  const lastLine = page.getByRole("contentinfo").getByText(/All rights reserved/);
  await expect(async () => {
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    const line = (await lastLine.boundingBox())!;
    expect(line.y + line.height).toBeLessThan((await buyingBar.boundingBox())!.y);
  }).toPass();

  // Tablets have the header's own icons in place of the bar.
  await page.setViewportSize({ width: 820, height: 1180 });
  await expect(bar).toHaveCount(0);
  await expect(page.getByRole("banner").getByRole("button", { name: "Cart, empty" })).toBeVisible();
});

test("the homepage banner is a row of cards that follows the finger", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  const banner = page.getByRole("group", { name: "Highlights" });
  const card = banner.locator("[aria-roledescription=slide]:not([inert])");
  const finger = await page.context().newCDPSession(page);

  /** Moves a finger over the card's button, and lifts it. Gives back how far
      from its place the card was at most, up to the end of the movement. */
  async function swipe(distance: number, upwards = 0) {
    // The card glides to its place first: 20px from the screen's edge.
    const place = 20;
    await expect.poll(async () => Math.round((await card.boundingBox())!.x)).toBe(place);
    let furthest = 0;
    const button = (await card.getByRole("link").boundingBox())!;
    const start = { x: page.viewportSize()!.width / 2 - distance / 2, y: button.y + button.height / 2 };
    await finger.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [start] });
    for (let step = 1; step <= 5; step++) {
      const point = { x: start.x + (distance * step) / 5, y: start.y - (upwards * step) / 5 };
      await finger.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [point] });
      furthest = Math.max(furthest, Math.abs((await card.boundingBox())!.x - place));
    }
    await finger.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    return furthest;
  }

  // The next card's edge shows beside this one. There are no arrows.
  const nextCard = banner.locator("[aria-roledescription=slide]").nth(1);
  await expect(card).toHaveAccessibleName("1 of 4");
  await expect(nextCard).toBeInViewport();
  await expect(nextCard).not.toBeInViewport({ ratio: 0.1 });
  await expect(banner.getByRole("button", { name: "Next slide" })).toBeHidden();

  await banner.getByRole("button", { name: "Slide 2: Social media promotion" }).click();
  await expect(card).toHaveAccessibleName("2 of 4");
  await swipe(-160);
  await expect(card).toHaveAccessibleName("3 of 4");
  await swipe(160);
  await expect(card).toHaveAccessibleName("2 of 4");
  await expect(page).toHaveURL("/");

  await page.clock.runFor(6000);
  await expect(card).toHaveAccessibleName("3 of 4");

  // Scrolling the page at a slant leaves the card where it is.
  await page.clock.runFor(1000);
  expect(await swipe(60, 120)).toBeLessThan(1);
  await expect(card).toHaveAccessibleName("3 of 4");
});

test("how buying works is one row to swipe on phones", async ({ page }) => {
  await page.goto("/");
  const points = page.getByRole("list", { name: "How buying works" }).getByRole("listitem");
  await expect(points).toHaveCount(4);
  await points.first().scrollIntoViewIfNeeded();
  const tops = await points.evaluateAll((items) => items.map((item) => item.getBoundingClientRect().top));
  expect(new Set(tops).size).toBe(1);

  await expect(points.last()).not.toBeInViewport({ ratio: 0.9 });
  await points.last().scrollIntoViewIfNeeded();
  await expect(points.last()).toBeInViewport({ ratio: 1 });
});

test("links and buttons on a Boutique homepage are big enough to press", async ({ page }) => {
  await page.goto("/amasfashion");
  // A small one has a larger invisible area round it (before:). A product's
  // name opens its page from anywhere on the card.
  const tooSmall = await page.evaluate(() => {
    const found: string[] = [];
    for (const element of document.querySelectorAll("header a, header button, main a, main button, footer a")) {
      const { width, height } = element.getBoundingClientRect();
      const before = getComputedStyle(element, "::before");
      const extra = before.position === "absolute" ? -2 * Number.parseFloat(before.top) : 0;
      const isCardName = element.closest("h3") !== null;
      if (width > 0 && !isCardName && height + extra < 44) {
        found.push(`${element.textContent}: ${height + extra}px`);
      }
    }
    return found;
  });
  expect(tooSmall).toEqual([]);
});

test("the product list is a list on phones, with its actions in reach", async ({ page }) => {
  await page.goto("/dashboard/amasfashion/products");
  const list = page.getByRole("list", { name: "Your products" });
  await expect(list.getByRole("listitem")).toHaveCount(sampleVendorProducts.length);
  await expect(page.getByRole("table")).toBeHidden();

  await list.getByRole("checkbox", { name: "Select Ankara Dress" }).check();
  const chosen = page.getByRole("group", { name: "Chosen products" });
  await expect(chosen.getByRole("button", { name: "Delete" })).toBeInViewport({ ratio: 1 });
  await chosen.getByRole("button", { name: "Unpublish" }).click();
  await expect(page.getByText("“Ankara Dress” is unpublished.")).toBeInViewport({ ratio: 1 });
  await expect(list.getByRole("listitem").first()).toContainText("Draft");
});

test("the dashboard shows the vendor's store, and Dwadie's name in small", async ({ page }) => {
  for (const address of ["/dashboard/amasfashion", "/dashboard/amasfashion/website", "/dashboard/amasfashion/settings"]) {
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
