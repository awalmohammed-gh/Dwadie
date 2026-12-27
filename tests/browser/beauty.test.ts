import type { Page } from "@playwright/test";
import { confirmSent, expect, sendCheckout, test } from "./site-test";

// A Beauty store from its shop to the WhatsApp message (17.35).

const store = "/abenasnaturals";

function shopProducts(page: Page) {
  return page.getByRole("list", { name: "Abena's Naturals products" }).getByRole("article");
}

async function fillContact(page: Page) {
  await page.getByRole("textbox", { name: "Full name" }).fill("Kwame Mensah");
  await page.getByRole("textbox", { name: "WhatsApp number" }).fill("054 123 4567");
}

test("a bag goes to the store's own checkout and out on WhatsApp", async ({ page }) => {
  await page.goto(`${store}/products/shea-butter`);
  await page.getByRole("button", { name: "Increase quantity" }).click();
  await page.getByRole("button", { name: "Add to bag", exact: true }).click();
  await expect(page.getByText("2 x Shea Butter added.")).toBeVisible();
  await page.getByRole("link", { name: "View bag" }).click();

  await expect(page.getByRole("heading", { level: 1, name: "Shopping bag" })).toBeVisible();
  const summary = page.getByRole("region", { name: "Order summary" });
  await expect(summary.getByText("GH₵130.00").first()).toBeVisible();
  await summary.getByRole("link", { name: "Proceed to checkout" }).click();
  await expect(page).toHaveURL(`${store}/checkout`);

  // Nothing is sent until the details are complete.
  await page.getByRole("button", { name: "Send order via WhatsApp" }).click();
  await expect(page.getByText("Enter your full name.")).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Full name" })).toBeFocused();

  await fillContact(page);
  await page.getByRole("radio", { name: /Self pickup/ }).check();
  const message = await sendCheckout(page);
  expect(message).toContain("• 2 x Shea Butter: GH₵130.00");
  expect(message).toContain("Self pickup");

  await expect(page).toHaveURL(`${store}/order`);
  await confirmSent(page, "Abena's Naturals");
  const order = page.getByRole("region", { name: "Your order", exact: true });
  await expect(order.filter({ visible: true })).toContainText("GH₵130.00");
  // The checkout has nothing left to order.
  await page.goto(`${store}/checkout`);
  await expect(page.getByRole("heading", { name: "Your shopping bag is empty" })).toBeVisible();
});

test("Buy now orders one product and leaves the bag alone", async ({ page }) => {
  await page.goto(`${store}/products/shea-oil`);
  await page.getByRole("link", { name: "Buy now" }).click();
  await expect(page).toHaveURL(`${store}/checkout?product=shea-oil&quantity=1`);
  await expect(page.getByRole("link", { name: "Back to product" })).toBeVisible();

  await page.goto(`${store}/cart`);
  await expect(page.getByText("There is nothing in it yet.")).toBeVisible();
});

test("an item can be taken out of the bag", async ({ page }) => {
  await page.goto(`${store}/products/shea-butter`);
  await page.getByRole("button", { name: "Add to bag", exact: true }).click();
  await page.goto(`${store}/cart`);
  await page.getByRole("button", { name: "Remove Shea Butter from your bag" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Shopping bag" })).toBeFocused();
  await expect(page.getByText("There is nothing in it yet.")).toBeVisible();
});

test("the shop's pages and order are in the address", async ({ page }) => {
  await page.goto(`${store}/shop`);
  await expect(shopProducts(page)).toHaveCount(8);
  await page.getByRole("link", { name: "Next page" }).click();
  await expect(page).toHaveURL(`${store}/shop?page=2`);
  await expect(shopProducts(page)).toHaveCount(5);
  await expect(page.getByText("Showing 9 to 13 of 13 products")).toBeVisible();

  // A new order starts from the first page, and a reload keeps it.
  await page.getByLabel("Sort by").selectOption("price-low-high");
  await expect(page).toHaveURL(`${store}/shop?sort=price-low-high`);
  await page.reload();
  await expect(shopProducts(page).first()).toContainText("Shea Oil");
});

test("the shop can be filtered, and cleared again", async ({ page, isMobile }) => {
  await page.goto(`${store}/shop`);
  const isSheet = isMobile || (page.viewportSize()?.width ?? 0) < 1280;
  if (isSheet) {
    await page.getByRole("button", { name: "Filters" }).click();
  }

  await page.getByRole("checkbox", { name: "On sale, 5 items" }).check();
  await expect(page).toHaveURL(`${store}/shop?offers=1`);
  if (isSheet) {
    await page.getByRole("button", { name: "Show 5 products" }).click();
  }
  await expect(shopProducts(page)).toHaveCount(5);

  await page.goto(`${store}/shop?max=10`);
  await expect(page.getByRole("heading", { name: "Nothing fits these filters" })).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(shopProducts(page)).toHaveCount(8);
});

test("every page has the same footer", async ({ page }) => {
  async function footerWords(address: string) {
    await page.goto(address);
    return page.getByRole("contentinfo").innerText();
  }

  const homepageFooter = await footerWords(store);
  for (const path of ["/shop", "/products/shea-butter", "/cart", "/checkout", "/order", "/about"]) {
    expect(await footerWords(store + path), path).toBe(homepageFooter);
  }
});
