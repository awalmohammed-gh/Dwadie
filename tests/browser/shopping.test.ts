import { expect, test, whatsAppMessage } from "./site-test";

// A shopper's way through the site, up to the WhatsApp message.

test("choose a size, add it and send the order on WhatsApp", async ({ page }) => {
  await page.goto("/amasfashion/products/ankara-dress");
  await expect(page.getByRole("radio", { name: /^XL/ })).toBeDisabled();
  await page.getByRole("radio", { name: "M", exact: true }).check({ force: true });
  await page.getByRole("button", { name: "Increase quantity" }).click();
  await page.getByRole("button", { name: "Add to cart", exact: true }).click();
  await expect(page.getByText("Added 2 x Ankara Dress (M) to your cart.")).toBeVisible();

  await page.getByRole("link", { name: "View cart" }).click();
  await expect(page).toHaveURL("/amasfashion/cart");
  await page
    .getByRole("group", { name: "Quantity of Ankara Dress (M)" })
    .getByRole("button", { name: "Increase quantity" })
    .click();
  await page.getByRole("textbox", { name: "Your name (optional)" }).fill("Kofi");
  await page.getByRole("textbox", { name: "Delivery area (optional)" }).fill("East Legon & Osu");

  expect(await whatsAppMessage(page, /^Send order on WhatsApp/)).toBe(
    "Hello Ama's Fashion! I'd like to order from your store on Dwadie:\n\n" +
      "• 3 x Ankara Dress (M): GH₵744.00\n\n" +
      "Total: GH₵744.00\n\n" +
      "Name: Kofi\nDelivery area: East Legon & Osu\n\n" +
      "Please confirm the items are available, and how I can pay and receive them.",
  );
});

test("the marketplace and the shops share one cart, kept after a reload", async ({ page }) => {
  await page.goto("/marketplace");
  await page.getByRole("button", { name: "Add Adinkra Earrings to bag" }).click();
  await page.goto("/marketplace?q=shea oil");
  await page.getByRole("button", { name: "Add Shea Oil (250ml) to bag" }).click();
  await page.reload();
  await page.getByRole("banner").getByRole("button", { name: "Open shopping bag (2 items)" }).click();

  // One order for each shop, in the bag and on the cart page.
  const bag = page.getByRole("dialog", { name: "Your Shopping Bag" });
  await expect(bag.getByRole("link", { name: "Order from Ama's Fashion on WhatsApp" })).toBeVisible();
  await expect(bag.getByRole("link", { name: "Order from Abena's Naturals on WhatsApp" })).toBeVisible();
  await page.goto("/cart");
  await expect(page.getByRole("heading", { name: "Items from Ama's Fashion" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Items from Abena's Naturals" })).toBeVisible();
  await page.getByRole("link", { name: "Order from Abena's Naturals" }).click();

  await expect(page).toHaveURL("/abenasnaturals/cart");
  const message = await whatsAppMessage(page, /^Send order on WhatsApp/);
  expect(message).toContain("1 x Shea Oil");
  expect(message).not.toContain("Adinkra Earrings");
});

test("a product with sizes can't be added without choosing one", async ({ page }) => {
  await page.goto("/marketplace");
  await page.getByRole("link", { name: "Choose options for Ankara Dress" }).click();
  await expect(page).toHaveURL("/marketplace/amasfashion/ankara-dress");
  await page.goto("/cart");
  await expect(page.getByText("Your cart is empty")).toBeVisible();
});

test("a size chosen on the marketplace is in the shop's own cart", async ({ page }) => {
  await page.goto("/marketplace/amasfashion/ankara-dress");
  await page.getByRole("radio", { name: "M", exact: true }).check({ force: true });
  await page.getByRole("button", { name: "Add to bag", exact: true }).first().click();
  await expect(page.getByText("1 × Ankara Dress (M) added to your bag.")).toBeVisible();
  await page.goto("/amasfashion/cart");
  await expect(page.getByRole("group", { name: "Quantity of Ankara Dress (M)" })).toBeVisible();
});

test("removing items and clearing the cart", async ({ page }) => {
  await page.goto("/marketplace");
  await page.getByRole("button", { name: "Add Adinkra Earrings to bag" }).click();
  await page.goto("/amasfashion/products/kente-top");
  await page.getByRole("button", { name: "Add to cart", exact: true }).click();
  await page.goto("/amasfashion/cart");

  await page.getByRole("button", { name: "Remove Kente Top (S) from your cart" }).click();
  await expect(page.getByText("Subtotal (1 item)")).toBeVisible();
  // The button is gone, so the keyboard moves to the heading, not nowhere.
  await expect(page.getByRole("heading", { name: "Your cart", level: 1 })).toBeFocused();

  await page.getByRole("button", { name: "Clear cart" }).click();
  await expect(page.getByRole("link", { name: /^Send order on WhatsApp/ })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Cart, empty" })).toBeVisible();
});

test("the bag on the homepage", async ({ page }) => {
  await page.goto("/marketplace?q=shea oil");
  await page.getByRole("button", { name: "Add Shea Oil (250ml) to bag" }).click();
  await page.goto("/");
  await page.getByRole("button", { name: "Open shopping bag (1 item)" }).click();
  const bag = page.getByRole("dialog");
  await expect(bag.getByText("Shea Oil (250ml)")).toBeVisible();
  await expect(bag.locator('a[href*="wa.me"]')).toHaveAttribute("href", /Shea%20Oil/);
});

test("ordering from a homepage card on WhatsApp", async ({ page }) => {
  await page.goto("/");
  expect(await whatsAppMessage(page, /^Order Shea Oil .* on WhatsApp$/)).toContain("1 x Shea Oil");
  // Sizes can't be chosen on the card, so the message asks about them.
  expect(await whatsAppMessage(page, /^Order Ankara Dress on WhatsApp$/)).toContain("Ankara Dress");
});

test("choosing a place on the homepage, and going back to all of Ghana", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Deliver to Ghana" }).first().click();
  await page.getByRole("list", { name: "Shopping location" }).getByRole("button", { name: "Kumasi" }).click();
  await expect(page.getByRole("heading", { name: "Shops in Kumasi", level: 1 })).toBeVisible();
  await expect(page.getByRole("link", { name: "Ama's Fashion" })).toHaveCount(0);
  await page.getByRole("button", { name: "Show all of Ghana" }).click();
  await expect(page.getByRole("heading", { name: "Discover your next favourite.", level: 1 })).toBeVisible();
});

test("the green bar moves between a search and a category", async ({ page }) => {
  await page.goto("/");
  const bar = page.getByRole("navigation", { name: "Marketplace categories" });
  await expect(bar.getByText("All Categories")).toHaveCount(0);
  await bar.getByRole("link", { name: "Gadgets & Accessories" }).click();
  await expect(page.getByRole("button", { name: "Add Wireless Earbuds to bag" })).toBeVisible();
  await bar.getByRole("button", { name: "Fashion" }).click();
  await expect(page.getByRole("link", { name: "Choose options for Ankara Dress" })).toBeVisible();
});

test("a product saved with its heart is on the Favorites page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Save Woven Stool to your wishlist" }).click();
  await page.getByRole("banner").getByRole("link", { name: "Favorites" }).click();
  await expect(page).toHaveURL("/favorites");
  await expect(page.getByRole("link", { name: "Woven Stool", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Save Woven Stool to your wishlist" }).click();
  await expect(page.getByText("Tap the heart on a product to save it here.")).toBeVisible();
});

test("the wishlist remembers a product", async ({ page }) => {
  await page.goto("/amasfashion/products/kente-top");
  await page.getByRole("button", { name: "Save Kente Top to your wishlist" }).click();
  await page.goto("/amasfashion/wishlist");
  await expect(page.getByRole("link", { name: "Kente Top", exact: true })).toBeVisible();
});

test("searching a shop, and text that looks like code is only text", async ({ page }) => {
  await page.goto("/amasfashion/search?q=kente");
  await expect(page.getByText("2 products")).toBeVisible();

  const code = "<img src=x onerror=alert(1)>";
  await page.getByRole("searchbox").fill(code);
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await expect(page.getByRole("searchbox")).toHaveValue(code);
  await expect(page.locator('img[src="x"]')).toHaveCount(0);
});

test("filtering the marketplace", async ({ page }) => {
  await page.goto("/marketplace");
  const maximum = page.getByRole("textbox", { name: "Maximum price in cedis" });
  await maximum.fill("30");
  await maximum.press("Enter");
  await page.getByRole("combobox", { name: "Sort by" }).selectOption("Lowest price");
  const list = page.getByRole("list", { name: "All products" });
  await expect(list.getByRole("link", { name: "Ankara Dress" })).toHaveCount(0);
  await expect(list.getByRole("link", { name: "Sobolo Drink (1L)" })).toBeVisible();
});
