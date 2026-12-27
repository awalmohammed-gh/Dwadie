import type { Page } from "@playwright/test";
import { websiteFor } from "@/lib/store-website";
import { findStorefront } from "@/lib/storefront";
import { confirmSent, expect, sendCheckout, test, whatsAppMessage } from "./site-test";

// A Fragrance store from its homepage to the page after sending an order, and
// the same design on a store that sells something else.

const store = "/scentatelier";

async function fillContact(page: Page) {
  await page.getByRole("textbox", { name: "Full name" }).fill("Kwame Mensah");
  await page.getByRole("textbox", { name: "WhatsApp number" }).fill("054 123 4567");
}

test("the homepage leads to a scent, which the shop is then filtered by", async ({ page }) => {
  await page.goto(store);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Find your signature scent.");
  for (const name of ["Shop by collection", "Fragrance offers", "Bestsellers", "New arrivals"]) {
    await expect(page.getByRole("region", { name })).toBeVisible();
  }

  await page
    .getByRole("region", { name: "Shop by scent" })
    .getByRole("link", { name: /Woody/ })
    .click();
  await expect(page).toHaveURL(`${store}/shop?scent=Woody`);
  await expect(page.getByRole("heading", { level: 1, name: "All fragrances" })).toBeVisible();
  const products = page.getByRole("list", { name: "Scent Atelier products" }).getByRole("article");
  await expect(products).toHaveCount(6);
});

test("an order goes out on WhatsApp, then has a page of its own", async ({ page }) => {
  await page.goto(`${store}/products/rose-elixir`);
  await page.getByRole("button", { name: "Increase quantity" }).click();
  await page.getByRole("button", { name: "Add to bag", exact: true }).click();
  await expect(page.getByText("2 x Rose Elixir added.")).toBeVisible();
  await page.goto(`${store}/cart`);
  await page.getByRole("link", { name: "Proceed to checkout" }).click();
  await expect(page).toHaveURL(`${store}/checkout`);

  const summary = page.getByRole("region", { name: "Order summary" });
  await expect(summary.getByText("Rose Elixir")).toBeVisible();
  await expect(summary.getByText("Confirmed by seller")).toBeVisible();

  // Nothing is sent until the details are complete.
  await page.getByRole("button", { name: "Send order via WhatsApp" }).click();
  await expect(page.getByText("Enter your full name.")).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Full name" })).toBeFocused();

  await fillContact(page);
  await page.getByRole("textbox", { name: /Order notes/ }).fill("It's a gift.");
  // The notes stay when the address makes way for where to collect.
  await page.getByRole("radio", { name: /Self pickup/ }).check();
  await expect(page.getByRole("heading", { name: "Where to collect" })).toBeVisible();
  await expect(summary.getByText("None for pickup")).toBeVisible();
  const message = await sendCheckout(page);
  expect(message).toContain("• 2 x Rose Elixir: GH₵390.00");
  expect(message).toContain("Notes: It's a gift.");

  await expect(page).toHaveURL(`${store}/order`);
  const receipt = page.getByRole("region", { name: "Your order" }).filter({ visible: true });
  await expect(receipt.getByText("2 x Rose Elixir")).toBeVisible();
  await expect(receipt.getByText("It's a gift.")).toBeVisible();
  const reference = /Order reference: (DW-\w{6})/.exec(message)?.[1] ?? "missing";
  await expect(receipt.getByText(reference)).toBeVisible();

  // Only "I have sent it" takes the perfume out of the bag.
  await expect(page.getByRole("link", { name: "Bag, 2 items" }).filter({ visible: true })).toBeVisible();
  await confirmSent(page, "Scent Atelier");
  await expect(page.getByRole("link", { name: "Bag, 2 items" })).toHaveCount(0);
  const chat = await whatsAppMessage(page, /^Continue in WhatsApp/);
  expect(chat).toBe(`Hello Scent Atelier! This is about my order ${reference}.`);
  expect(await whatsAppMessage(page, /^Open the order again/)).toBe(message);

  // The order isn't saved, so a refresh says so instead of making one up.
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("There is no order to show");
});

test("Buy now orders one perfume, with its size, and leaves the bag alone", async ({ page }) => {
  await page.goto(`${store}/products/bloom-atelier`);
  await page.getByRole("radio", { name: "50 ml" }).check({ force: true });
  await page.getByRole("link", { name: "Buy now" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Checkout" })).toBeVisible();

  await fillContact(page);
  await page.getByRole("radio", { name: /Self pickup/ }).check();
  expect(await sendCheckout(page)).toContain("• 1 x Bloom Atelier (50 ml): GH₵185.00");
  await expect(page).toHaveURL(`${store}/order`);
  await expect(page.getByRole("button", { name: "I have sent it" })).toBeVisible();
  await expect(page.getByText("takes these items out")).toHaveCount(0);
});

test("another vendor in this design keeps their words and their choices", async ({ page }) => {
  const fashionStore = findStorefront("amasfashion");
  if (fashionStore === undefined) {
    throw new Error("Ama's Fashion is missing");
  }
  const website = websiteFor(fashionStore);
  const saved = {
    version: 1,
    websites: { [fashionStore.slug]: { ...website, templateId: "fragrance" } },
  };
  await page.addInitScript(
    (websites) => localStorage.setItem("dwadie-websites", websites),
    JSON.stringify(saved),
  );

  await page.goto("/amasfashion");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(website.hero.heading);
  await expect(page.getByRole("region", { name: "Shop by category" })).toBeVisible();
  await expect(page.getByRole("region", { name: "Shop by scent" })).toHaveCount(0);
  await expect(page.getByRole("main").getByText(/fragrance|perfume|scent/i)).toHaveCount(0);

  // The checkout follows the design as well.
  await page.goto("/amasfashion/checkout");
  await expect(page.getByRole("link", { name: "Go to the shop" })).toBeVisible();
});
