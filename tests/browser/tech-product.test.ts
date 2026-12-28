import { websiteFor } from "@/lib/store-website";
import { findStorefront } from "@/lib/storefront";
import { choose, expect, test } from "./site-test";

// A Tech store's own product page and cart (19.1).

const store = "/kojosgadgets";

test("the details buyers compare most stand beside the price", async ({ page }) => {
  await page.goto(`${store}/products/everyday-work-laptop`);
  const beside = page.getByLabel("Key details");
  await expect(beside).toContainText("Storage256 GB SSD");
  await expect(beside).toContainText("Memory (RAM)8 GB");
  await expect(beside.getByRole("term")).toHaveCount(3);
  await expect(page.getByText("Only 2 left")).toBeVisible();

  // Every answer is in the specifications.
  const specifications = page.getByRole("region", { name: "Specifications" });
  await expect(specifications.getByRole("term")).toHaveCount(6);
  await expect(specifications).toContainText("Laptop and charger");
  await expect(page.getByRole("region", { name: "Description" })).toContainText("anti-glare");
  await expect(page.getByRole("region", { name: "Buying from us" })).toContainText(
    "Returns and exchanges",
  );
});

test("a product without details has no empty parts", async ({ page }) => {
  await page.goto(`${store}/products/charger-and-cable-set`);
  await expect(page.getByRole("region", { name: "Description" })).toBeVisible();
  await expect(page.getByRole("region", { name: "Specifications" })).toHaveCount(0);
  await expect(page.getByLabel("Key details")).toHaveCount(0);
  await expect(page.getByText(/^You save/)).toHaveCount(0);
});

test("from the product page to the cart, and on to the checkout", async ({ page }) => {
  await page.goto(`${store}/products/wireless-earbuds`);
  await expect(page.getByText("You save GH₵190.00 (35%)")).toBeVisible();
  await page.getByRole("button", { name: "Increase quantity" }).click();
  await page.getByRole("button", { name: "Add to cart", exact: true }).click();
  await expect(page.getByText("Added 2 x Wireless Earbuds to your cart.")).toBeVisible();
  await page.getByRole("link", { name: "View cart" }).click();
  await expect(page).toHaveURL(`${store}/cart`);

  // The item names its details, and the row below never repeats it.
  const items = page.getByRole("region", { name: "In your cart" });
  await expect(items).toContainText("Battery: Up to 20 hours with the case, Condition: New");
  await expect(items).toContainText("GH₵350.00 each");
  const summary = page.getByRole("region", { name: "Order summary" });
  await expect(summary).toContainText("Items totalGH₵700.00");
  const more = page.getByRole("region", { name: "More from Kojo's Gadgets" });
  await expect(more.getByRole("listitem")).toHaveCount(5);
  await expect(more.getByRole("link", { name: "Wireless Earbuds" })).toHaveCount(0);

  await more.getByRole("button", { name: "Add to cart, Bluetooth Speaker" }).click();
  await expect(items.getByRole("listitem")).toHaveCount(2);
  await expect(summary).toContainText("Items totalGH₵1,020.00");
  await items.getByRole("button", { name: "Remove Bluetooth Speaker from your cart" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Your cart" })).toBeFocused();

  await summary.getByRole("link", { name: "Checkout", exact: true }).click();
  await expect(page).toHaveURL(`${store}/checkout`);
});

test("an emptied cart leads back to the shop", async ({ page }) => {
  await page.goto(`${store}/products/smartwatch`);
  await page.getByRole("button", { name: "Add to cart", exact: true }).click();
  await page.getByRole("link", { name: "View cart" }).click();
  await page.getByRole("button", { name: "Clear cart" }).click();
  await expect(page.getByText("Your cart is empty.")).toBeVisible();
  await expect(page.getByRole("region", { name: "Order summary" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Shop all products" })).toHaveAttribute(
    "href",
    `${store}/shop`,
  );
});

test("a shop with sizes and colours can use the design too", async ({ page }) => {
  const hoodHub = findStorefront("hoodhub");
  if (hoodHub === undefined) {
    throw new Error("The sample store is missing.");
  }
  const websites = { hoodhub: { ...websiteFor(hoodHub), templateId: "tech" } };
  await page.addInitScript(
    (saved) => localStorage.setItem("dwadie-websites", saved),
    JSON.stringify({ version: 1, websites }),
  );
  await page.goto("/hoodhub/products/classic-low-sneakers");
  await expect(page.getByRole("region", { name: "Buying from us" })).toBeVisible();

  await page.getByRole("button", { name: "Photo 2 of 4" }).click();
  await expect(page.getByRole("img", { name: /photo 2 of 4$/ })).toBeVisible();
  await choose(page.getByRole("radio", { name: "42", exact: true }));
  await page.getByRole("button", { name: "Add to cart", exact: true }).click();
  await page.getByRole("link", { name: "View cart" }).click();
  await expect(page.getByRole("region", { name: "In your cart" })).toContainText(
    "Colour: White/Burgundy, EU Shoe Size: 42",
  );
});
