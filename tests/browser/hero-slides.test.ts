import type { Page } from "@playwright/test";
import { expect, test } from "./site-test";

// The sliding banner at the top of the homepage (17.48). The clock is the
// test's own, so nothing waits for real seconds.

function banner(page: Page) {
  return page.getByRole("group", { name: "Highlights" });
}

/** The slide that shows, once it has glided to its place. The others are inert:
    nobody can reach them. */
async function expectSlide(page: Page, number: number, title: string | RegExp) {
  const slide = banner(page).locator("[aria-roledescription=slide]:not([inert])");
  await expect(slide).toHaveCount(1);
  await expect(slide).toHaveAccessibleName(`${number} of 5`);
  await expect(slide.getByRole("heading", { level: 2 })).toHaveText(title);
  const bannerLeft = (await banner(page).boundingBox())!.x;
  await expect.poll(async () => Math.round((await slide.boundingBox())!.x - bannerLeft)).toBe(0);
}

test("the slides change on a timer, and start again after the last", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  await expectSlide(page, 1, "Shop Ghana's local sellers in one place.");
  await expect(banner(page).getByRole("button", { name: /pause|play/i })).toHaveCount(0);

  // Pressing an arrow shows that the page has started. It also starts the
  // 6 seconds again.
  await banner(page).getByRole("button", { name: "Next slide" }).click();
  await expectSlide(page, 2, /tech/i);
  await page.mouse.move(0, 0);

  for (const [number, title] of [[3, /boutiques/], [4, /skincare/], [5, /Sell your products/], [1, /local sellers/]] as const) {
    await page.clock.runFor(6000);
    await expectSlide(page, number, title);
  }
});

test("the slides wait while the mouse is on a slide's button", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  await banner(page).getByRole("button", { name: "Slide 3: Fashion" }).click();
  await expectSlide(page, 3, /boutiques/);
  await expect(banner(page).getByRole("button", { name: "Slide 3: Fashion" })).toHaveAttribute("aria-current", "true");

  await banner(page).getByRole("link", { name: "Shop fashion" }).hover();
  await page.clock.runFor(20_000);
  await expectSlide(page, 3, /boutiques/);

  await banner(page).getByRole("button", { name: "Previous slide" }).click();
  await expectSlide(page, 2, /tech/i);
  await banner(page).getByRole("button", { name: "Slide 5: Selling on Dwadie" }).click();
  await banner(page).getByRole("link", { name: "Start selling" }).click();
  await expect(page).toHaveURL("/start-selling");
});

test("the banner can't be scrolled out of its place", async ({ page }) => {
  await page.goto("/");
  // What a browser does to reach something in a slide that is off to the side.
  await banner(page).getByRole("link", { name: "Shop tech", includeHidden: true }).evaluate((link) => {
    link.scrollIntoView({ inline: "center" });
  });
  await expectSlide(page, 1, /local sellers/);
});

test("with less motion, only the customer moves the slides", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await page.goto("/");
  await banner(page).getByRole("button", { name: "Next slide" }).click();
  await expectSlide(page, 2, /tech/i);
  await page.mouse.move(0, 0);
  await page.clock.runFor(20_000);
  await expectSlide(page, 2, /tech/i);
});
