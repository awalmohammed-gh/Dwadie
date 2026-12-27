import type { Page } from "@playwright/test";
import { websiteFor } from "@/lib/store-website";
import { findStorefront } from "@/lib/storefront";
import { confirmSent, expect, sendCheckout, test } from "./site-test";

// A Tech store's checkout (17.46): one step at a time, steps that can be
// opened again, and questions that fit what is ordered.

const store = "/kojosgadgets";

function openStep(page: Page) {
  return page.locator("li[aria-current=step]").getByRole("heading");
}

async function goOn(page: Page) {
  await page.getByRole("button", { name: "Continue" }).click();
}

async function fillContact(page: Page) {
  await page.getByRole("textbox", { name: "Full name" }).fill("Kwame Mensah");
  await page.getByRole("textbox", { name: "WhatsApp number" }).fill("054 123 4567");
}

test("the cart leads to a checkout that goes one step at a time", async ({ page }) => {
  await page.goto(`${store}/products/wireless-earbuds`);
  await page.getByRole("button", { name: "Add to cart", exact: true }).click();
  await page.goto(`${store}/cart`);
  await page.getByRole("link", { name: "Checkout", exact: true }).click();
  await expect(page).toHaveURL(`${store}/checkout`);

  // A step has to be filled in before the next one opens.
  await expect(openStep(page)).toHaveText("Step 1 of 3: Delivery");
  await goOn(page);
  await expect(page.getByText("Choose your region.")).toBeVisible();
  await expect(page.getByRole("combobox", { name: /Region/ })).toBeFocused();
  await expect(page.getByRole("textbox", { name: "Full name" })).toHaveCount(0);

  await page.getByRole("combobox", { name: /Region/ }).selectOption("Greater Accra");
  await page.getByRole("textbox", { name: "City / town" }).fill("Accra");
  await page.getByRole("textbox", { name: "Area or street address" }).fill("Spintex");
  await goOn(page);
  await expect(openStep(page)).toHaveText("Step 2 of 3: Your details");
  await expect(openStep(page)).toBeFocused();
  await expect(page.getByText("Spintex, Accra")).toBeVisible();

  await goOn(page);
  await expect(page.getByText("Enter your full name.")).toBeVisible();
  await fillContact(page);
  await goOn(page);
  await expect(openStep(page)).toHaveText("Step 3 of 3: Check and send");

  await page.getByRole("checkbox", { name: "It works with my device" }).check();
  await page.getByRole("textbox", { name: "Which device do you have?" }).fill("iPhone 13");
  await page.getByRole("checkbox", { name: "Warranty and returns" }).check();

  // Changing one step leads straight back to the last one.
  await page.getByRole("button", { name: "Change delivery" }).click();
  await expect(page.getByRole("textbox", { name: "City / town" })).toHaveValue("Accra");
  await page.getByRole("radio", { name: /Self pickup/ }).check({ force: true });
  await goOn(page);
  await expect(openStep(page)).toHaveText("Step 3 of 3: Check and send");

  const message = await sendCheckout(page);
  expect(message).toContain("• 1 x Wireless Earbuds: GH₵350.00");
  expect(message).toContain("Self pickup");
  expect(message).not.toContain("Spintex");
  expect(message).toContain(
    "Please also confirm:\n• Warranty and returns\n• It works with my device: iPhone 13",
  );

  await expect(page).toHaveURL(`${store}/order`);
  await confirmSent(page, "Kojo's Gadgets");
  const details = page.getByRole("region", { name: "Order details" });
  await expect(details).toContainText("It works with my device: iPhone 13");
  await expect(details).toContainText(/DW-\w{6}/);
  // The checkout has nothing left to order.
  await page.goto(`${store}/checkout`);
  await expect(page.getByRole("heading", { level: 1, name: "Your cart is empty" })).toBeVisible();
});

test("a store in this design that sells something else is asked other questions", async ({ page }) => {
  const fashionStore = findStorefront("amasfashion");
  if (fashionStore === undefined) {
    throw new Error("Ama's Fashion is missing");
  }
  const saved = {
    version: 1,
    websites: { [fashionStore.slug]: { ...websiteFor(fashionStore), templateId: "tech" } },
  };
  await page.addInitScript(
    (websites) => localStorage.setItem("dwadie-websites", websites),
    JSON.stringify(saved),
  );

  await page.goto("/amasfashion/checkout?product=ankara-dress&option=M&quantity=1");
  await expect(openStep(page)).toHaveText("Step 1 of 3: Delivery");
  await page.getByRole("radio", { name: /Self pickup/ }).check({ force: true });
  await goOn(page);
  await fillContact(page);
  await goOn(page);
  await expect(page.getByRole("checkbox", { name: "How returns work" })).toBeVisible();
  await expect(page.getByRole("main").getByText(/device|warranty|in the box/i)).toHaveCount(0);

  // One product ordered at once has no cart to edit or take items out of.
  await expect(page.getByRole("link", { name: "Edit cart" })).toHaveCount(0);
  expect(await sendCheckout(page)).toContain("1 x Ankara Dress (M)");
  await expect(page).toHaveURL("/amasfashion/order");
  await expect(page.getByRole("region", { name: "Order details" })).toBeVisible();
  await expect(page.getByText("takes these items out")).toHaveCount(0);
});
