import type { CSSProperties } from "react";
import { previewPictureSize } from "@/lib/link-preview";

// The picture people see when a link is shared (17.20): the photo on the
// left, the words on the shop's own colour on the right.
//
// Drawn by next/og (lib/draw-preview.tsx), not by a browser: it knows no
// Tailwind classes, so the styles are written out, and every box with more
// than one part must be a flex box.

export type PreviewCardProps = {
  /** The square photo on the left. Left out, the colour fills the card. */
  photoSrc?: string;
  /** Behind the words. Dark enough for white text (lib/store-colours.ts). */
  colour: string;
  /** Small, over the title, e.g. the store a product is from. */
  eyebrow?: string;
  title: string;
  /** Under the title, e.g. "Accra, Ghana". */
  text?: string;
  /** e.g. "GH₵140.00". */
  price?: string;
  /** The price before a discount, crossed out. */
  oldPrice?: string;
  /** The line at the bottom, e.g. "Order on WhatsApp". */
  action: string;
};

// ── Styles ───────────────────────────────────────────────────

// Large type: on a phone the whole card is about 300px wide, a quarter of
// its real size.
const cardStyle: CSSProperties = {
  display: "flex",
  width: "100%",
  height: "100%",
  color: "#ffffff",
  fontFamily: "Jakarta, 'Jakarta Ext', Inter",
  fontWeight: 600,
};

const wordsStyle: CSSProperties = {
  display: "flex",
  flex: 1,
  flexDirection: "column",
  justifyContent: "space-between",
  padding: "56px 52px",
};

const eyebrowStyle: CSSProperties = {
  display: "block",
  fontSize: 34,
  lineClamp: 1,
  marginBottom: 16,
};
const textStyle: CSSProperties = {
  display: "block",
  fontSize: 34,
  lineClamp: 3,
  lineHeight: 1.35,
  marginTop: 20,
};
// Two long prices go on two lines.
const priceRowStyle: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "baseline",
  marginTop: 24,
};
const priceStyle: CSSProperties = {
  flexShrink: 0,
  fontSize: 56,
  fontWeight: 800,
  marginRight: 20,
};
const oldPriceStyle: CSSProperties = {
  flexShrink: 0,
  fontSize: 34,
  textDecoration: "line-through",
};
const footerStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  fontSize: 30,
};
const wordmarkStyle: CSSProperties = { fontSize: 38, fontWeight: 800, letterSpacing: "-0.02em" };

// Longer titles are drawn smaller, and cut after three lines. A word too long
// for the line is broken.
function titleStyle(title: string): CSSProperties {
  return {
    display: "block",
    fontSize: title.length > 24 ? 54 : 70,
    fontWeight: 800,
    letterSpacing: "-0.02em",
    lineClamp: 3,
    lineHeight: 1.12,
    wordBreak: "break-word",
  };
}

// ── Component ────────────────────────────────────────────────

export function PreviewCard({
  photoSrc,
  colour,
  eyebrow,
  title,
  text,
  price,
  oldPrice,
  action,
}: PreviewCardProps) {
  const side = previewPictureSize.height;

  return (
    <div style={{ ...cardStyle, backgroundColor: colour }}>
      {photoSrc !== undefined && (
        // next/image needs a browser; this is drawn into a picture. The
        // picture's own description is in the page (lib/link-preview.ts).
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photoSrc} alt="" width={side} height={side} />
      )}

      <div style={wordsStyle}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {eyebrow !== undefined && <div style={eyebrowStyle}>{eyebrow}</div>}
          <div style={titleStyle(title)}>{title}</div>
          {text !== undefined && <div style={textStyle}>{text}</div>}
          {price !== undefined && (
            <div style={priceRowStyle}>
              <div style={priceStyle}>{price}</div>
              {oldPrice !== undefined && <div style={oldPriceStyle}>{oldPrice}</div>}
            </div>
          )}
        </div>

        <div style={footerStyle}>
          <div>{action}</div>
          <div style={wordmarkStyle}>dwadie.</div>
        </div>
      </div>
    </div>
  );
}
