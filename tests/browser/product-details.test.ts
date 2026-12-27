import type { Page } from "@playwright/test";
import { choose, expect, test } from "./site-test";

// What the vendor filled in and how many are left, on every product page (18.3).

function quantity(page: Page) {
  return page.getByRole("group", { name: "Quantity", exact: true });
}

/** The quantity is this many, and it can't go up. */
async function expectMost(page: Page, most: string) {
  await expect(quantity(page).getByRole("status")).toHaveText(most);
  await expect(quantity(page).getByRole("button", { name: "Increase quantity" })).toHaveAttribute(
    "aria-disabled",
    "true",
  );
}

async function chooseMore(page: Page, times: number) {
  for (let press = 0; press < times; press += 1) {
    await quantity(page).getByRole("button", { name: "Increase quantity" }).click();
  }
}

/** One page for each design that has its own section. */
const sections = [
  {
    address: "/amasfashion/products/ankara-dress",
    heading: "Details",
    answers: ["100% cotton Ankara wax print", "Hand wash in cold water"],
  },
  {
    address: "/kojosgadgets/products/smartwatch",
    heading: "Specifications",
    answers: ["1.96 inches", "Watch, strap and charging cable"],
  },
  {
    address: "/bolgaweavers/products/woven-basket",
    heading: "About this piece",
    answers: ["Elephant grass and leather", "40 x 30 cm"],
  },
  {
    address: "/kofissnacks/products/gari-5kg",
    heading: "Good to know",
    answers: ["In a dry place, tightly closed", "Cassava"],
  },
];

for (const { address, heading, answers } of sections) {
  test(`${address} shows the vendor's details`, async ({ page }) => {
    await page.goto(address);
    const section = page.getByRole("region", { name: heading, exact: true });
    for (const answer of answers) {
      await expect(section).toContainText(answer);
    }
  });
}

test("a Beauty product has tabs for its ingredients and how to use it", async ({ page }) => {
  await page.goto("/abenasnaturals/products/shea-butter");
  const about = page.getByRole("region", { name: "About this product" });
  await expect(about.getByRole("tabpanel")).toContainText("Skin type");
  await about.getByRole("tab", { name: "Ingredients" }).click();
  await expect(about.getByRole("tabpanel")).toHaveText("Unrefined shea butter");
  await page.keyboard.press("ArrowRight");
  await expect(about.getByRole("tab", { name: "How to use" })).toBeFocused();
  await expect(about.getByRole("tabpanel")).toContainText("Warm a little");
});

test("the stock and the quantity follow the chosen size", async ({ page }) => {
  await page.goto("/amasfashion/products/ankara-dress");
  await choose(page.getByRole("radio", { name: "M", exact: true }));
  await expect(page.getByText("In stock", { exact: true })).toBeVisible();
  await chooseMore(page, 5);
  await expect(quantity(page).getByRole("status")).toHaveText("6");

  // Only 4 are left in L, so 6 becomes 4 and can't go up.
  await choose(page.getByRole("radio", { name: "L", exact: true }));
  await expect(page.getByText("Only 4 left in this size")).toBeVisible();
  await expectMost(page, "4");
  await page.getByRole("button", { name: "Add to cart", exact: true }).click();
  await expect(page.getByText("Added 4 x Ankara Dress (L) to your cart.")).toBeVisible();
});

test("a perfume shows the stock of the chosen bottle", async ({ page }) => {
  await page.goto("/scentatelier/products/bloom-atelier");
  await expect(page.getByText("In stock", { exact: true })).toBeVisible();
  await choose(page.getByRole("radio", { name: "50 ml", exact: true }));
  await expect(page.getByText("Only 2 left in this size")).toBeVisible();
});

test("a shop that fills in nothing shows no empty section and no stock", async ({ page }) => {
  await page.goto("/hoodhub/products/leather-sandals");
  await expect(page.getByRole("heading", { level: 1, name: "Leather Sandals" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Description", exact: true })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /^(Details|Specifications|About this piece|Good to know)$/ }),
  ).toHaveCount(0);
  await expect(page.getByText(/^(In stock|Only \d+ left)/)).toHaveCount(0);
});

test("the marketplace shows the same details and stock", async ({ page }) => {
  await page.goto("/marketplace/amasfashion/ankara-dress");
  await choose(page.getByRole("radio", { name: "L", exact: true }));
  await expect(page.getByText("Only 4 left in this size")).toBeVisible();
  await chooseMore(page, 3);
  await expectMost(page, "4");

  await page.getByRole("tab", { name: "Specifications" }).click();
  const specifications = page.getByRole("tabpanel", { name: "Specifications" });
  await expect(specifications).toContainText("100% cotton Ankara wax print");
  await expect(specifications).toContainText("S, M, L, XL");
});
