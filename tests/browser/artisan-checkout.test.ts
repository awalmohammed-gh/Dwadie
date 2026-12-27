import { confirmSent, expect, sendCheckout, test } from "./site-test";

// An Artisan store's checkout (17.55): one order card, for the shopper or as a
// gift for someone else.

const store = "/bolgaweavers";

test("the cart leads to an order card that can be sent as a gift", async ({ page }) => {
  await page.goto(`${store}/products/woven-basket`);
  await page.getByRole("button", { name: "Add to cart", exact: true }).click();
  await page.goto(`${store}/cart`);
  await page.getByRole("link", { name: "Checkout", exact: true }).click();
  await expect(page).toHaveURL(`${store}/checkout`);

  const order = page.getByRole("region", { name: "Your order card" });
  await expect(order).toContainText("Woven Basket");
  await expect(order).toContainText("GH₵185.00");
  await expect(order.getByRole("link", { name: "Edit cart" })).toHaveAttribute("href", `${store}/cart`);

  // Only a gift asks about the other person.
  const theirName = page.getByRole("textbox", { name: "Their name" });
  await expect(theirName).toHaveCount(0);
  await page.getByText("It's a gift").click();
  await expect(page.getByRole("radio", { name: "It's a gift" })).toBeChecked();
  await expect(page.getByRole("heading", { name: "How should it reach them?" })).toBeVisible();

  // Mistakes are named, and the keyboard goes to the first one on the card.
  await page.getByRole("button", { name: "Send order via WhatsApp" }).click();
  await expect(page.getByText("Enter the name of the person it is for.")).toBeVisible();
  await expect(page.getByText("Enter your full name.")).toBeVisible();
  await expect(theirName).toBeFocused();

  // The gift card shows the words as they are typed.
  await theirName.fill("Adwoa");
  await page.getByRole("textbox", { name: /Your message/ }).fill("Happy new home!");
  await page.getByRole("textbox", { name: "Full name" }).fill("Kwame Mensah");
  const giftCard = page.getByRole("figure");
  await expect(giftCard).toContainText("To Adwoa");
  await expect(giftCard).toContainText("Happy new home!");
  await expect(giftCard).toContainText("Kwame Mensah");

  await page.getByRole("textbox", { name: /Their phone number/ }).fill("024 123 4567");
  await page.getByRole("checkbox", { name: "Please leave the price out of the parcel" }).check();
  await page.getByRole("combobox", { name: /Region/ }).selectOption("Greater Accra");
  await page.getByRole("textbox", { name: "City / town" }).fill("Accra");
  await page.getByRole("textbox", { name: "Area or street address" }).fill("Spintex");
  await page.getByRole("textbox", { name: "WhatsApp number" }).fill("054 123 4567");

  const message = await sendCheckout(page);
  expect(message).toContain("• 1 x Woven Basket: GH₵185.00");
  expect(message).toContain(
    "This is a gift for Adwoa.\n" +
      "Their phone: 024 123 4567\n" +
      "Gift message: Happy new home!\n" +
      "Please leave the price out of the parcel.",
  );
  expect(message).toContain("Doorstep delivery to:\nSpintex, Accra, Greater Accra");

  // The order page keeps the same card, now filled in.
  await expect(page).toHaveURL(`${store}/order`);
  await confirmSent(page, "Bolga Weavers");
  const sentOrder = page.getByRole("main").filter({ visible: true });
  await expect(sentOrder).toContainText("Woven Basket");
  await expect(sentOrder).toContainText("Your message: Happy new home!");
  await expect(sentOrder).toContainText("You asked to leave the price out of the parcel");
  // The checkout has nothing left to order.
  await page.goto(`${store}/checkout`);
  await expect(page.getByRole("heading", { level: 1, name: "Your cart is empty" })).toBeVisible();
});

test("an order for the shopper, collected, needs only a name and a number", async ({ page }) => {
  await page.goto(`${store}/checkout?product=woven-basket&quantity=2`);

  // Gift answers are left behind when the shopper changes their mind.
  await page.getByText("It's a gift").click();
  await page.getByRole("textbox", { name: "Their name" }).fill("Adwoa");
  await page.getByText("For me").click();
  await page.getByText("I will collect it").click();
  await expect(page.getByRole("textbox", { name: "City / town" })).toHaveCount(0);
  await expect(page.getByRole("region", { name: "How should it reach you?" })).toContainText("Bolga Weavers");

  await page.getByRole("textbox", { name: "Full name" }).fill("Kofi");
  await page.getByRole("textbox", { name: "WhatsApp number" }).fill("054 123 4567");
  await page.getByRole("textbox", { name: /A note for the shop/ }).fill("Green and red, please");
  const message = await sendCheckout(page);
  expect(message).toContain("2 x Woven Basket");
  expect(message).toContain("Self pickup");
  expect(message).toContain("Notes: Green and red, please");
  expect(message).not.toContain("gift");

  // One product ordered at once has no cart to take items out of.
  await expect(page).toHaveURL(`${store}/order`);
  await expect(page.getByText("Green and red, please").filter({ visible: true })).toBeVisible();
  await expect(page.getByText("takes these items out")).toHaveCount(0);
});
