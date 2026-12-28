import { choose, confirmSent, expect, sendCheckout, test, whatsAppMessage } from "./site-test";

// A shopper's way through the site, up to the WhatsApp message.

test("choose a size, add it and take it to the checkout", async ({ page }) => {
  await page.goto("/amasfashion/products/ankara-dress");
  await expect(page.getByRole("radio", { name: /^XL/ })).toBeDisabled();
  await choose(page.getByRole("radio", { name: "M", exact: true }));
  await page.getByRole("button", { name: "Increase quantity" }).click();
  await page.getByRole("button", { name: "Add to bag", exact: true }).click();
  await expect(page.getByText("Added 2 x Ankara Dress (M) to your bag.")).toBeVisible();

  await page.getByRole("link", { name: "View bag" }).click();
  await expect(page).toHaveURL("/amasfashion/cart");
  await page
    .getByRole("group", { name: "Quantity of Ankara Dress (M)" })
    .getByRole("button", { name: "Increase quantity" })
    .click();
  await page.getByRole("link", { name: "Checkout", exact: true }).click();
  await expect(page).toHaveURL("/amasfashion/checkout");
  const order = page.getByRole("region", { name: "Your order" });
  await expect(order).toContainText("Size M • Qty: 3");
  await expect(order).toContainText("GH₵744.00");
});

test("a product page answers questions and leads to more from the shop", async ({ page }) => {
  await page.goto("/amasfashion/products/ankara-dress");
  await expect(page.getByText("Where we deliver")).toBeVisible();
  const returns = page.locator("details", { hasText: "Returns and exchanges" });
  await expect(returns).not.toHaveAttribute("open");
  await returns.locator("summary").click();
  await expect(returns).toHaveAttribute("open");

  // An item with sizes opens its page; any other goes in the bag.
  const more = page.getByRole("region", { name: "More from Ama's Fashion" });
  await more.getByRole("button", { name: /^Add to bag/ }).first().click();
  await expect(page.getByRole("link", { name: "Shopping bag, 1 item" })).toBeVisible();
  await more.getByRole("link", { name: "Choose options, Kente Top" }).click();
  await expect(page).toHaveURL("/amasfashion/products/kente-top");
});

test("items from two shops are one list, with one checkout, kept after a reload", async ({ page }) => {
  await page.goto("/marketplace");
  await page.getByRole("button", { name: "Add Adinkra Earrings to cart" }).click();
  await page.goto("/marketplace?q=shea oil");
  await page.getByRole("button", { name: "Add Shea Oil (250ml) to cart" }).click();
  await page.reload();
  // On a laptop there is no cart window: "Cart" opens the cart page.
  await page.getByRole("banner").getByRole("link", { name: "Cart, 2 items" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);

  // One list, not grouped by shop. Each item names its vendor, and a line
  // says there is more than one.
  await expect(page).toHaveURL("/cart");
  const items = page.getByRole("region", { name: "Cart items" });
  await expect(items.getByRole("listitem")).toHaveCount(2);
  await expect(items.getByText("Your items are from 2 different vendors.")).toBeVisible();
  await expect(items.getByText("Sold by Abena's Naturals")).toBeVisible();
  await page.getByRole("link", { name: "Checkout" }).click();

  await expect(page).toHaveURL("/checkout");
  // At checkout there is one group per vendor (17.47).
  const orders = page.getByRole("region", { name: "Your orders" });
  const firstOrder = orders.getByRole("listitem").filter({ hasText: "Order 1 of 2" });
  await expect(firstOrder).toContainText("Sold by Ama's Fashion");
  await expect(firstOrder).toContainText("Adinkra Earrings");
  await expect(firstOrder).toContainText("GH₵140.00");
  await expect(orders.getByRole("listitem").filter({ hasText: "Order 2 of 2" })).toContainText(
    "Sold by Abena's Naturals",
  );
  await expect(page.getByText("Arranged with each vendor on WhatsApp")).toBeVisible();
  await page.getByRole("radio", { name: /^Self pickup/ }).check();
  await page.getByRole("textbox", { name: "Full name" }).fill("Kofi");
  await page.getByRole("textbox", { name: "WhatsApp number" }).fill("024 123 4567");
  const message = await sendCheckout(page, "Confirm order");
  expect(message).toContain("From Ama's Fashion\n• 1 x Adinkra Earrings");
  expect(message).toContain("From Abena's Naturals\n• 1 x Shea Oil");
  expect(message).toContain("Self pickup");

  // The order page has a group for each vendor too, and waits for both.
  await expect(page).toHaveURL("/order");
  await confirmSent(page, "2 vendors");
  const sentOrders = page.getByRole("region", { name: "Your orders" }).filter({ visible: true });
  await expect(sentOrders.getByText("Order 2 of 2")).toBeVisible();
  await expect(page.getByRole("region", { name: "Order summary" }).filter({ visible: true })).toContainText(
    "Abena's Naturals, Accra, Ghana",
  );
  await page.goto("/cart");
  await expect(page.getByText("Your cart is empty")).toBeVisible();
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
  await page.getByRole("button", { name: "Add to cart", exact: true }).first().click();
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

  await page.getByRole("button", { name: "Add to cart", exact: true }).first().click();
  await expect(page.getByText("2 × Classic Leather Sneakers (Black/White / 42) added to your bag.")).toBeVisible();
});

test("Buy now: the checkout asks for what is missing, then writes the order", async ({ page }) => {
  await page.goto("/marketplace/amasfashion/ankara-dress");
  await choose(page.getByRole("radio", { name: "M", exact: true }));
  await page.getByRole("link", { name: "Buy now" }).click();
  await expect(page.getByRole("heading", { name: "Place your order", level: 1 })).toBeVisible();
  const order = page.getByRole("region", { name: "Your order" });
  await expect(order.getByText("Size M")).toBeVisible();
  await expect(order.getByText("Order 1 of 1")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Change this item" })).toHaveAttribute(
    "href",
    "/marketplace/amasfashion/ankara-dress",
  );

  // Nothing opens until the details are there. The keyboard goes to the first gap.
  await page.getByRole("button", { name: "Confirm order" }).click();
  await expect(page.getByRole("textbox", { name: "Full name" })).toBeFocused();
  await expect(page.getByText("Enter your full name.")).toBeVisible();
  await expect(page.getByText("Choose your region.")).toBeVisible();

  await page.getByRole("textbox", { name: "Full name" }).fill("Kwame Mensah");
  await expect(page.getByText("Enter your full name.")).toBeHidden();
  await page.getByRole("textbox", { name: "WhatsApp number" }).fill("54 123 4567");
  await page.getByRole("combobox", { name: "Region" }).selectOption("Greater Accra");
  await page.getByRole("textbox", { name: "City / town" }).fill("Accra");
  await page.getByRole("textbox", { name: "Area or street address" }).fill("Spintex");

  // "Continue" folds the details to a few lines, and "Change" opens them.
  const details = page.getByRole("region", { name: "Delivery details" });
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(details.getByRole("heading", { name: "Delivery details" })).toBeFocused();
  await expect(details.getByRole("textbox")).toHaveCount(0);
  await expect(details.getByText("+233 54 123 4567")).toBeVisible();
  await expect(details.getByText("Spintex, Accra, Greater Accra")).toBeVisible();
  await page.getByRole("button", { name: "Change delivery details" }).click();
  await expect(page.getByRole("textbox", { name: "City / town" })).toHaveValue("Accra");

  const message = await sendCheckout(page, "Confirm order");
  expect(message).toContain("• 1 x Ankara Dress (M): GH₵248.00");
  expect(message).toContain("Name: Kwame Mensah\nWhatsApp: +233 54 123 4567");
  expect(message).toContain("Doorstep delivery to:\nSpintex, Accra, Greater Accra");
  await expect(page).toHaveURL("/order");
  await expect(page.getByText("takes these items out")).toHaveCount(0);
  await confirmSent(page, "Ama's Fashion");

  // The order isn't saved, so a refresh says where to find it.
  await page.reload();
  await expect(page.getByRole("heading", { name: "There is no order to show" })).toBeVisible();
});

test("the full cart page: quantities, the summary and clearing", async ({ page }) => {
  await page.goto("/marketplace");
  await page.getByRole("button", { name: "Add Adinkra Earrings to cart" }).click();
  await page.goto("/cart");
  const summary = page.getByRole("region", { name: "Summary" });
  await page.getByRole("button", { name: "Increase quantity" }).click();
  await expect(summary.getByText("GH₵280.00").first()).toBeVisible();
  await expect(summary.getByRole("link", { name: "Checkout" })).toBeVisible();
  // One vendor: named on the item, with no line about several.
  await expect(page.getByText("Sold by Ama's Fashion")).toBeVisible();
  await expect(page.getByText(/different vendors/)).toHaveCount(0);

  await page.getByRole("button", { name: "Clear cart" }).click();
  await expect(page.getByText("Your cart is empty")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Your cart", level: 1 })).toBeFocused();
});

test("the cart page leads to the checkout, and back", async ({ page }) => {
  await page.goto("/marketplace");
  await page.getByRole("button", { name: "Add Adinkra Earrings to cart" }).click();
  await page.getByRole("banner").getByRole("link", { name: "Cart, 1 item" }).click();
  await page.getByRole("link", { name: "Checkout" }).click();
  await expect(page).toHaveURL("/checkout");
  await expect(page.getByRole("region", { name: "Your order" }).getByText("Adinkra Earrings")).toBeVisible();
  await page.getByRole("textbox", { name: "Full name" }).fill("Kofi");

  await page.getByRole("link", { name: "Modify cart" }).click();
  await expect(page).toHaveURL("/cart");
  await page.getByRole("button", { name: "Clear cart" }).click();
  // An old address of one shop's checkout leads to the one for everything.
  await page.goto("/checkout/hoodhub");
  await expect(page).toHaveURL("/checkout");
  await expect(page.getByText("Your cart is empty")).toBeVisible();
});

test("a changed order gets a new number, and sending empties the cart only once confirmed", async ({ page }) => {
  await page.goto("/marketplace");
  await page.getByRole("button", { name: "Add Adinkra Earrings to cart" }).click();
  await page.goto("/checkout");
  await page.getByRole("radio", { name: /^Self pickup/ }).check();
  await page.getByRole("textbox", { name: "Full name" }).fill("Kofi");
  await page.getByRole("textbox", { name: "WhatsApp number" }).fill("024 123 4567");
  const orderNumber = /DW-\w{6}/;
  const firstNumber = orderNumber.exec(await sendCheckout(page, "Confirm order"))?.[0] ?? "missing";
  await expect(page).toHaveURL("/order");
  await expect(page.getByText(firstNumber).filter({ visible: true })).toBeVisible();

  // Not sent after all: the item is still in the cart, and one more is added.
  await page.goBack();
  await page.getByRole("link", { name: "Modify cart" }).click();
  await page.getByRole("region", { name: "Cart items" }).getByRole("button", { name: "Increase quantity" }).click();
  await page.getByRole("link", { name: "Checkout" }).click();
  await expect(page.getByRole("region", { name: "Your order" }).getByText("Qty: 2")).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Full name" }).filter({ visible: true })).toHaveValue("Kofi");

  const message = await sendCheckout(page, "Confirm order");
  expect(message).toContain("2 x Adinkra Earrings");
  expect(message).toMatch(orderNumber);
  expect(message).not.toContain(firstNumber);
  await confirmSent(page, "Ama's Fashion");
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
  await page.getByRole("button", { name: "Add Adinkra Earrings to cart" }).click();
  await page.goto("/amasfashion/products/kente-top");
  await page.getByRole("button", { name: "Add to bag", exact: true }).click();
  await page.goto("/amasfashion/cart");

  await page.getByRole("button", { name: "Remove Kente Top (S) from your bag" }).click();
  await expect(page.getByText("Subtotal (1 item)")).toBeVisible();
  // The button is gone, so the keyboard moves to the heading, not nowhere.
  await expect(page.getByRole("heading", { name: "Your bag", level: 1 })).toBeFocused();

  await page.getByRole("button", { name: "Clear bag" }).click();
  await expect(page.getByRole("link", { name: "Checkout", exact: true })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Shopping bag, empty" })).toBeVisible();
});

test("ordering from a homepage card on WhatsApp", async ({ page }) => {
  await page.goto("/");
  // Sizes can't be chosen on the card, so the message asks about them.
  expect(await whatsAppMessage(page, /^Order Ankara Dress on WhatsApp$/)).toContain("Ankara Dress");
  // With nothing to choose, a product goes in the cart instead.
  await expect(page.getByRole("button", { name: "Add Shea Butter to cart" }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: "Order Shea Butter on WhatsApp" })).toHaveCount(0);
});

test("choosing a place on the homepage, and going back to all of Ghana", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Deliver to Ghana" }).first().click();
  await page.getByRole("list", { name: "Shopping location" }).getByRole("button", { name: "Kumasi" }).click();
  await expect(page.getByRole("heading", { name: "Shops in Kumasi", level: 1 })).toBeVisible();
  await expect(page.getByRole("link", { name: "Ama's Fashion" })).toHaveCount(0);
  await page.getByRole("button", { name: "Show all of Ghana" }).click();
  await expect(page.getByRole("heading", { name: "Dwadie, Ghana's marketplace for local sellers", level: 1 })).toBeVisible();
});

test("shopping by town, by category and by price from the homepage", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Accra 6 stores" }).click();
  await expect(page.getByRole("heading", { name: "Shops in Accra", level: 1 })).toBeVisible();
  await expect(page.getByRole("link", { name: "Hood Hub", exact: true }).first()).toBeVisible();
  await page.getByRole("button", { name: "Show all of Ghana" }).click();

  const categories = page.getByRole("region", { name: "Shop by category" });
  await expect(categories.getByRole("listitem")).toHaveCount(6);
  await categories.getByRole("link", { name: "Beauty" }).click();
  await expect(page).toHaveURL("/marketplace?category=Beauty");
  await page.goBack();

  // Everything under GH₵100, and one of the products.
  const lowPrices = page.getByRole("region", { name: "Under GH₵100" });
  await lowPrices.getByRole("link", { name: "See all under GH₵100" }).click();
  await expect(page.getByRole("button", { name: "Remove filter: Up to GH₵100.00" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Ankara Dress", exact: true }).filter({ visible: true })).toHaveCount(0);
  await page.goBack();
  await lowPrices.getByRole("link", { name: "Woven Fan" }).click();
  await expect(page).toHaveURL("/marketplace/bolgaweavers/woven-fan");
});

test("Today's Deals shows the old price, the new one and the saving", async ({ page }) => {
  await page.goto("/");
  const deals = page.getByRole("region", { name: "Today's Deals" });
  const earbuds = deals.getByRole("article").first();
  await expect(earbuds.getByRole("link", { name: "Wireless Earbuds" })).toHaveAttribute("href", "/marketplace/kojosgadgets/wireless-earbuds");
  await expect(earbuds).toContainText("GH₵350.00");
  await expect(earbuds).toContainText("GH₵540.00 -35%");

  // A product with sizes is ordered on WhatsApp, the others go in the cart.
  await expect(deals.getByRole("link", { name: "Order Classic Leather Sneakers on WhatsApp" })).toHaveAttribute("href", /wa\.me/);
  await expect(earbuds.getByRole("button", { name: "Add Wireless Earbuds to cart" })).toBeVisible();

  await deals.getByRole("link", { name: "See all deals" }).click();
  await expect(page).toHaveURL("/marketplace?deals=1");
});

test("the homepage's rows slide on to more products, and add them to the cart", async ({ page }) => {
  await page.goto("/");
  const row = page.getByRole("region", { name: "New Arrivals" });
  const last = row.getByRole("listitem").last();
  await expect(last).not.toBeInViewport();
  await expect(row.getByRole("button", { name: "Previous new arrivals" })).toHaveCount(0);
  await row.getByRole("button", { name: "More new arrivals" }).click();
  await expect(last).toBeInViewport();
  await expect(row.getByRole("button", { name: "More new arrivals" })).toHaveCount(0);
  await row.getByRole("button", { name: "Previous new arrivals" }).click();

  const fashion = page.getByRole("region", { name: "Fashion" });
  await fashion.getByRole("button", { name: "Add Kente Handbag to cart" }).click();
  await page.getByRole("banner").getByRole("link", { name: "Cart, 1 item" }).click();
  await expect(page.getByRole("region", { name: "Cart items" }).getByText("Kente Handbag")).toBeVisible();
});

test("every store shows with \"See all stores\"", async ({ page }) => {
  await page.goto("/");
  const stores = page.getByRole("region", { name: "Featured Stores" });
  await expect(stores.getByRole("article")).toHaveCount(4);
  await expect(stores.getByRole("list", { name: "Products from Ama's Fashion" }).getByRole("link", { name: "Ankara Dress" })).toHaveAttribute(
    "href",
    "/marketplace/amasfashion/ankara-dress",
  );
  await stores.getByRole("button", { name: "See all stores" }).click();
  await expect(stores.getByRole("link", { name: "Scent Atelier", exact: true })).toBeVisible();
  await expect(stores.getByRole("article")).toHaveCount(10);
});

test("searching inside one category from the header", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("combobox", { name: "Category to search in" }).selectOption("Beauty");
  await page.getByRole("searchbox", { name: "Search marketplace" }).fill("oil");
  await page.getByRole("banner").getByRole("button", { name: "Search", exact: true }).click();
  await expect(page).toHaveURL(/\/marketplace\?category=Beauty&q=oil/);
  await expect(page.getByRole("button", { name: "Add Shea Oil (250ml) to cart" }).filter({ visible: true })).toBeVisible();

  // On the catalog the menu narrows the list and keeps the words.
  const category = page.getByRole("combobox", { name: "Category to search in" }).filter({ visible: true });
  await expect(category).toHaveValue("Beauty");
  await category.selectOption("Electronics");
  await expect(page.getByRole("button", { name: "Add Shea Oil (250ml) to cart" }).filter({ visible: true })).toHaveCount(0);
});

test("the menu row opens a category, and every category from its menu", async ({ page }) => {
  await page.goto("/marketplace?q=shea");
  const bar = page.getByRole("navigation", { name: "Marketplace categories" });
  await bar.getByRole("button", { name: "Fashion" }).click();
  await expect(page.getByRole("link", { name: "Choose options for Ankara Dress" })).toBeVisible();

  const menuButton = bar.getByRole("button", { name: "All Categories" });
  await menuButton.click();
  const menu = bar.getByRole("list", { name: "All categories" });
  await expect(menu.getByRole("listitem")).toHaveCount(8);
  await page.keyboard.press("Escape");
  await expect(menu).toHaveCount(0);
  await expect(menuButton).toBeFocused();

  await menuButton.click();
  await menu.getByRole("button", { name: "Groceries" }).click();
  await expect(page).toHaveURL("/marketplace?category=Groceries");
  await menuButton.click();
  await menu.getByRole("button", { name: "All products" }).click();
  await expect(page).toHaveURL("/marketplace");
  await expect(bar.getByRole("button", { name: "Fashion" })).toHaveAttribute("aria-pressed", "false");
});

test("a page stops at its ends, and its footer reaches the bottom of the screen", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 1000 });
  for (const address of ["/", "/favorites", "/cart", "/help"]) {
    await page.goto(address);
    const overscroll = await page.evaluate(() => getComputedStyle(document.documentElement).overscrollBehaviorY);
    expect(overscroll, address).toBe("none");

    const footer = page.getByRole("contentinfo");
    await expect(async () => {
      await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
      const box = (await footer.boundingBox())!;
      expect(Math.abs(box.y + box.height - 1000), address).toBeLessThanOrEqual(1);
    }).toPass();
  }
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

test("a Boutique shop's filters, which stay after a reload", async ({ page }) => {
  await page.goto("/amasfashion/shop");
  const list = page.getByRole("list", { name: "Ama's Fashion products" });
  const filters = page.getByRole("complementary", { name: "Filters" });
  await expect(list.getByRole("link", { name: "Leather Tote Bag", exact: true })).toBeVisible();
  await filters.getByRole("checkbox", { name: "42", exact: true }).check();
  await expect(list.getByRole("heading")).toHaveText(["Retro Sneakers", "Casual Trainers"]);

  await filters.getByRole("checkbox", { name: "Burgundy" }).check();
  await expect(list.getByRole("heading")).toHaveText(["Retro Sneakers"]);
  await expect(page.getByText("Showing 1 product", { exact: true })).toBeVisible();
  await page.reload();
  await expect(list.getByRole("heading")).toHaveText(["Retro Sneakers"]);
  await expect(filters.getByRole("checkbox", { name: "Burgundy" })).toBeChecked();

  // A price nothing has, then everything again.
  const highest = filters.getByRole("textbox", { name: "Maximum price in cedis" });
  await highest.fill("20");
  await highest.press("Enter");
  await expect(page.getByRole("heading", { name: "Nothing fits these filters" })).toBeVisible();
  await filters.getByRole("button", { name: "Clear all" }).click();
  await expect(list.getByRole("heading")).toHaveCount(12);
});

test("a Boutique shop's second page, and its larger photos", async ({ page }) => {
  await page.goto("/amasfashion/shop");
  const list = page.getByRole("list", { name: "Ama's Fashion products" });
  await expect(list.getByRole("heading")).toHaveCount(12);

  const firstPhoto = list.getByRole("listitem").first();
  const usualWidth = (await firstPhoto.boundingBox())?.width ?? 0;
  await page.getByRole("button", { name: "Larger photos" }).click();
  await expect
    .poll(async () => (await firstPhoto.boundingBox())?.width ?? 0)
    .toBeGreaterThan(usualWidth * 1.2);

  await page
    .getByRole("navigation", { name: "Product pages" })
    .getByRole("link", { name: "Next page" })
    .click();
  await expect(page).toHaveURL("/amasfashion/shop?page=2");
  await expect(page.getByText(/^Showing 13 to \d+ of \d+ products$/)).toBeVisible();
});

test("a Boutique shop's name and bag stay in view", async ({ page }) => {
  await page.goto("/amasfashion");
  await page.getByRole("contentinfo").scrollIntoViewIfNeeded();
  const header = page.getByRole("banner");
  await expect(header.getByRole("link", { name: "Ama's Fashion", exact: true })).toBeInViewport();
  await expect(header.getByRole("link", { name: /^Shopping bag/ })).toBeInViewport();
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

test("All Products takes the name of the one category chosen", async ({ page }) => {
  await page.goto("/marketplace?category=Fashion");
  await expect(page.getByRole("heading", { name: "Fashion", level: 1 })).toBeVisible();

  // With two categories it is All Products again.
  const filters = page.getByRole("complementary", { name: "Filters" });
  await filters.getByRole("checkbox", { name: /^Beauty,/ }).check();
  await expect(page.getByRole("heading", { name: "All Products", level: 1 })).toBeVisible();
});

test("quick filters, towns and Clear all on the marketplace", async ({ page }) => {
  await page.goto("/marketplace");
  const list = page.getByRole("list", { name: "All products" });
  const quickFilters = page.getByRole("list", { name: "Quick filters" });

  // Best sellers only, then the ones under GH₵100.
  const bestSellers = quickFilters.getByRole("button", { name: "Best sellers" });
  await bestSellers.click();
  await expect(bestSellers).toHaveAttribute("aria-pressed", "true");
  await expect(list.getByRole("link", { name: "Woven Basket", exact: true })).toBeVisible();
  await expect(list.getByRole("link", { name: "Ankara Dress", exact: true })).toHaveCount(0);
  await quickFilters.getByRole("button", { name: "Under GH₵100" }).click();
  await expect(page.getByRole("button", { name: "Remove filter: Up to GH₵100.00" })).toBeVisible();
  await expect(list.getByRole("link", { name: "Woven Basket", exact: true })).toHaveCount(0);

  // "Clear all" lets go of both, and of the town.
  const filters = page.getByRole("complementary", { name: "Filters" });
  await filters.getByRole("radio", { name: /^Accra,/ }).check();
  await filters.getByRole("button", { name: "Clear all" }).click();
  await expect(bestSellers).toHaveAttribute("aria-pressed", "false");
  await expect(filters.getByRole("radio", { name: /^All of Ghana,/ })).toBeChecked();
  await expect(list.getByRole("link", { name: "Ankara Dress", exact: true })).toBeVisible();
});

test("the price slider filters when Apply is pressed", async ({ page }) => {
  await page.goto("/marketplace");
  const filters = page.getByRole("complementary", { name: "Filters" });
  const highest = filters.getByRole("slider", { name: "Highest price" });
  await highest.press("ArrowLeft");
  await expect(highest).toHaveAttribute("aria-valuetext", "GH₵5000");
  await expect(filters.getByRole("textbox", { name: "Maximum price in cedis" })).toHaveValue("5000");
  const removePrice = page.getByRole("button", { name: "Remove filter: Up to GH₵5,000.00" });
  await expect(removePrice).toHaveCount(0);
  await filters.getByRole("button", { name: "Apply price" }).click();
  await expect(removePrice).toBeVisible();
});

test("the marketplace as a list, without the filters, and page by page", async ({ page }) => {
  await page.goto("/marketplace");
  const asList = page.getByRole("button", { name: "List", exact: true });
  await asList.click();
  await expect(asList).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Add Adinkra Earrings to cart" }).click();
  await expect(page.getByRole("link", { name: "Cart, 1 item" })).toBeVisible();

  const filters = page.getByRole("complementary", { name: "Filters" });
  await page.getByRole("button", { name: "Hide filters" }).click();
  await expect(filters).toBeHidden();
  await page.getByRole("button", { name: "Show filters" }).click();
  await expect(filters).toBeVisible();

  await page.getByRole("button", { name: "Next page" }).click();
  await expect(page.getByText(/^Showing 25 to 48 of/)).toBeVisible();
});

test("On sale is already chosen on Today's Deals, and leads back to everything", async ({ page }) => {
  await page.goto("/marketplace?deals=1");
  const onSale = page.getByRole("list", { name: "Quick filters" }).getByRole("button", { name: "On sale" });
  await expect(onSale).toHaveAttribute("aria-pressed", "true");
  await onSale.click();
  await expect(page).toHaveURL("/marketplace");
  await expect(page.getByRole("heading", { name: "All Products", level: 1 })).toBeVisible();
  await expect(onSale).toHaveAttribute("aria-pressed", "false");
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
