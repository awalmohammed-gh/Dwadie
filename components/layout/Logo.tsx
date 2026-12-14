import Link from "next/link";

// Server Component (LGT1): no state; the logo is a link to the homepage
// (or to the page given in `href`).

type LogoColour = "green" | "white";
type LogoSize = "responsive" | "sm" | "md";

type LogoProps = {
  /** "green" (default) for light backgrounds; "white" for dark green ones (LG3). */
  colour?: LogoColour;
  /** "responsive" (default): about 100px wide below 1024px and 120px from 1024px.
      "sm" (about 100px) or "md" (about 120px) keep one size at every width (LG4). */
  size?: LogoSize;
  /** Where the logo leads. Defaults to the homepage, "/". The admin area
      (Phase 15, ADB3) points it at its own overview, "/admin". */
  href?: string;
  /** The link's name for screen readers. Defaults to "Dwadie home". Change
      it along with `href`, e.g. "Dwadie admin overview". */
  linkLabel?: string;
  className?: string;
};

// ── Styles (LGT4) ────────────────────────────────────────────

// A 44px-tall link with the wordmark centred in it (LG5).
// Extra-bold (800) Plus Jakarta Sans with slightly tight letters (LG3).
// The layout loads Plus Jakarta Sans as a variable font, so weight 800 needs nothing extra.
// leading-none: the line is exactly as tall as the text, so centring is exact.
const baseStyles =
  "inline-flex min-h-11 items-center rounded-sm font-heading font-extrabold " +
  "leading-none tracking-[-0.02em]";

// Colour (LG3). On dark green, the site uses the lime focus outline (globals.css),
// so the white logo does the same (LGT4).
const colourStyles: Record<LogoColour, string> = {
  green: "text-primary",
  white: "text-surface focus-visible:outline-accent",
};

// Size (LG4). Measured from the font's own letter widths, "dwadie." is:
//   25px (1.5625rem) → about 100px wide
//   30px (1.875rem)  → about 120px wide
// Written in rem so the logo grows with the browser's font setting.
const sizeStyles: Record<LogoSize, string> = {
  responsive: "text-[1.5625rem] lg:text-[1.875rem]",
  sm: "text-[1.5625rem]",
  md: "text-[1.875rem]",
};

export function Logo({
  colour = "green",
  size = "responsive",
  href = "/",
  linkLabel = "Dwadie home",
  className,
}: LogoProps) {
  const classes = [baseStyles, colourStyles[colour], sizeStyles[size], className]
    .filter(Boolean)
    .join(" ");

  // aria-label names the link ("Dwadie home" unless changed), so screen readers don't read
  // "dwadie dot". The visible word stays part of the name for voice control (LG5).
  return (
    <Link href={href} aria-label={linkLabel} className={classes}>
      {/* Placeholder wordmark (LG2): replace with the official logo file when it's
          supplied, e.g. <Image src="/brand/dwadie-logo.svg" alt="" …>, keeping these props.
          alt can stay empty then, because the link's aria-label already names it. */}
      dwadie.
    </Link>
  );
}
