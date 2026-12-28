import { expect, test } from "./site-test";

// The dashboard's overview: the performance chart (18.7), and the best day
// and product (18.8).

test("the bars' figures show when pointed at, and as a table", async ({ page }) => {
  await page.goto("/dashboard/amasfashion");
  const card = page.getByRole("region", { name: "Storefront performance" });
  const chart = card.getByRole("img", { name: "Product views and store visits, last 30 days" });
  // The last pair of bars.
  const box = await chart.boundingBox();
  await chart.hover({ position: { x: (box?.width ?? 0) - 20, y: 100 } });
  await expect(card.getByText("Dec 8 to Dec 12")).toBeVisible();

  // Another period starts without a chosen pair.
  await card.getByRole("combobox").selectOption("Last 7 days");
  await expect(card.getByText("Dec 8 to Dec 12")).toBeHidden();

  await card.getByRole("button", { name: "View as table" }).click();
  await expect(card.getByRole("row")).toHaveCount(8);
});

test("the overview says which day and product do best", async ({ page }) => {
  await page.goto("/dashboard/amasfashion");
  const card = page.getByRole("region", { name: "Your best day and product" });
  await expect(card.getByText("About 10 clicks every Saturday")).toBeVisible();
  await expect(card.getByText("42 clicks, most on Saturdays")).toBeVisible();
  await expect(card.getByRole("listitem")).toHaveCount(7);
  await expect(card.getByRole("listitem").first()).toContainText("Monday: about 4");

  const topProducts = page.getByRole("region", { name: "Top performing products" });
  await expect(topProducts.getByRole("row", { name: /Kente Top/ })).toContainText("Best on Fridays");
});
