"use client";

// Preview only, not part of the component library.
//
// The Phase 12 previews on /dev/components: the settings heading, tabs,
// panels and buttons, the colour picker, the store preview, the social
// link fields, every editor and the password form. Nothing here is saved:
// the real tabs are linked at the end.

import { useId, useState, type ReactNode } from "react";
import { AccentColorSelector } from "@/components/settings/AccentColorSelector";
import { AccountProfileEditor } from "@/components/settings/AccountProfileEditor";
import { BusinessContactEditor } from "@/components/settings/BusinessContactEditor";
import { BusinessProfileEditor } from "@/components/settings/BusinessProfileEditor";
import { useVendorDashboard } from "@/components/dashboard/VendorDashboardProvider";
import { ChangePasswordForm } from "@/components/settings/ChangePasswordForm";
import { ColorSwatch } from "@/components/settings/ColorSwatch";
import { CoverEditor } from "@/components/settings/CoverEditor";
import { LogoEditor } from "@/components/settings/LogoEditor";
import { SaveSettingsActions } from "@/components/settings/SaveSettingsActions";
import { SettingsHeader } from "@/components/settings/SettingsHeader";
import { SettingsNavigation } from "@/components/settings/SettingsNavigation";
import { SettingsSection } from "@/components/settings/SettingsSection";
import { SettingsTab } from "@/components/settings/SettingsTab";
import { SocialLinksEditor } from "@/components/settings/SocialLinksEditor";
import { SocialPlatformField } from "@/components/settings/SocialPlatformField";
import { StorePreview } from "@/components/settings/StorePreview";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { storeLink, type UploadedImage } from "@/lib/onboarding";
import { sampleStoreSlug } from "@/lib/sample-store";
import {
  accentSwatches,
  checkAccountSettings,
  checkBusinessSettings,
  checkSocialSettings,
  settingsTabs,
  type AccountSettingsValues,
  type BusinessSettingsTextField,
  type BusinessSettingsValues,
  type SocialSettingsValues,
} from "@/lib/settings";
import type { SocialPlatform } from "@/lib/types";
import {
  caseLabelStyles,
  caseStrip,
  casesGrid,
  phaseHeadingStyles,
  previewNoteStyles,
  sectionDescriptionStyles,
  sectionStyles,
  sectionTitleStyles,
} from "./storefront-preview-styles";

// ── Styles ───────────────────────────────────────────────────

// A grey area like the dashboard's page background, for parts that sit on it.
const dashboardBackground = "mt-6 rounded-xl bg-background p-4 sm:p-6";

// The tabs at a narrow phone's width (320px), to show the row scrolling.
const narrowFrame = "mt-6 w-80 max-w-full rounded-xl bg-background p-4";

// The single tabs in a row, on a light line like the real row.
const singleTabsRow = "mt-6 flex gap-1 border-b border-border";

// The swatches in a row with room for the chosen ring.
const swatchRow = "mt-6 flex flex-wrap gap-3 p-1";

// Store previews side by side, each no wider than the real 320px column.
const previewsGrid = "mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3";

// An editor with its "Show messages" button above it.
const toggleRow = "mt-6 mb-4";

// A whole editor, no wider than a laptop's settings column.
const editorWidth = "max-w-3xl";

// The links to the four real tabs.
const tabLinksRow = "mt-6 flex flex-wrap gap-3";

// ── Placeholder content (preview only) ───────────────────────

// Pictures already in the project, standing in for chosen ones.
const sampleCover: UploadedImage = {
  fileName: "biz-amas-fashion.jpg",
  previewUrl: "/images/marketplace/biz-amas-fashion.jpg",
};
const otherCover: UploadedImage = {
  fileName: "hero-banner.jpg",
  previewUrl: "/images/marketplace/hero-banner.jpg",
};
const sampleLogo: UploadedImage = {
  fileName: "product-gold-earrings.jpg",
  previewUrl: "/images/landing/product-gold-earrings.jpg",
};

// Mistakes for the "messages" cases, put over the shop's own values.
const businessMistakes: Partial<BusinessSettingsValues> = {
  businessName: "",
  whatsappNumber: "24 12",
  callNumber: "123",
  city: "",
};

// Social links with mistakes: a link to the wrong site and a bare site.
const socialMistakes: Partial<SocialSettingsValues> = {
  instagram: "https://example.com/amasfashion",
  facebook: "facebook.com",
};

// ── Small preview helpers ────────────────────────────────────

type PreviewSectionProps = {
  title: string;
  description: string;
  children: ReactNode;
};

/** One titled section, like the preview page's own. */
function PreviewSection({ title, description, children }: PreviewSectionProps) {
  return (
    <section className={sectionStyles}>
      <h2 className={sectionTitleStyles}>{title}</h2>
      <p className={sectionDescriptionStyles}>{description}</p>
      {children}
    </section>
  );
}

/** A "Show messages" or "Hide messages" button for an editor preview. */
function MessagesToggle({ shown, onToggle }: { shown: boolean; onToggle: () => void }) {
  let label = "Show messages";
  if (shown) {
    label = "Hide messages";
  }
  return (
    <div className={toggleRow}>
      <Button variant="outline" onClick={onToggle} aria-pressed={shown}>
        {label}
      </Button>
    </div>
  );
}

export function SettingsPreviews() {
  const { business: dashboard, settings } = useVendorDashboard();
  const swatchGroup = useId();

  // 12.8 and 12.9: a swatch row and the full picker.
  const [swatchColor, setSwatchColor] = useState("#113F36");
  const [accentColor, setAccentColor] = useState("#0F766E");
  const [typedColor, setTypedColor] = useState("");

  // 12.11: one field to type in.
  const [instagramLink, setInstagramLink] = useState("");

  // 12.16: the buttons with and without changes.
  const [actionsMessage, setActionsMessage] = useState("");

  // 12.6 and 12.7: pictures to choose, replace and remove. A chosen file
  // makes a preview address on this device.
  const [logo, setLogo] = useState<UploadedImage | null>(sampleLogo);
  const [cover, setCover] = useState<UploadedImage | null>(otherCover);

  // 12.5 and 12.13: the business values, with or without messages.
  const [business, setBusiness] = useState<BusinessSettingsValues>({
    ...settings.business,
    ...businessMistakes,
  });
  const [showBusinessMessages, setShowBusinessMessages] = useState(true);

  // 12.12: the social links, with or without messages.
  const [social, setSocial] = useState<SocialSettingsValues>({
    ...settings.social,
    ...socialMistakes,
  });
  const [showSocialMessages, setShowSocialMessages] = useState(true);

  // 12.14: the account values, with or without messages.
  const [account, setAccount] = useState<AccountSettingsValues>(settings.account);
  const [showAccountMessages, setShowAccountMessages] = useState(false);

  let businessErrors: Record<string, string | undefined> = {};
  if (showBusinessMessages) {
    businessErrors = checkBusinessSettings(business);
  }
  let socialErrors: Partial<Record<SocialPlatform, string>> = {};
  if (showSocialMessages) {
    socialErrors = checkSocialSettings(social);
  }
  let accountErrors: Record<string, string | undefined> = {};
  if (showAccountMessages) {
    accountErrors = checkAccountSettings(account);
  }

  function chooseFile(file: File): UploadedImage {
    return { fileName: file.name, previewUrl: URL.createObjectURL(file) };
  }

  function updateBusiness(field: BusinessSettingsTextField, value: string) {
    setBusiness((previous) => ({ ...previous, [field]: value }));
  }

  function updateSocial(platform: SocialPlatform, value: string) {
    setSocial((previous) => ({ ...previous, [platform]: value }));
  }

  function updateAccount(field: keyof AccountSettingsValues, value: string) {
    setAccount((previous) => ({ ...previous, [field]: value }));
  }

  return (
    <>
      {/* ── Phase 12: Storefront settings ─────────────────── */}
      <p className={phaseHeadingStyles}>Phase 12: Storefront settings</p>

      <PreviewSection
        title="12.1 SettingsHeader"
        description="The page's only heading: 24px on phones, 28px from 640px, with one 14px grey line. The same on every tab."
      >
        <div className={dashboardBackground}>
          <SettingsHeader />
        </div>
      </PreviewSection>

      <PreviewSection
        title="12.2 SettingsTab"
        description="A 44px tall tab. The open tab has a green line under it and green words."
      >
        <ul className={singleTabsRow}>
          <li>
            <SettingsTab label="Open tab" href="/dashboard/settings" current />
          </li>
          <li>
            <SettingsTab label="Other tab" href="/dashboard/settings/branding" current={false} />
          </li>
        </ul>
      </PreviewSection>

      <PreviewSection
        title="12.3 SettingsNavigation"
        description="The four tabs over a light line. At a narrow phone's width the row scrolls sideways."
      >
        <div className={dashboardBackground}>
          <SettingsNavigation current="branding" />
        </div>
        <div className={narrowFrame}>
          <p className={caseLabelStyles}>320px wide: scroll the row</p>
          <SettingsNavigation current="account" />
        </div>
      </PreviewSection>

      <PreviewSection
        title="12.4 SettingsSection"
        description="A white panel with 12px corners and 24px padding, an 18px heading and an optional grey line."
      >
        <div className={dashboardBackground}>
          <SettingsSection
            title="Panel heading"
            description="One line saying what this panel is for."
          >
            <p className="text-sm text-foreground">The panel&apos;s fields go here.</p>
          </SettingsSection>
        </div>
      </PreviewSection>

      <PreviewSection
        title="12.5 BusinessProfileEditor"
        description="The approved onboarding fields for the name, category and description, and the store link shown but not editable."
      >
        <MessagesToggle
          shown={showBusinessMessages}
          onToggle={() => setShowBusinessMessages((shown) => !shown)}
        />
        <div className={editorWidth}>
          <BusinessProfileEditor
            values={business}
            errors={businessErrors}
            onChange={updateBusiness}
            onKindsChange={(kinds) => setBusiness((previous) => ({ ...previous, ...kinds }))}
            storeLink={storeLink(sampleStoreSlug)}
          />
        </div>
      </PreviewSection>

      <PreviewSection
        title="12.6 LogoEditor"
        description="The current logo with Replace and Remove. A changed logo shows a note until it is saved. Try both buttons."
      >
        <div className={`${dashboardBackground} ${editorWidth}`}>
          <LogoEditor
            image={logo}
            savedImage={sampleLogo}
            onSelect={(file) => setLogo(chooseFile(file))}
            onRemove={() => setLogo(null)}
          />
        </div>
        <p className={previewNoteStyles}>
          The saved logo here is a sample picture. Choosing a file makes a new one.
        </p>
      </PreviewSection>

      <PreviewSection
        title="12.7 CoverEditor"
        description="Replacing a cover shows the current one small above the new one, so they can be compared before saving."
      >
        <div className={`${dashboardBackground} ${editorWidth}`}>
          <CoverEditor
            image={cover}
            savedImage={sampleCover}
            onSelect={(file) => setCover(chooseFile(file))}
            onRemove={() => setCover(null)}
          />
        </div>
        <Button variant="outline" onClick={() => setCover(sampleCover)} className="mt-3">
          Put back the saved cover
        </Button>
      </PreviewSection>

      <PreviewSection
        title="12.8 ColorSwatch"
        description="A 36px rounded square of colour. The chosen one has a dark ring and a white tick."
      >
        <fieldset>
          <legend className="sr-only">Sample swatches</legend>
          <div className={swatchRow}>
            {accentSwatches.slice(0, 4).map((swatch) => (
              <ColorSwatch
                key={swatch.hex}
                name={swatchGroup}
                color={swatch.hex}
                label={swatch.name}
                checked={swatch.hex === swatchColor}
                onSelect={() => setSwatchColor(swatch.hex)}
              />
            ))}
          </div>
        </fieldset>
        <p className={previewNoteStyles}>Chosen: {swatchColor}</p>
      </PreviewSection>

      <PreviewSection
        title="12.9 AccentColorSelector"
        description="Seven colours that all keep white text readable, and a HEX box that refuses colours too light for white text. Try #D6F36B or #12345."
      >
        <div className={`${dashboardBackground} max-w-xl`}>
          <AccentColorSelector
            value={accentColor}
            onChange={setAccentColor}
            typedColor={typedColor}
            onTypedColorChange={setTypedColor}
            showError={false}
          />
        </div>
      </PreviewSection>

      <PreviewSection
        title="12.10 StorePreview"
        description="A read-only picture of the store page in a bordered frame. The colour from 12.9 shows in the first one."
      >
        <div className={previewsGrid}>
          <div className={caseStrip}>
            <p className={caseLabelStyles}>Cover, no logo, colour from 12.9</p>
            <StorePreview
              storeName="Ama's Fashion"
              storeDetails="Fashion · Accra"
              coverSrc={sampleCover.previewUrl}
              accentColor={accentColor}
            />
          </div>
          <div className={caseStrip}>
            <p className={caseLabelStyles}>Logo and cover, wine</p>
            <StorePreview
              storeName="Ama's Fashion"
              storeDetails="Fashion · Accra"
              logoSrc={sampleLogo.previewUrl}
              coverSrc={otherCover.previewUrl}
              accentColor="#9F1239"
            />
          </div>
          <div className={caseStrip}>
            <p className={caseLabelStyles}>No pictures, long name</p>
            <StorePreview
              storeName="Naa K's Beads and Handmade Jewellery"
              storeDetails="Accessories · Kumasi"
              accentColor="#1F2937"
            />
          </div>
        </div>
      </PreviewSection>

      <PreviewSection
        title="12.11 SocialPlatformField"
        description="A 48px web address box with the platform's icon and name as its label."
      >
        <div className={casesGrid}>
          <div className={caseStrip}>
            <p className={caseLabelStyles}>Empty: type in it</p>
            <SocialPlatformField
              platform="instagram"
              value={instagramLink}
              onChange={setInstagramLink}
            />
          </div>
          <div className={caseStrip}>
            <p className={caseLabelStyles}>With a message</p>
            <SocialPlatformField
              platform="tiktok"
              value="https://example.com/amas"
              onChange={() => {}}
              error="Enter your TikTok link, like https://tiktok.com/@yourstore."
            />
          </div>
        </div>
      </PreviewSection>

      <PreviewSection
        title="12.12 SocialLinksEditor"
        description="One optional field for each platform. The messages come from the real checks."
      >
        <MessagesToggle
          shown={showSocialMessages}
          onToggle={() => setShowSocialMessages((shown) => !shown)}
        />
        <div className={editorWidth}>
          <SocialLinksEditor values={social} errors={socialErrors} onChange={updateSocial} />
        </div>
      </PreviewSection>

      <PreviewSection
        title="12.13 BusinessContactEditor"
        description="The approved WhatsApp number field, an optional number for calls, and the region and town. Shares its values with 12.5."
      >
        <div className={editorWidth}>
          <BusinessContactEditor values={business} errors={businessErrors} onChange={updateBusiness} />
        </div>
      </PreviewSection>

      <PreviewSection
        title="12.14 AccountProfileEditor"
        description="Full name, email and phone number, with the sign up form's fields and checks."
      >
        <MessagesToggle
          shown={showAccountMessages}
          onToggle={() => setShowAccountMessages((shown) => !shown)}
        />
        <div className={editorWidth}>
          <AccountProfileEditor values={account} errors={accountErrors} onChange={updateAccount} />
        </div>
      </PreviewSection>

      <PreviewSection
        title="12.15 ChangePasswordForm"
        description="Its own form: the current password, a new one with its requirements, and the new one again. Press Update password with the boxes empty to see the messages."
      >
        <div className={editorWidth}>
          <ChangePasswordForm />
        </div>
      </PreviewSection>

      <PreviewSection
        title="12.16 SaveSettingsActions"
        description="Cancel and Save on the right from 640px; on phones both full width, Save on top. Both stay off until something changes."
      >
        <div className={casesGrid}>
          <div className={caseStrip}>
            <p className={caseLabelStyles}>Nothing changed</p>
            <SaveSettingsActions hasChanges={false} onCancel={() => {}} statusMessage="" />
          </div>
          <div className={caseStrip}>
            <p className={caseLabelStyles}>Something changed: press either</p>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setActionsMessage("Changes saved.");
              }}
            >
              <SaveSettingsActions
                hasChanges
                onCancel={() => setActionsMessage("Changes undone.")}
                statusMessage={actionsMessage}
              />
            </form>
          </div>
        </div>
      </PreviewSection>

      <PreviewSection
        title="The four settings tabs"
        description="The real pages, which save while the page is open and start again from Ama's Fashion's details on reload."
      >
        <div className={tabLinksRow}>
          {settingsTabs.map((tab) => (
            <ButtonLink key={tab.key} href={`${dashboard.dashboardPath}${tab.path}`} variant="outline">
              Open {tab.label}
            </ButtonLink>
          ))}
        </div>
      </PreviewSection>
    </>
  );
}
