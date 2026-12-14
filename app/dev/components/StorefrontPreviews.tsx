import { StoreLogo } from "@/components/storefront/StoreLogo";

// The Phase 10 previews on /dev/components (SFT7): the public vendor
// storefront's parts, one section each. Kept in their own file so the
// preview page only gains one line per phase.
//
// Server Component: the parts shown here keep no state of their own.

// ── Styles ───────────────────────────────────────────────────

// The same look as the preview page's phase headings and its
// PreviewSection. A Next.js page file can't export extra things, so the
// few styles are repeated here rather than shared.
const phaseHeadingStyles =
  "mt-16 border-t-2 border-primary pt-6 text-2xl font-bold text-foreground";
const sectionStyles = "mt-10 border-t border-border pt-8";
const sectionTitleStyles = "text-xl font-semibold text-foreground";
const sectionDescriptionStyles = "mt-1 text-sm text-muted-foreground";

// The cases side by side on wide screens, stacked on phones.
const casesGrid = "mt-6 grid gap-4 sm:grid-cols-2";

// Each case on a white strip, like the store navbar it will sit in.
const caseStrip =
  "flex flex-col gap-2 rounded-xl border border-border bg-surface px-4 py-3";
const caseLabelStyles = "text-xs text-muted-foreground";

// Placeholder links (SFT7): the store's address isn't decided yet, so every
// preview link points back at its own section and clicking stays here.
const storeLogoHref = "#store-logo";

// Placeholder content (preview only). The second store uses the marked
// placeholder logo (SFT6); the third points at a file that doesn't exist,
// so its logo fails and initials show instead (SF2).
const storeLogoCases = [
  { label: "No logo: initials", name: "Hood Hub", logoSrc: undefined },
  {
    label: "With a logo",
    name: "Ama's Fashion",
    logoSrc: "/placeholders/store-logo.svg",
  },
  {
    label: "Logo fails to load: initials",
    name: "Kofi's Snacks",
    logoSrc: "/placeholders/missing-store-logo.svg",
  },
  {
    label: "Long name: ends with dots",
    name: "Adjoa's Natural Hair & Beauty Studio, East Legon Branch",
    logoSrc: undefined,
  },
];

export function StorefrontPreviews() {
  return (
    <>
      {/* ── Phase 10: Public storefront ─────────────────────── */}
      <p className={phaseHeadingStyles}>Phase 10: Public storefront</p>

      <section id="store-logo" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Store logo</h2>
        <p className={sectionDescriptionStyles}>
          The store&apos;s 40px logo with its name beside it, one link to the
          store&apos;s home page. Initials show when there is no logo, while it
          loads and if it fails. A long name ends with dots past 180px on
          phones and 320px from 640px.
        </p>

        <div className={casesGrid}>
          {storeLogoCases.map((storeCase) => (
            <div key={storeCase.label} className={caseStrip}>
              <span className={caseLabelStyles}>{storeCase.label}</span>
              <StoreLogo
                name={storeCase.name}
                logoSrc={storeCase.logoSrc}
                href={storeLogoHref}
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
