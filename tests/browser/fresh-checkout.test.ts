import type { Page } from "@playwright/test";
import { websiteFor } from "@/lib/store-website";
import { findStorefront } from "@/lib/storefront";
import { confirmSent, expect, sendCheckout, test } from "./site-test";

// A Fresh store's checkout (17.41): the cart leads to it, the basket is
// changed on it, and it works for a store that sells something else.

const store = "/kofissnacks";

async function addToCart(page: Page, products: string[]) {
  await page.goto(`${store}/shop`);
  for (const product of products) {
    await page.getByRole("button", { name: `Add to Cart, ${product}` }).click();
  }
}

async function fillContact(page: Page) {
  await page.getByRole("textbox", { name: "Full name" }).fill("Kwame Mensah");
  await page.getByRole("textbox", { name: "WhatsApp number" }).fill("054 123 4567");
}

test("the cart leads to a checkout where the basket can still be changed", async ({ page }) => {
  await addToCart(page, ["Fresh Vine Tomatoes (1kg)", "Gari (5kg)"]);
  await page.goto(`${store}/cart`);
  await page.getByRole("link", { name: "Checkout", exact: true }).click();
  await expect(page).toHaveURL(`${store}/checkout`);

  const basket = page.getByRole("region", { name: "Your basket" });
  await expect(basket.getByText("2 items")).toBeVisible();
  await basket
    .getByRole("group", { name: "Quantity of Fresh Vine Tomatoes (1kg)" })
    .getByRole("button", { name: "Increase quantity" })
    .click();
  await expect(basket.getByText("3 items")).toBeVisible();
  await basket.getByRole("button", { name: "Remove Gari (5kg) from your basket" }).click();
  await expect(basket.getByText("2 items")).toBeVisible();
  await expect(basket.getByRole("heading", { name: "Your basket" })).toBeFocused();

  // Nothing is sent until the details are complete, the address first.
  await page.getByRole("button", { name: "Send order via WhatsApp" }).click();
  await expect(page.getByText("Enter your full name.")).toBeVisible();
  await expect(page.getByRole("combobox", { name: /Region/ })).toBeFocused();

  await page.getByRole("combobox", { name: /Region/ }).selectOption("Greater Accra");
  await page.getByRole("textbox", { name: "City / town" }).fill("Accra");
  await page.getByRole("textbox", { name: "Area or street address" }).fill("Spintex");
  await fillContact(page);
  await expect(page.getByRole("radio", { name: "Message me first" })).toBeChecked();
  await page.getByRole("radio", { name: "Leave it out" }).check({ force: true });
  await page.getByRole("textbox", { name: /Anything they should know/ }).fill("Not too soft");

  const message = await sendCheckout(page);
  expect(message).toContain("• 2 x Fresh Vine Tomatoes (1kg): GH₵48.00");
  expect(message).not.toContain("Gari");
  expect(message).toContain("Spintex");
  expect(message).toContain("If an item runs out: please leave it out.");
  expect(message).toContain("Notes: Not too soft");

  await expect(page).toHaveURL(`${store}/order`);
  await confirmSent(page, "Kofi's Snacks");
  const slip = page.getByRole("region", { name: "Your order", exact: true }).filter({ visible: true });
  await expect(slip).toContainText("2 x Fresh Vine Tomatoes (1kg)");
  await expect(slip).toContainText("Leave it out");
  // The checkout has nothing left to order.
  await page.goto(`${store}/checkout`);
  await expect(page.getByRole("heading", { level: 1, name: "Your basket is empty" })).toBeVisible();
});

test("pickup asks for no address", async ({ page }) => {
  await addToCart(page, ["Gari (5kg)"]);
  await page.goto(`${store}/checkout`);
  await page.getByRole("radio", { name: "Pickup" }).check({ force: true });
  await expect(page.getByRole("region", { name: "Where to deliver" })).toHaveCount(0);
  await expect(page.getByRole("region", { name: "Where to collect" })).toContainText("Accra");

  await fillContact(page);
  const message = await sendCheckout(page);
  expect(message).toContain("Self pickup");
  expect(message).toContain("If an item runs out: please message me first.");
});

test("a store in this design that sells something else has no grocery words", async ({ page }) => {
  const fashionStore = findStorefront("amasfashion");
  if (fashionStore === undefined) {
    throw new Error("Ama's Fashion is missing");
  }
  const saved = {
    version: 1,
    websites: { [fashionStore.slug]: { ...websiteFor(fashionStore), templateId: "fresh" } },
  };
  await page.addInitScript(
    (websites) => localStorage.setItem("dwadie-websites", websites),
    JSON.stringify(saved),
  );

  await page.goto("/amasfashion/checkout?product=ankara-dress&option=M&quantity=1");
  await expect(page.getByRole("region", { name: "Your basket" })).toContainText("Ankara Dress");
  await expect(page.getByRole("main").getByText(/grocer|food|ripe|fresh/i)).toHaveCount(0);
  // One product ordered at once isn't changed here.
  await expect(page.getByRole("button", { name: "Increase quantity" })).toHaveCount(0);
});
