import { test as base, expect, type Locator, type Page } from "@playwright/test";

// The browser tests' `test`: Playwright's own, which also fails a test when
// any page it opened reported an error, even if everything looked right.

type SiteFixtures = {
  /** An error this test means to cause, such as opening a missing page. */
  expectedError: RegExp | undefined;
  noPageErrors: void;
};

export const test = base.extend<SiteFixtures>({
  expectedError: [undefined, { option: true }],
  noPageErrors: [
    async ({ context, expectedError }, use) => {
      const errors: string[] = [];
      context.on("weberror", (error) => errors.push(error.error().message));
      context.on("console", (message) => {
        if (message.type() === "error") {
          errors.push(`${message.page()?.url()}: ${message.text()}`);
        }
      });
      await use();
      const unexpected = errors.filter((error) => expectedError?.test(error) !== true);
      expect(unexpected, "errors the pages reported").toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

/** The heading of the page shown for a wrong address (app/not-found.tsx). */
export const notFoundHeading = "We can't find that page";

/** Opens a page with an editor form and waits until it can be typed in: it
    is held still while it reads what this browser saved (SavedWebsite). */
export async function openEditor(page: Page, address: string) {
  await page.goto(address);
  await expect(page.getByRole("button", { name: "Save changes" })).toBeVisible();
  await expect(page.locator("[inert] form")).toHaveCount(0);
}

/** Presses a choice drawn as a card or button, whose real radio or checkbox is
    hidden. The card is pressed, as a person would, once it stands still:
    pressing the hidden one missed it on a slow computer. */
export async function choose(option: Locator, { checked = true } = {}) {
  await option.locator("xpath=ancestor::label").click();
  await expect(option).toBeChecked({ checked });
}

export async function saveChanges(page: Page) {
  await page.getByRole("button", { name: "Save changes" }).click();
  // Next.js keeps the pages left behind, so only the one in front is read.
  await expect(page.getByText("Changes saved.").filter({ visible: true })).toBeVisible();
}

/** The message in a WhatsApp link. The link is read, never opened. A product
    can be in two rows of the homepage, because "Today's deals" changes every
    day, so the first link is read. */
export async function whatsAppMessage(page: Page, linkName: RegExp): Promise<string> {
  const href = await page.getByRole("link", { name: linkName }).first().getAttribute("href");
  const link = new URL(href ?? "");
  expect(link.hostname).toBe("wa.me");
  return link.searchParams.get("text") ?? "";
}

/** Presses the checkout's send button and reads the message in the WhatsApp
    tab it opens. A blank page stands in for WhatsApp. The stores' own
    checkouts and the marketplace's name the button differently. */
export async function sendCheckout(
  page: Page,
  buttonName = "Send order via WhatsApp",
): Promise<string> {
  await page.context().route("https://wa.me/**", (route) => route.fulfill({ body: "" }));
  const newTab = page.waitForEvent("popup");
  await page.getByRole("button", { name: buttonName }).click();
  const whatsApp = await newTab;
  await whatsApp.waitForURL("https://wa.me/**");
  const message = new URL(whatsApp.url()).searchParams.get("text") ?? "";
  await whatsApp.close();
  return message;
}

/** On the page after checkout (18.4): the shopper says the message is sent,
    and the page waits for the shop. */
export async function confirmSent(page: Page, vendors: string) {
  await expect(page.getByRole("heading", { name: "One step left: press send in WhatsApp" })).toBeFocused();
  await page.getByRole("button", { name: "I have sent it" }).click();
  await expect(page.getByRole("heading", { name: `Waiting for ${vendors} to confirm` })).toBeFocused();
  await expect(page.getByRole("listitem").filter({ hasText: "You sent the order" })).toBeVisible();
}

/** Pictures already in the project, used as a vendor's own. */
export const samplePictures = {
  logo: "public/images/landing/product-gold-earrings.jpg",
  cover: "public/images/marketplace/hero-banner.jpg",
};

/** A picture this browser saved, rather than one that came with the site. */
export const savedPicture = /^data:image\/jpeg/;
