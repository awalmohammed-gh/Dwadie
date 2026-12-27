import type { Locator, Page } from "@playwright/test";
import { choose, expect, sendCheckout, test, whatsAppMessage } from "./site-test";

// A shopper's way through the site, up to the WhatsApp message.

test("choose a size, add it and send the order on WhatsApp", async ({ page }) => {
  await page.goto("/amasfashion/products/ankara-dress");
  await expect(page.getByRole("radio", { name: /^XL/ })).toBeDisabled();
  await choose(page.getByRole("radio", { name: "M", exact: true }));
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

test("a product page answers questions and leads to more from the shop", async ({ page }) => {
  await page.goto("/amasfashion/products/ankara-dress");
  await expect(page.getByText("Where we deliver")).toBeVisible();
  const returns = page.locator("details", { hasText: "Returns and exchanges" });
  await expect(returns).not.toHaveAttribute("open");
  await returns.locator("summary").click();
  await expect(returns).toHaveAttribute("open");

  // An item with sizes opens its page; any other goes in the cart.
  const more = page.getByRole("region", { name: "More from Ama's Fashion" });
  await more.getByRole("button", { name: /^Add to cart.*Adinkra Earrings/ }).click();
  await expect(page.getByRole("link", { name: /cart.*1 item/i })).toBeVisible();
  await more.getByRole("link", { name: "Choose a size, Kente Top" }).click();
  await expect(page).toHaveURL("/amasfashion/products/kente-top");
});

test("items from two shops are one list, with one checkout, kept after a reload", async ({ page }) => {
  await page.goto("/marketplace");
  await page.getByRole("button", { name: "Add Adinkra Earrings to bag" }).click();
  await page.goto("/marketplace?q=shea oil");
  await page.getByRole("button", { name: "Add Shea Oil (250ml) to bag" }).click();
  await page.reload();
  await page.getByRole("banner").getByRole("button", { name: "Open your cart (2 items)" }).click();

  // One list, not grouped by shop, in the window and on the full page. Each
  // item names its vendor, and a line says there is more than one.
  const cartWindow = page.getByRole("dialog", { name: "Your cart" });
  await expect(cartWindow.getByText("2 items", { exact: true })).toBeVisible();
  await expect(cartWindow.getByRole("list").getByRole("listitem")).toHaveCount(2);
  await expect(cartWindow.getByText("Your items are from 2 different vendors.")).toBeVisible();
  await expect(cartWindow.getByText("Sold by Ama's Fashion")).toBeVisible();
  await expect(cartWindow.getByText("Sold by Abena's Naturals")).toBeVisible();
  await expect(cartWindow.getByRole("link", { name: "Check out" })).toHaveCount(1);
  await cartWindow.getByRole("link", { name: "View full cart" }).click();

  await expect(page).toHaveURL("/cart");
  const items = page.getByRole("region", { name: "Cart items" });
  await expect(items.getByRole("listitem")).toHaveCount(2);
  await expect(items.getByText("Your items are from 2 different vendors.")).toBeVisible();
  await expect(items.getByText("Sold by Abena's Naturals")).toBeVisible();
  await page.getByRole("link", { name: "Check out" }).click();

  await expect(page).toHaveURL("/checkout");
  const order = page.getByRole("region", { name: "Order summary" });
  await expect(order.getByText("Sold by Ama's Fashion")).toBeVisible();
  await expect(order.getByText("Sold by Abena's Naturals")).toBeVisible();
  await page.getByRole("radio", { name: /^Self pickup/ }).check();
  await page.getByRole("textbox", { name: "Full name" }).fill("Kofi");
  await page.getByRole("textbox", { name: "WhatsApp number" }).fill("024 123 4567");
  const message = await sendCheckout(page);
  expect(message).toContain("From Ama's Fashion\n• 1 x Adinkra Earrings");
  expect(message).toContain("From Abena's Naturals\n• 1 x Shea Oil");
  expect(message).toContain("Self pickup");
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
  await choose(page.getByRole("radio", { name: "M", exact: true }));
  await page.getByRole("button", { name: "Add to bag", exact: true }).first().click();
  await expect(page.getByText("1 × Ankara Dress (M) added to your bag.")).toBeVisible();
  await expect(page.getByRole("link", { name: "Checkout" })).toHaveAttribute("href", "/checkout");
  await page.goto("/amasfashion/cart");
  await expect(page.getByRole("group", { name: "Quantity of Ankara Dress (M)" })).toBeVisible();
});

test("a colour and size chosen on the marketplace go into the order and the bag", async ({ page }) => {
  await page.goto("/marketplace/hoodhub/classic-low-sneakers");
  await page.getByRole("group", { name: "Colour" }).getByText("Black/White").click();
  await page.getByRole("group", { name: "EU Shoe Size" }).getByText("42").click();
  await page.getByRole("button", { name: "Increase quantity" }).click();

  // The sale price is the same for every colour and size.
  await expect(page.getByText("Original price GH₵400.00")).toBeVisible();
  await expect(page.getByRole("link", { name: "Buy now" })).toHaveAttribute(
    "href",
    "/checkout/hoodhub?product=classic-low-sneakers&option=Black%2FWhite+%2F+42&quantity=2",
  );

  await page.getByRole("button", { name: "Add to bag", exact: true }).first().click();
  await expect(page.getByText("2 × Classic Leather Sneakers (Black/White / 42) added to your bag.")).toBeVisible();
});

test("Buy now: the checkout asks for what is missing, then writes the order", async ({ page }) => {
  await page.goto("/marketplace/amasfashion/ankara-dress");
  await choose(page.getByRole("radio", { name: "M", exact: true }));
  await page.getByRole("link", { name: "Buy now" }).click();
  await expect(page.getByRole("heading", { name: "Checkout", level: 1 })).toBeVisible();
  const summary = page.getByRole("region", { name: "Order summary" });
  await expect(summary.getByText("Size M")).toBeVisible();

  // Nothing opens until the details are there. The keyboard goes to the first gap.
  await page.getByRole("button", { name: "Send order via WhatsApp" }).click();
  await expect(page.getByRole("textbox", { name: "Full name" })).toBeFocused();
  await expect(page.getByText("Enter your full name.")).toBeVisible();
  await expect(page.getByText("Choose your region.")).toBeVisible();

  await page.getByRole("textbox", { name: "Full name" }).fill("Kwame Mensah");
  await expect(page.getByText("Enter your full name.")).toBeHidden();
  await page.getByRole("textbox", { name: "WhatsApp number" }).fill("54 123 4567");
  await page.getByRole("combobox", { name: "Region" }).selectOption("Greater Accra");
  await page.getByRole("textbox", { name: "City / town" }).fill("Accra");
  await page.getByRole("textbox", { name: "Area or street address" }).fill("Spintex");

  const message = await sendCheckout(page);
  expect(message).toContain("• 1 x Ankara Dress (M): GH₵248.00");
  expect(message).toContain("Name: Kwame Mensah\nWhatsApp: +233 54 123 4567");
  expect(message).toContain("Doorstep delivery to:\nSpintex, Accra, Greater Accra");
  await expect(summary.getByRole("link", { name: "Open WhatsApp" })).toBeVisible();
  await expect(summary.getByRole("button", { name: "Clear cart" })).toHaveCount(0);

  // Buying one thing leaves the bag alone.
  await page.goto("/cart");
  await expect(page.getByText("Your cart is empty")).toBeVisible();
});

test("the cart window is in the middle of the screen, and its items can be changed", async ({ page }) => {
  await page.goto("/marketplace");
  await page.getByRole("button", { name: "Add Adinkra Earrings to bag" }).click();
  const openCart = page.getByRole("banner").getByRole("button", { name: "Open your cart (1 item)" });
  await openCart.click();
  const cartWindow = page.getByRole("dialog", { name: "Your cart" });
  await expect(cartWindow).toBeVisible();

  // The same space on the left as on the right, and above as below. Read
  // until the opening movement is over.
  await expect(async () => {
    const box = await cartWindow.boundingBox();
    const screen = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      height: window.innerHeight,
    }));
    expect(Math.abs(box!.x * 2 + box!.width - screen.width)).toBeLessThan(3);
    expect(Math.abs(box!.y * 2 + box!.height - screen.height)).toBeLessThan(3);
    expect(box!.y).toBeGreaterThan(10);
  }).toPass();

  await cartWindow.getByRole("button", { name: "Increase quantity" }).click();
  await expect(cartWindow.getByText("GH₵280.00").first()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(cartWindow).toBeHidden();

  await page.getByRole("banner").getByRole("button", { name: "Open your cart (2 items)" }).click();
  await cartWindow.getByRole("button", { name: "Remove Adinkra Earrings from your cart" }).click();
  await expect(cartWindow.getByText("Your cart is empty")).toBeVisible();
  await expect(cartWindow.getByRole("link", { name: "View full cart" })).toHaveCount(0);
  await expect(cartWindow.getByRole("group", { name: "Cart items" })).toBeFocused();
  await cartWindow.getByRole("link", { name: "Browse products" }).click();
  await expect(cartWindow).toBeHidden();
});

test("the full cart page: quantities, the summary and clearing", async ({ page }) => {
  await page.goto("/marketplace");
  await page.getByRole("button", { name: "Add Adinkra Earrings to bag" }).click();
  await page.goto("/cart");
  const summary = page.getByRole("region", { name: "Summary" });
  await page.getByRole("button", { name: "Increase quantity" }).click();
  await expect(summary.getByText("GH₵280.00").first()).toBeVisible();
  await expect(summary.getByRole("link", { name: "Check out" })).toBeVisible();
  // One vendor: named on the item, with no line about several.
  await expect(page.getByText("Sold by Ama's Fashion")).toBeVisible();
  await expect(page.getByText(/different vendors/)).toHaveCount(0);

  await page.getByRole("button", { name: "Clear cart" }).click();
  await expect(page.getByText("Your cart is empty")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Your cart", level: 1 })).toBeFocused();
});

test("the cart window leads to the checkout, and closes on the way", async ({ page }) => {
  await page.goto("/marketplace");
  await page.getByRole("button", { name: "Add Adinkra Earrings to bag" }).click();
  await page.getByRole("banner").getByRole("button", { name: "Open your cart (1 item)" }).click();
  await page.getByRole("link", { name: "Check out" }).click();
  await expect(page).toHaveURL("/checkout");
  await expect(page.getByRole("region", { name: "Order summary" }).getByText("Adinkra Earrings")).toBeVisible();
  await page.getByRole("textbox", { name: "Full name" }).fill("Kofi");

  await page.getByRole("link", { name: "Back to cart" }).click();
  await expect(page).toHaveURL("/cart");
  await page.getByRole("button", { name: "Clear cart" }).click();
  // An old address of one shop's checkout leads to the one for everything.
  await page.goto("/checkout/hoodhub");
  await expect(page).toHaveURL("/checkout");
  await expect(page.getByText("Your cart is empty")).toBeVisible();
});

test("after sending: a changed order is not shown as sent, and the cart can be cleared", async ({ page }) => {
  await page.goto("/marketplace");
  await page.getByRole("button", { name: "Add Adinkra Earrings to bag" }).click();
  await page.goto("/checkout");
  await page.getByRole("radio", { name: /^Self pickup/ }).check();
  await page.getByRole("textbox", { name: "Full name" }).fill("Kofi");
  await page.getByRole("textbox", { name: "WhatsApp number" }).fill("024 123 4567");
  await sendCheckout(page);
  const sentNote = page.getByText("Your order is written out in WhatsApp.");
  await expect(sentNote).toBeVisible();

  // One more of the same item: this order has not been sent.
  await page.getByRole("link", { name: "Back to cart" }).click();
  await page.getByRole("region", { name: "Cart items" }).getByRole("button", { name: "Increase quantity" }).click();
  await page.getByRole("link", { name: "Check out" }).click();
  await expect(page.getByRole("region", { name: "Order summary" }).getByText("Qty: 2")).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Full name" })).toHaveValue("Kofi");
  await expect(sentNote).toHaveCount(0);

  expect(await sendCheckout(page)).toContain("2 x Adinkra Earrings");
  await expect(sentNote).toBeVisible();
  await page.getByRole("button", { name: "Clear cart" }).click();
  await expect(page.getByText("Your cart is empty")).toBeVisible();
  await page.goto("/cart");
  await expect(page.getByText("Your cart is empty")).toBeVisible();
});

test("a product's photos, its larger photo and its tabs", async ({ page }) => {
  await page.goto("/marketplace/hoodhub/classic-low-sneakers");
  await page.getByRole("button", { name: "Photo 3 of 4" }).click();
  await expect(page.getByRole("img", { name: "Classic Leather Sneakers, photo 3 of 4" })).toBeVisible();
  await page.getByRole("button", { name: "Next photo" }).click();
  await page.getByRole("button", { name: "Next photo" }).click();
  await expect(page.getByRole("button", { name: "Photo 1 of 4" })).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("button", { name: "Zoom product photo" }).click();
  const largerPhoto = page.getByRole("dialog", { name: "Enlarged photo of Classic Leather Sneakers" });
  await expect(largerPhoto).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(largerPhoto).toBeHidden();

  await expect(page.getByRole("tabpanel")).toContainText("A versatile pair");
  await page.getByRole("tab", { name: "Description" }).press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Specifications" })).toBeFocused();
  await expect(page.getByRole("tabpanel")).toContainText("EU Shoe Size");
  await page.getByRole("tab", { name: "Delivery & returns" }).click();
  await expect(page.getByRole("tabpanel")).toContainText("Ask Hood Hub to confirm");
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

test("the cart window on the homepage", async ({ page }) => {
  await page.goto("/marketplace?q=shea oil");
  await page.getByRole("button", { name: "Add Shea Oil (250ml) to bag" }).click();
  await page.goto("/");
  await page.getByRole("button", { name: "Open your cart (1 item)" }).click();
  const bag = page.getByRole("dialog");
  await expect(bag.getByText("Shea Oil (250ml)")).toBeVisible();
  await expect(bag.getByRole("link", { name: "Check out" })).toHaveAttribute("href", "/checkout");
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
  await expect(page.getByRole("heading", { name: "Shop from Ghanaian businesses on Dwadie", level: 1 })).toBeVisible();
});

/** The homepage slide that is showing. The others are inert. */
function slideShown(slides: Locator) {
  return slides.locator('[aria-roledescription="slide"]:not([inert])');
}

/** Lets time pass, a second at a time, until this slide shows. The slides
    start their timer a moment after the page appears, so one big step could
    come too early and be missed. */
async function waitForSlide(page: Page, slides: Locator, label: string) {
  await expect
    .poll(
      async () => {
        await page.clock.runFor(1000);
        return slideShown(slides).getAttribute("aria-label");
      },
      { intervals: [100], timeout: 10_000 },
    )
    .toBe(label);
}

test("the homepage slides move on by themselves, also after the arrows are used", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  const slides = page.getByRole("group", { name: "Highlights" });
  await expect(slideShown(slides)).toHaveAttribute("aria-label", "1 of 3");
  await waitForSlide(page, slides, "2 of 3");

  // The mouse is still on the arrow afterwards; the slides move on anyway.
  await slides.getByRole("button", { name: "Next slide" }).click();
  await expect(slideShown(slides)).toHaveAttribute("aria-label", "3 of 3");
  await page.clock.runFor(7500);
  await expect(slideShown(slides)).toHaveAttribute("aria-label", "1 of 3");

  // A slide doesn't change while the mouse is on its button.
  await slides.getByRole("link", { name: "Shop now" }).hover();
  await page.clock.runFor(30_000);
  await expect(slideShown(slides)).toHaveAttribute("aria-label", "1 of 3");

  // Opening it and coming back: they move again.
  await slides.getByRole("link", { name: "Shop now" }).click();
  await expect(page).toHaveURL("/marketplace");
  await page.mouse.move(0, 0);
  await page.goBack();
  await expect(slideShown(slides)).toHaveAttribute("aria-label", "1 of 3");
  await waitForSlide(page, slides, "2 of 3");
});

test("the keyboard only reaches the homepage slide that is showing", async ({ page }) => {
  await page.goto("/");
  const slides = page.getByRole("group", { name: "Highlights" });
  await slides.getByRole("link", { name: "Shop now" }).focus();
  await page.keyboard.press("Tab");
  await expect(slides.getByRole("button", { name: "Previous slide" })).toBeFocused();
});

test("the homepage slides stay still when the device asks for less motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await page.goto("/");
  const slides = page.getByRole("group", { name: "Highlights" });
  await expect(slideShown(slides)).toHaveCount(1);
  await page.clock.runFor(30_000);
  await expect(slideShown(slides)).toHaveAttribute("aria-label", "1 of 3");
});

test("shopping by town, by category and by price from the homepage", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Accra 5 stores" }).click();
  await expect(page.getByRole("heading", { name: "Shops in Accra", level: 1 })).toBeVisible();
  await expect(page.getByRole("link", { name: "Hood Hub", exact: true }).first()).toBeVisible();
  await page.getByRole("button", { name: "Show all of Ghana" }).click();

  await expect(page.getByRole("link", { name: "Shop all Beauty" })).toHaveAttribute("href", /category=Beauty/);
  await page.getByRole("region", { name: "Under GH₵100" }).getByRole("link", { name: /^Woven Fan/ }).click();
  await expect(page).toHaveURL("/marketplace/bolgaweavers/woven-fan");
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

test("a store with one product fills its row and shows no lone category", async ({
  page,
}) => {
  await page.goto("/naaksbeads");
  const products = page.getByRole("list", { name: "Featured products" });
  await expect(products.getByRole("heading", { name: "Beaded Necklace" })).toBeVisible();
  await expect(
    products.getByRole("link", { name: /^Looking for something else/ }),
  ).toHaveAttribute("href", /^https:\/\/wa\.me\//);
  await expect(page.getByRole("heading", { name: "Explore our collections" })).toHaveCount(0);
});

test("a Tech store's homepage: search it, and add a deal to the cart", async ({
  page,
}) => {
  await page.goto("/kojosgadgets");
  const deals = page.getByRole("region", { name: "Top deals" });
  await expect(deals.getByRole("listitem")).toHaveCount(6);
  await deals.getByRole("button", { name: "Add to cart, Wireless Earbuds" }).click();
  await expect(page.getByRole("link", { name: /^Cart, 1 / })).toBeVisible();

  const categories = page.getByRole("region", { name: "Shop by category" });
  await expect(categories.getByRole("link", { name: "Audio" })).toHaveAttribute(
    "href",
    "/kojosgadgets/collections/audio",
  );

  // New arrivals come first, with the featured products under them.
  const newArrivals = page.getByRole("region", { name: "New arrivals" });
  const featured = page.getByRole("region", { name: "Featured products" });
  await expect(newArrivals.getByRole("listitem")).toHaveCount(5);
  await expect(featured.getByRole("listitem")).toHaveCount(5);
  const newArrivalsBox = await newArrivals.boundingBox();
  const featuredBox = await featured.boundingBox();
  expect(featuredBox?.y).toBeGreaterThan(
    (newArrivalsBox?.y ?? 0) + (newArrivalsBox?.height ?? 0),
  );

  await deals.getByRole("link", { name: "View all deals" }).click();
  await expect(page).toHaveURL("/kojosgadgets/deals");
  await expect(page.getByRole("heading", { name: "Wireless Earbuds" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Laptop (14-inch)" })).toHaveCount(0);

  await page.getByRole("searchbox", { name: "Search Kojo's Gadgets" }).fill("laptop");
  await page.getByRole("searchbox", { name: "Search Kojo's Gadgets" }).press("Enter");
  await expect(page).toHaveURL("/kojosgadgets/search?q=laptop");
  await expect(page.getByRole("heading", { name: "Laptop (14-inch)" })).toBeVisible();
});
