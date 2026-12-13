import { PageContainer } from "@/components/layout/PageContainer";
import { sampleStore } from "@/lib/sample-store";
import { CopyLinkButton } from "./CopyLinkButton";
import { SampleQrCode } from "./SampleQrCode";
import { ShareAppIcons } from "./ShareAppIcons";

// Landing page section 4 (3.40, redesigned in 3.51): "One link. Share it
// everywhere." A centred heading and one sentence, then a white card: the
// example store's link (click to copy) and the apps it works on, with the
// QR code on the right from 640px. Server Component; only the copy button
// (CopyLinkButton.tsx) runs in the browser.
//
// The invented customer testimonial that sat beside this card was removed
// until a real customer gives one (R4, TST1).
//
// Placeholder copy (SLR4, R9): the description implies sellers get a QR code
// they can print. It stays until the project owner confirms it.

// ── Styles ───────────────────────────────────────────────────

// The section: no background of its own (the page gradient shows through).
// Space above it like Pricing and FAQ (SLR2): 56px on phones, 72px from 640px.
const sectionStyles = "pt-14 sm:pt-18";

// Heading and description, centred (SLR1). The heading is the same size as
// the other section headings. text-balance evens out the description's lines.
const headerStyles = "text-center";
const headingStyles =
  "font-heading text-2xl font-extrabold tracking-[-0.02em] text-foreground sm:text-[1.85rem]";
const descriptionStyles =
  "mx-auto mt-1.5 max-w-xl text-balance text-sm text-muted-foreground sm:text-base";

// The card (SLR3): centred, at most 768px wide, white, thin border, small
// shadow, 32px under the description. 24px padding on phones, 32px from
// 640px. Link and icons on the left, QR code on the right, vertically centred.
const cardStyles =
  "mx-auto mt-8 flex max-w-3xl items-center justify-between gap-6 rounded-2xl border " +
  "border-border bg-surface p-6 shadow-xs sm:p-8";

// The left side takes the spare width; min-w-0 lets the link shorten with
// "…" if it ever has to, instead of pushing the QR code out.
const linkSideStyles = "min-w-0 flex-1";
// Space above the icons.
const iconsSpacing = "mt-4";

// The QR code with its caption under it (SLR6). Hidden below 640px, so the
// link gets the card's full width on phones (scanning your own screen makes
// no sense anyway). The caption says it is an example; the drawing does not
// scan (TST6).
const qrSideStyles = "hidden shrink-0 flex-col items-center gap-2 sm:flex";
const qrCaptionStyles = "text-[11px] font-medium text-muted-foreground";

export function ShareLinkSection() {
  return (
    <section aria-labelledby="share-heading" className={sectionStyles}>
      <PageContainer>
        <div className={headerStyles}>
          <h2 id="share-heading" className={headingStyles}>
            One link. Share it everywhere.
          </h2>
          <p className={descriptionStyles}>
            Put your store link in your WhatsApp status, Instagram bio and TikTok profile, or
            print the QR code for your shop counter.
          </p>
        </div>

        <div className={cardStyles}>
          <div className={linkSideStyles}>
            <CopyLinkButton link={sampleStore.link} url={sampleStore.url} />
            <ShareAppIcons className={iconsSpacing} />
          </div>

          {/* A picture and its caption only, so both are hidden from screen
              readers (the caption describes a drawing they can't see). */}
          <div aria-hidden="true" className={qrSideStyles}>
            <SampleQrCode />
            <p className={qrCaptionStyles}>Your store&apos;s QR code</p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
