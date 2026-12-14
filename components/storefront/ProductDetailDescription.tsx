// The product's description (10.20, SV14): 15px text with 1.7 line
// spacing, at most about 65 characters a line. A blank line in the
// vendor's text starts a new paragraph.
//
// Server Component: no state.

type ProductDetailDescriptionProps = {
  children: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// Paragraphs 12px apart, at most 65 characters wide.
const wrapperStyles = "flex max-w-[65ch] flex-col gap-3";

// 15px, 1.7 line height, near black so long text stays easy to read.
const paragraphStyles = "text-[15px] leading-[1.7] text-foreground";

// Splits the text at blank lines and drops empty pieces.
function toParagraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph !== "");
}

export function ProductDetailDescription({
  children,
  className,
}: ProductDetailDescriptionProps) {
  let wrapperClasses = wrapperStyles;
  if (className) {
    wrapperClasses = `${wrapperStyles} ${className}`;
  }

  return (
    <div className={wrapperClasses}>
      {toParagraphs(children).map((paragraph, index) => (
        // The paragraphs never move, so their order is a stable key.
        <p key={index} className={paragraphStyles}>
          {paragraph}
        </p>
      ))}
    </div>
  );
}
