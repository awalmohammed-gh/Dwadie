import { confirmSent, expect, sendCheckout, test } from "./site-test";

// A Boutique store's checkout (17.54): photos of the order beside one form,
// and questions that fit clothes.

const store = "/amasfashion";

test("the cart leads to a checkout that asks about delivery and sizes", async ({ page }) => {
  await page.goto(`${store}/products/kente-top`);
  await page.getByRole("button", { name: "Add to cart", exact: true }).click();
  await page.goto(`${store}/cart`);
  await page.getByRole("link", { name: "Checkout", exact: true }).click();
  await expect(page).toHaveURL(`${store}/checkout`);

  // The order, with a way to change it.
  const order = page.getByRole("region", { name: "Your order" });
  await expect(order).toContainText("Kente Top");
  await expect(order).toContainText("GH₵158.00");
  await expect(order.getByRole("link", { name: "Edit cart" })).toHaveAttribute("href", `${store}/cart`);

  // Mistakes are named, and the keyboard goes to the first one.
  const sendButton = page.getByRole("button", { name: "Send order via WhatsApp" });
  await sendButton.click();
  await expect(page.getByText("Enter your full name.")).toBeVisible();
  await expect(page.getByText("Choose your region.")).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Full name" })).toBeFocused();

  await page.getByRole("textbox", { name: "Full name" }).fill("Efua Boateng");
  await page.getByRole("textbox", { name: "WhatsApp number" }).fill("054 123 4567");
  await page.getByRole("combobox", { name: /Region/ }).selectOption("Greater Accra");
  await page.getByRole("textbox", { name: "City / town" }).fill("Accra");
  await page.getByRole("textbox", { name: "Area or street address" }).fill("Spintex");

  // The usual size is asked for only with the question about sizes.
  const usualSize = page.getByRole("textbox", { name: /The size you usually wear/ });
  await expect(usualSize).toHaveCount(0);
  await page.getByRole("checkbox", { name: "How exchanges work" }).check();
  await page.getByRole("checkbox", { name: "Which size suits me best" }).check();
  await usualSize.fill("UK 12");
  await page.getByRole("textbox", { name: /A note for the shop/ }).fill("I need it before Saturday");

  const message = await sendCheckout(page);
  expect(message).toContain("• 1 x Kente Top (S): GH₵158.00");
  expect(message).toContain("Doorstep delivery to:\nSpintex, Accra, Greater Accra");
  expect(message).toContain(
    "Before I pay, please help me with:\n" +
      "• Which size suits me best: I usually wear UK 12\n" +
      "• How exchanges work",
  );
  expect(message).toContain("Notes: I need it before Saturday");

  await expect(page).toHaveURL(`${store}/order`);
  await confirmSent(page, "Ama's Fashion");
  const details = page.getByRole("region", { name: "What you filled in" });
  await expect(details).toContainText("How exchanges work");
  await expect(details).toContainText("I need it before Saturday");
  // The checkout has nothing left to order.
  await page.goto(`${store}/checkout`);
  await expect(page.getByRole("heading", { level: 1, name: "Your cart is empty" })).toBeVisible();
});

test("collecting needs no address, and a piece without sizes no question about them", async ({ page }) => {
  await page.goto(`${store}/checkout?product=adinkra-earrings&quantity=2`);
  await expect(page.getByRole("checkbox", { name: "More photos of the items" })).toBeVisible();
  await expect(page.getByRole("checkbox", { name: "Which size suits me best" })).toHaveCount(0);

  await page.getByText("I will collect it").click();
  await expect(page.getByRole("radio", { name: "I will collect it" })).toBeChecked();
  await expect(page.getByRole("textbox", { name: "City / town" })).toHaveCount(0);
  await expect(page.getByRole("region", { name: "Where to collect" })).toContainText("Ama's Fashion");

  await page.getByRole("textbox", { name: "Full name" }).fill("Efua Boateng");
  await page.getByRole("textbox", { name: "WhatsApp number" }).fill("054 123 4567");
  // One product ordered at once has no cart to edit.
  await expect(page.getByRole("link", { name: "Edit cart" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Back to product" })).toBeVisible();
  const message = await sendCheckout(page);
  expect(message).toContain("2 x Adinkra Earrings");
  expect(message).toContain("Self pickup");
  expect(message).not.toContain("Before I pay");

  await expect(page).toHaveURL(`${store}/order`);
  await expect(page.getByRole("button", { name: "I have sent it" })).toBeVisible();
  await expect(page.getByText("takes these items out")).toHaveCount(0);
});

test("on a laptop the photos and the total stay in view beside the form", async ({ page }) => {
  await page.goto(`${store}/checkout?product=ankara-dress&option=M&quantity=1`);
  const order = page.getByRole("region", { name: "Your order" });
  // Far enough down that the form's heading has gone, before the footer comes.
  await page.getByRole("checkbox", { name: "Which size suits me best" }).scrollIntoViewIfNeeded();
  await expect(page.getByRole("heading", { name: "Complete your order" })).not.toBeInViewport();
  await expect(order.getByText("Items total")).toBeInViewport({ ratio: 1 });
  await expect(order.getByRole("heading", { name: "Your order" })).toBeInViewport({ ratio: 1 });
});
