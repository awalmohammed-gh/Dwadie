// The live storefront preview beside the store setup form (onboarding).
// It redraws the chosen template with what the vendor has typed so far:
// name, category, description, logo, cover, town and WhatsApp. Sample
// photos fill the gaps until the vendor adds their own.
//
// Server-safe: it has no state of its own; OnboardingFlow passes the values.
// The hero is "inert": a real store's hero, but its buttons can't be
// pressed or focused, because this is a picture of the store.

import Image from "next/image";
import { Fraunces } from "next/font/google";
import {
  ArrowUp, LockKeyhole, MapPin, MessageCircle, Monitor, Search, ShoppingBag, Store,
} from "lucide-react";
import { StoreHero } from "@/components/store-website/StoreHero";
import { StoreTheme } from "@/components/store-website/StoreTheme";
import { BeautyHero } from "@/components/store-website/beauty/BeautyHero";
import { BoutiqueHero } from "@/components/store-website/boutique/BoutiqueHero";
import { FreshHero } from "@/components/store-website/fresh/FreshHero";
import { TechHero } from "@/components/store-website/tech/TechHero";
import { storeLink, type OnboardingValues } from "@/lib/onboarding";
import { businessTypeForCategory, layoutStyleFor } from "@/lib/store-business-types";
import { recommendedTemplateForCategory, templateDefinitionFor } from "@/lib/store-templates";
import type { StoreHeroContent, StoreTemplateId } from "@/lib/types";
import styles from "./onboarding-store-preview.module.css";

const fraunces = Fraunces({
  variable: "--font-store-heading",
  subsets: ["latin"],
  display: "swap",
});

const sampleContent = {
  tech: {
    cover: "/images/templates/tech/hero-banner.jpg",
    action: "Shop electronics",
    products: [
      "/images/templates/tech/prod-laptop.jpg",
      "/images/templates/tech/prod-smartwatch.jpg",
      "/images/templates/tech/prod-smartphone.jpg",
    ],
  },
  boutique: {
    cover: "/images/templates/boutique/hero-banner.jpg",
    action: "Shop the collection",
    products: [
      "/images/landing/product-ankara-dress.jpg",
      "/images/landing/product-kente-top.jpg",
      "/images/marketplace/prod-kente-handbag.jpg",
    ],
  },
  fresh: {
    cover: "/images/templates/fresh/hero-banner.jpg",
    action: "Shop groceries",
    products: [
      "/images/templates/fresh/cat-fruits.jpg",
      "/images/templates/fresh/cat-vegetables.jpg",
      "/images/marketplace/prod-plantain-chips.jpg",
    ],
  },
  beauty: {
    cover: "/images/templates/beauty/hero-banner.jpg",
    action: "Shop beauty",
    products: [
      "/images/marketplace/prod-shea-butter.jpg",
      "/images/marketplace/prod-face-cream.jpg",
      "/images/marketplace/prod-shea-oil.jpg",
    ],
  },
  artisan: {
    cover: "/images/marketplace/interest-crafts.jpg",
    action: "Explore the shop",
    products: [
      "/images/marketplace/prod-woven-basket.jpg",
      "/images/marketplace/prod-earthenware-pot.jpg",
      "/images/marketplace/prod-woven-stool.jpg",
    ],
  },
} satisfies Record<StoreTemplateId, { cover: string; action: string; products: string[] }>;

const templateHeroes = {
  tech: TechHero,
  boutique: BoutiqueHero,
  fresh: FreshHero,
  beauty: BeautyHero,
};

// ── Styles ───────────────────────────────────────────────────

// The preview panel: a soft green gradient card with large rounded corners.
// From 1024px it sits beside the setup form and sticks 24px from the top
// while the form scrolls. tabIndex={-1} lets the phone "View storefront
// preview" link move focus here; scroll-mt-4 leaves 16px above it.
const panelStyles =
  "min-w-0 scroll-mt-4 rounded-[1.75rem] p-4 sm:p-6 lg:p-7 " +
  "border border-[#d5e2d9] bg-linear-to-br from-[#e9f0e9] to-[#f1f5ec] shadow-[0_14px_45px_-35px_#113f36] " +
  "focus-visible:outline-primary " +
  "lg:sticky lg:top-6";

// "Live": a small white pill with a green dot.
const liveBadgeStyles =
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 " +
  "border border-primary/10 bg-surface/75 text-xs font-semibold text-primary";

// The drawn browser's address bar, showing the store's future address.
const addressBarStyles =
  "flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md px-2 py-1 " +
  "border border-border bg-surface text-[11px] text-muted-foreground";

type OnboardingStorePreviewProps = {
  values: OnboardingValues;
};

export function OnboardingStorePreview({ values }: OnboardingStorePreviewProps) {
  const { templateId } = values;
  const definition = templateDefinitionFor(templateId);
  const sample = sampleContent[templateId];
  const storeName = values.businessName.trim() || "Your store name";
  const location = [values.city.trim(), values.region].filter(Boolean).join(", ");
  const isRecommended =
    values.category !== "" && templateId === recommendedTemplateForCategory(values.category);
  const hasWhatsAppNumber = values.whatsappNumber.trim() !== "";
  const hero: StoreHeroContent = {
    eyebrow: values.category || definition.label,
    heading: storeName,
    text: values.description.trim() || "Your business description will appear here.",
    image: { src: values.cover?.previewUrl ?? sample.cover, alt: "" },
    action: { label: sample.action, to: { page: "shop" } },
  };
  const heroProps = { hero, actionHref: "#storefront-preview" };
  // Artisan has no hero of its own and uses the shared StoreHero.
  const Hero = templateId === "artisan" ? StoreHero : templateHeroes[templateId];
  // Before a category is chosen, the hero uses the arts and crafts layout.
  const businessType = values.category ? businessTypeForCategory(values.category) : "arts-crafts";

  return (
    <aside
      id="storefront-preview"
      aria-labelledby="storefront-preview-title"
      tabIndex={-1}
      className={panelStyles}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <div className="flex items-center gap-3">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-surface text-primary shadow-xs">
            <Monitor aria-hidden="true" className="size-4.5" />
          </div>
          <div>
            <h2 id="storefront-preview-title" className="font-heading text-lg font-bold tracking-tight text-primary">
              Storefront preview
            </h2>
            <p role="status" className="text-xs text-muted-foreground">
              {definition.label} template{isRecommended && " · Recommended"}
            </p>
          </div>
        </div>
        <span className={liveBadgeStyles}>
          <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
          Live
        </span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-primary/12 bg-surface shadow-[0_16px_35px_-22px_#113f3670]">
        <div className="flex items-center gap-3 border-b border-border bg-[#f8faf8] px-3 py-2.5 sm:px-4">
          <div aria-hidden="true" className="flex shrink-0 gap-1">
            <span className="size-1.5 rounded-full bg-[#a8b7ae]" />
            <span className="size-1.5 rounded-full bg-[#b9c6bc]" />
            <span className="size-1.5 rounded-full bg-[#cad4cc]" />
          </div>
          <div className={addressBarStyles}>
            <LockKeyhole aria-hidden="true" className="size-3 shrink-0" />
            <span className="truncate">{storeLink(values.storeSlug || "your-store")}</span>
          </div>
        </div>

        <StoreTheme templateId={templateId} headingFontClassName={fraunces.variable}>
          <div className="flex min-h-12 items-center gap-2.5 border-b border-store-primary/10 px-3 py-2 text-store-primary sm:px-5">
            {values.logo ? (
              <div className="relative size-8 shrink-0 overflow-hidden rounded-md bg-surface">
                <Image src={values.logo.previewUrl} fill unoptimized alt="" sizes="32px" className="object-contain" />
              </div>
            ) : (
              <span className="grid size-8 shrink-0 place-items-center rounded-md bg-store-primary-soft">
                <Store aria-hidden="true" className="size-4" />
              </span>
            )}
            <span className="min-w-0 flex-1 truncate font-heading text-sm font-bold">{storeName}</span>
            <div aria-hidden="true" className="hidden shrink-0 items-center gap-4 text-[10px] font-medium min-[420px]:flex">
              <span>Shop</span>
              <span>About</span>
              <span>Contact</span>
            </div>
            <div aria-hidden="true" className="ml-1 flex shrink-0 items-center gap-2.5">
              <Search className="size-3.5" />
              <ShoppingBag className="size-3.5" />
            </div>
          </div>

          {/* The hero's controls are part of the preview. */}
          <div inert className={styles.hero}>
            <Hero {...heroProps} layout={layoutStyleFor(businessType).heroLayout} />
          </div>
          <section className="px-3 pt-4 pb-5 sm:px-5">
            <h3 className="mb-2.5 font-heading text-sm font-bold text-store-primary">Sample products</h3>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {sample.products.map((src) => (
                <div key={src} className="relative aspect-[1.45] overflow-hidden rounded-lg bg-store-band">
                  <Image src={src} fill alt="" sizes="(min-width: 1024px) 180px, 28vw" className="object-cover" />
                </div>
              ))}
            </div>
          </section>
          {(location || hasWhatsAppNumber) && (
            <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-store-primary/10 px-3 py-3 text-xs text-store-primary sm:px-5">
              {location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin aria-hidden="true" className="size-3.5" />
                  {location}
                </span>
              )}
              {hasWhatsAppNumber && (
                <span className="inline-flex items-center gap-1.5">
                  <MessageCircle aria-hidden="true" className="size-3.5" />
                  WhatsApp ordering
                </span>
              )}
            </div>
          )}
        </StoreTheme>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        {values.cover
          ? "Sample products illustrate the design."
          : "Sample images illustrate the design. Add a cover in Branding to make it yours."}
      </p>
      <a href="#store-setup" className="mt-3 inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-primary hover:underline lg:hidden">
        <ArrowUp aria-hidden="true" className="size-4" />
        Back to setup
      </a>
    </aside>
  );
}
