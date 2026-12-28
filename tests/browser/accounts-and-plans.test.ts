import { formatCedis } from "@/lib/format-price";
import { planWithId } from "@/lib/pricing";
import { expect, test } from "./site-test";

// Signing in, opening a store and Dwadie's plans.

const growthPrice = formatCedis(planWithId("growth").monthlyPrice);

test("signing in with the sample account, and with a wrong password", async ({ page }) => {
  await page.goto("/sign-in");
  await page.getByLabel(/email/i).fill("ama@example.com");
  await page.locator("input[type=password]").fill("wrong");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page.getByText(/don't match an account/)).toBeVisible();

  await page.locator("input[type=password]").fill("Password123");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page).toHaveURL("/dashboard/amasfashion");
});

test("a new store can't use an address that is taken", async ({ page }) => {
  await page.goto("/onboarding");
  const link = page.getByLabel(/store link/i).first();
  for (const taken of ["marketplace", "amasfashion"]) {
    await link.fill(taken);
    await page.getByRole("button", { name: /continue|next/i }).first().click();
    await expect(link).toHaveAttribute("aria-invalid", "true");
  }
});

for (const address of ["/start-selling", "/dashboard/amasfashion/subscription", "/admin/plans"]) {
  test(`${address} shows the Growth plan's price`, async ({ page }) => {
    await page.goto(address);
    await expect(page.getByRole("main").getByText(growthPrice).first()).toBeVisible();
  });
}

test("upgrading the plan", async ({ page }) => {
  await page.goto("/dashboard/amasfashion/subscription");
  await page.getByRole("button", { name: "Upgrade to Business" }).click();
  await page.getByRole("dialog").getByRole("button", { name: /upgrade|confirm/i }).click();
  await expect(page.getByRole("heading", { name: "Business plan" })).toBeVisible();
});
