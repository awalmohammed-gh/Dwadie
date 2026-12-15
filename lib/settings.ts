import { checkEmail, checkFullName, checkPhone } from "@/lib/auth-validation";
import { sampleBusiness } from "@/lib/dashboard";
import {
  checkBusinessName,
  checkCategory,
  checkCity,
  checkRegion,
  checkWhatsAppNumber,
  ghanaDialCode,
  type UploadedImage,
} from "@/lib/onboarding";
import { amasFashion } from "@/lib/storefront";
import { recommendedTemplateForCategory } from "@/lib/store-templates";
import type { SocialPlatform, StoreTemplateId } from "@/lib/types";

// Everything the dashboard settings (Phase 12) know apart from how they
// look: the tabs, the starting values, the accent colours and the checks.
// Plain values and functions, no React.
//
// Nothing is saved anywhere yet (ST5): "Save changes" keeps the new values
// while the tab is open, and a reload starts again from these sample
// values, which are Ama's Fashion's (ST8).

// ── Tabs (ST1) ───────────────────────────────────────────────

export type SettingsTabKey = "business" | "branding" | "social" | "account";

export type SettingsTab = {
  key: SettingsTabKey;
  label: string;
  href: string;
};

/** The four tabs, in order, each with its own address (ST1). */
export const settingsTabs: SettingsTab[] = [
  { key: "business", label: "Business", href: "/dashboard/settings" },
  { key: "branding", label: "Branding", href: "/dashboard/settings/branding" },
  { key: "social", label: "Social links", href: "/dashboard/settings/social" },
  { key: "account", label: "Account", href: "/dashboard/settings/account" },
];

/** The Branding tab's address: the sidebar's "Storefront" and "Customize
    storefront" open it (ST2). */
export const brandingSettingsHref = "/dashboard/settings/branding";

// ── Values ───────────────────────────────────────────────────

/** The Business tab (12.5, 12.13). The store link isn't here: it is shown
    but can't be changed (ST7). */
export type BusinessSettingsValues = {
  businessName: string;
  category: string;
  description: string;
  dialCode: string;
  whatsappNumber: string;
  /** A number for calls, if different from WhatsApp. Optional. */
  callNumber: string;
  region: string;
  city: string;
};

/** The Branding tab (12.6, 12.7, 12.9) plus website template selection. */
export type BrandingSettingsValues = {
  templateId: StoreTemplateId;
  logo: UploadedImage | null;
  cover: UploadedImage | null;
  /** A HEX colour, e.g. "#113F36". */
  accentColor: string;
};

/** The Social links tab (12.12): one address per platform, "" for none. */
export type SocialSettingsValues = Record<SocialPlatform, string>;

/** The Account tab (12.14): the vendor's own details. */
export type AccountSettingsValues = {
  fullName: string;
  email: string;
  phone: string;
};

/** A picture already on the site, as the upload boxes show it. */
function existingImage(src: string): UploadedImage {
  const fileName = src.split("/").pop() ?? src;
  return { fileName, previewUrl: src };
}

/** Ama's Fashion's details (ST8). The WhatsApp and phone numbers are
    invented examples in the format the fields expect, so the owner's test
    number is never printed on a page. */
export const initialBusinessSettings: BusinessSettingsValues = {
  businessName: amasFashion.name,
  category: amasFashion.category,
  description: amasFashion.description,
  dialCode: ghanaDialCode,
  whatsappNumber: "24 123 4567",
  callNumber: "",
  region: "Greater Accra",
  city: "Accra",
};

/** No logo yet (like the store page), its cover, recommended template and accent colour. */
export const initialBrandingSettings: BrandingSettingsValues = {
  templateId: recommendedTemplateForCategory(amasFashion.category),
  logo: null,
  cover: amasFashion.coverSrc === undefined ? null : existingImage(amasFashion.coverSrc),
  accentColor: "#783143",
};

/** No social accounts: only real, official accounts belong there (3.30). */
export const initialSocialSettings: SocialSettingsValues = {
  whatsapp: "",
  instagram: "",
  facebook: "",
  tiktok: "",
};

/** The vendor. example.com addresses never reach a real inbox. */
export const initialAccountSettings: AccountSettingsValues = {
  fullName: sampleBusiness.ownerName,
  email: "ama@example.com",
  phone: "024 123 4567",
};

/** Whether two sets of values are the same, so Save and Cancel can stay
    off until something changes (ST5). Compares them as text, which is
    enough for these small, plain values. */
export function sameValues<Values>(first: Values, second: Values): boolean {
  return JSON.stringify(first) === JSON.stringify(second);
}

// ── Checks ───────────────────────────────────────────────────
// Each list is in the order the boxes appear, by the boxes' name
// attributes, so the first box with a message can take the focus.

/** The Business tab's checks, reusing the onboarding's wording (ST6). The
    description is optional; the call number only needs checking when
    something is typed. */
export function checkBusinessSettings(
  values: BusinessSettingsValues,
): Record<string, string | undefined> {
  let callNumberMessage: string | undefined;
  if (values.callNumber.trim() !== "") {
    callNumberMessage = checkPhone(values.callNumber);
  }

  return {
    businessName: checkBusinessName(values.businessName),
    category: checkCategory(values.category),
    whatsappNumber: checkWhatsAppNumber(values.dialCode, values.whatsappNumber),
    callNumber: callNumberMessage,
    region: checkRegion(values.region),
    city: checkCity(values.city),
  };
}

/** The Account tab's checks, the same as signing up (5.12, ST6). */
export function checkAccountSettings(
  values: AccountSettingsValues,
): Record<string, string | undefined> {
  return {
    fullName: checkFullName(values.fullName),
    email: checkEmail(values.email),
    phone: checkPhone(values.phone),
  };
}

/** For changing the password (12.15): the new one must not be the one
    already in use, or nothing would change. */
export function checkPasswordIsNew(
  currentPassword: string,
  newPassword: string,
): string | undefined {
  if (newPassword !== "" && newPassword === currentPassword) {
    return "Choose a new password that's different from your current one.";
  }
  return undefined;
}

// ── Social links (12.11, 12.12) ──────────────────────────────

type SocialPlatformDetails = {
  /** The platform's name, e.g. "Instagram". */
  name: string;
  /** The web addresses its links may use. */
  hosts: string[];
  /** An example shown in the empty box and in messages. */
  example: string;
};

/** Each platform's name, allowed addresses and example, in the order the
    fields appear. */
export const socialPlatforms: Record<SocialPlatform, SocialPlatformDetails> = {
  whatsapp: {
    name: "WhatsApp",
    hosts: ["wa.me", "whatsapp.com", "chat.whatsapp.com"],
    example: "https://wa.me/233241234567",
  },
  instagram: {
    name: "Instagram",
    hosts: ["instagram.com"],
    example: "https://instagram.com/yourstore",
  },
  facebook: {
    name: "Facebook",
    hosts: ["facebook.com", "fb.com", "m.facebook.com"],
    example: "https://facebook.com/yourstore",
  },
  tiktok: {
    name: "TikTok",
    hosts: ["tiktok.com"],
    example: "https://tiktok.com/@yourstore",
  },
};

/** The platforms in the order their fields appear. */
export const socialPlatformOrder: SocialPlatform[] = [
  "whatsapp",
  "instagram",
  "facebook",
  "tiktok",
];

/** A typed address tidied for saving: spaces trimmed, and "https://" added
    when it was left off, so "instagram.com/amas" works. Empty stays empty. */
export function tidySocialUrl(text: string): string {
  const trimmed = text.trim();
  if (trimmed === "") {
    return "";
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

/** Checks one platform's address (12.11). Empty is fine (they are all
    optional). Otherwise it must be a web address on that platform, so a
    Facebook link can't end up behind the Instagram icon.

    "www." is ignored when comparing: www.instagram.com counts as
    instagram.com. */
export function checkSocialUrl(platform: SocialPlatform, text: string): string | undefined {
  const tidied = tidySocialUrl(text);
  if (tidied === "") {
    return undefined;
  }

  const details = socialPlatforms[platform];
  const message = `Enter your ${details.name} link, like ${details.example}.`;

  let address: URL;
  try {
    address = new URL(tidied);
  } catch {
    return message;
  }

  const host = address.hostname.toLowerCase().replace(/^www\./, "");
  const isOnPlatform = details.hosts.includes(host);
  const hasPage = address.pathname.length > 1;
  if (!isOnPlatform || !hasPage) {
    return message;
  }
  return undefined;
}

/** The Social links tab's checks, by the boxes' name attributes. */
export function checkSocialSettings(
  values: SocialSettingsValues,
): Record<string, string | undefined> {
  const messages: Record<string, string | undefined> = {};
  for (const platform of socialPlatformOrder) {
    messages[platform] = checkSocialUrl(platform, values[platform]);
  }
  return messages;
}

// ── Accent colour (12.8, 12.9, ST3, ST4) ─────────────────────

export type AccentSwatch = {
  /** The colour's name, read by screen readers, e.g. "Forest green". */
  name: string;
  /** e.g. "#113F36". */
  hex: string;
};

/** The suggested colours (ST4). Each keeps white text readable on it, at
    least 4.5 to 1 (checked in readableWithWhite and by hand). */
export const accentSwatches: AccentSwatch[] = [
  { name: "Forest green", hex: "#113F36" },
  { name: "Teal", hex: "#0F766E" },
  { name: "Royal blue", hex: "#1D4ED8" },
  { name: "Purple", hex: "#6D28D9" },
  { name: "Wine", hex: "#9F1239" },
  { name: "Burnt orange", hex: "#B45309" },
  { name: "Charcoal", hex: "#1F2937" },
];

/** The least contrast between white text and the colour (WCAG AA for
    normal text). */
const smallestContrast = 4.5;

/** A typed colour written the one standard way, or undefined when it isn't
    a HEX colour: "#1a7f5a", "1A7F5A" and "#17f" all work; the short form
    is doubled out ("#17f" becomes "#1177FF"). */
export function tidyHexColor(text: string): string | undefined {
  const match = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text.trim());
  if (match === null) {
    return undefined;
  }

  let digits = match[1] ?? "";
  if (digits.length === 3) {
    digits = digits
      .split("")
      .map((digit) => digit + digit)
      .join("");
  }
  return `#${digits.toUpperCase()}`;
}

/** How bright a colour looks, from 0 (black) to 1 (white), by the WCAG
    formula: each of red, green and blue is turned from 0 to 255 into a
    light amount, then weighted by how sensitive eyes are to it. */
export function relativeLuminance(hex: string): number {
  const channels = [1, 3, 5].map((start) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255;
    if (value <= 0.03928) {
      return value / 12.92;
    }
    return ((value + 0.055) / 1.055) ** 2.4;
  });
  const [red = 0, green = 0, blue = 0] = channels;
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** The contrast between white and a colour, from 1 (none) to 21 (black on
    white): (lighter + 0.05) divided by (darker + 0.05). White's luminance
    is 1. */
export function contrastWithWhite(hex: string): number {
  return 1.05 / (relativeLuminance(hex) + 0.05);
}

/** Whether white text stays readable on the colour (4.5 to 1 or more). */
export function readableWithWhite(hex: string): boolean {
  return contrastWithWhite(hex) >= smallestContrast;
}

/** Checks a typed custom colour (12.9, ST4). Empty is fine: it is optional. */
export function checkAccentColor(text: string): string | undefined {
  if (text.trim() === "") {
    return undefined;
  }
  const hex = tidyHexColor(text);
  if (hex === undefined) {
    return "Enter a HEX colour, like #1A7F5A.";
  }
  if (!readableWithWhite(hex)) {
    return "This colour is too light for white text. Choose a darker one.";
  }
  return undefined;
}
