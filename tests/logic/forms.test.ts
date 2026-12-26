import { readdirSync } from "node:fs";
import { expect, test } from "@playwright/test";
import {
  checkEmail,
  checkNewPassword,
  checkPasswordsMatch,
  checkPhone,
} from "@/lib/auth-validation";
import { checkStoreSlug, makeSlug, tidySlugTyping } from "@/lib/onboarding";
import { checkSocialUrl } from "@/lib/settings";
import {
  checkDetailColour,
  checkMainColour,
  detailColourSwatches,
  mainColourSwatches,
  storeColours,
  storeColoursForTemplate,
} from "@/lib/store-colours";
import { storeTemplateList } from "@/lib/store-templates";
import { sampleStorefronts } from "@/lib/storefront";

// What the forms accept and refuse. A check returns a message to show, or
// undefined when the value is fine.

function accepted(check: (value: string) => string | undefined, values: string[]): string[] {
  return values.filter((value) => check(value) === undefined);
}

test("email addresses", () => {
  const good = ["ama@example.com", " ama@example.com "];
  expect(accepted(checkEmail, [...good, "", "ama", "ama@example", "a b@example.com"])).toEqual(good);
});

test("Ghana phone numbers", () => {
  const good = ["024 123 4567", "024-123-4567", "+233241234567"];
  expect(accepted(checkPhone, [...good, "", "24 123 4567", "02412345678"])).toEqual(good);
});

test("new passwords", () => {
  expect(accepted(checkNewPassword, ["Password123", "", "Pass12", "password", "12345678"])).toEqual([
    "Password123",
  ]);
  expect(checkPasswordsMatch("Password123", "Password123")).toBeUndefined();
  expect(checkPasswordsMatch("Password123", "password123")).toBeDefined();
});

test("a store link made from a name", () => {
  expect(makeSlug("Ama's Kitchen & Bar")).toBe("amas-kitchen-and-bar");
  expect(makeSlug("  Café Élan! ")).toBe("cafe-elan");
  expect(tidySlugTyping("Ama's  Shop--1")).toBe("amas-shop-1");
});

test("a store can't take another store's link", () => {
  expect(checkStoreSlug("a-new-shop")).toBeUndefined();
  for (const store of sampleStorefronts) {
    expect(checkStoreSlug(store.slug), store.slug).toBeDefined();
  }
});

// A store with the same address as a page would hide one of them. This
// fails when a page is added to app/ without adding it to siteSlugs in
// lib/onboarding.ts.
test("a store can't take the address of one of Dwadie's pages", () => {
  function pageFolders(folder: string): string[] {
    return readdirSync(folder, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && /^[a-z]/.test(entry.name))
      .map((entry) => entry.name);
  }
  const addresses = [...pageFolders("app"), ...pageFolders("app/(auth)"), ...pageFolders("public")];
  expect(addresses).toContain("dashboard");
  for (const address of addresses) {
    expect(checkStoreSlug(address), `"${address}" is not in siteSlugs`).toBeDefined();
  }
});

test("social links must be on the right site", () => {
  expect(checkSocialUrl("instagram", "")).toBeUndefined();
  expect(checkSocialUrl("instagram", "www.instagram.com/amas")).toBeUndefined();
  for (const wrong of [
    "https://facebook.com/amas",
    "instagram.com",
    "https://instagram.com.example.com/amas",
    "javascript:alert(1)",
  ]) {
    expect(checkSocialUrl("instagram", wrong), wrong).toBeDefined();
  }
});

test("a colour too light for white words is refused and never shown", () => {
  expect(checkMainColour("#1D4ED8", "artisan")).toBeUndefined();
  expect(checkMainColour("#FFD700", "artisan")).toBeDefined();
  expect(checkMainColour("green", "artisan")).toBeDefined();
  expect(storeColours({ primary: "#FFD700" }).primary).toBe(storeColours(undefined).primary);
});

for (const { id, label } of storeTemplateList) {
  test(`${label}: every suggested colour can be read and is really shown`, () => {
    const own = storeColoursForTemplate(id);
    for (const { hex, name } of mainColourSwatches(id)) {
      if (hex !== own.action) {
        expect(checkMainColour(hex, id), name).toBeUndefined();
        expect(storeColoursForTemplate(id, { primary: hex }).action, name).toBe(hex);
      }
    }
    for (const { hex, name } of detailColourSwatches(id)) {
      if (hex !== own.accent) {
        expect(checkDetailColour(hex, id), name).toBeUndefined();
        expect(storeColoursForTemplate(id, { accent: hex }).accent, name).toBe(hex);
      }
    }
  });
}
