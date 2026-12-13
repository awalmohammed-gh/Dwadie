import { PageContainer } from "@/components/layout/PageContainer";
import { sampleStore } from "@/lib/sample-store";
import { CopyLinkButton } from "./CopyLinkButton";
import { SampleQrCode } from "./SampleQrCode";
import { ShareAppIcons } from "./ShareAppIcons";

// Landing page section 4 (3.40): "One link. Share it everywhere." One white
// card, centred: the example store's link (click to copy), the apps it can be
// shared on, and a QR code drawing. Server Component; only the copy button
// (CopyLinkButton.tsx) runs in the browser.
//
// The invented customer testimonial that sat beside this card was removed
// until a real customer gives one (R4, TST1).

// ── Styles ───────────────────────────────────────────────────

// The section: no background of its own (the page gradient shows through),
// 28px above it, close under "How it works".
const sectionStyles = "pt-7";

// The card: centred, at most 672px wide, white, thin border, small shadow.
// Text on the left, QR code on the right, both vertically centred.
const cardStyles =
  "mx-auto flex max-w-2xl items-center justify-between gap-5 rounded-2xl border " +
  "border-border bg-surface p-6 shadow-xs";

// The left side takes the spare width; min-w-0 lets the link shorten with
// "…" instead of pushing the QR code out.
const textSideStyles = "min-w-0 flex-1";
const headingStyles = "font-heading text-base font-bold text-foreground";

// Space above the copy button and above the icons.
const copyButtonSpacing = "mt-3";
const iconsSpacing = "mt-3.5";

export function ShareLinkSection() {
  return (
    <section aria-labelledby="share-heading" className={sectionStyles}>
      <PageContainer>
        <div className={cardStyles}>
          <div className={textSideStyles}>
            <h2 id="share-heading" className={headingStyles}>
              One link. Share it everywhere.
            </h2>
            <CopyLinkButton
              link={sampleStore.link}
              url={sampleStore.url}
              className={copyButtonSpacing}
            />
            <ShareAppIcons className={iconsSpacing} />
          </div>

          <SampleQrCode />
        </div>
      </PageContainer>
    </section>
  );
}
