import { DesktopNavbar } from "@/components/layout/DesktopNavbar";
import { MobileNavbar } from "@/components/layout/MobileNavbar";
import { landingSectionLinks } from "@/lib/navigation";

// The homepage navbar (3.36). Server Component: it only arranges the approved
// navbars (NBT1), and the menu's open/closed state lives inside MobileNavbar.
//
// Both bars are always in the page; each hides itself at the other's widths:
//   DesktopNavbar (3.4) → from 1024px: logo, links, Sign in and Start selling
//   MobileNavbar  (3.7) → below 1024px: logo and menu button, with the menu
// Both get the homepage's section links (R2) instead of the main navigation.
//
// Homepage only (NBT4): its links jump to sections of this page, so it lives
// in app/_components/, not components/layout/.

// ── Styles ───────────────────────────────────────────────────

// Keeps the navbar pinned to the top while the page scrolls (NBT2).
// MobileNavbar is already sticky; DesktopNavbar isn't, so this wrapper pins
// both, and the approved DesktopNavbar stays unchanged for other pages.
//   sticky top-0 → stays at the top of the screen
//   z-50         → above the page content (the same layer as MobileNavbar)
// No see-through background or blur here (NBT5): a blur would make the
// browser place the mobile menu inside this bar instead of on the screen.
const stickyWrapperStyles = "sticky top-0 z-50";

export function LandingNavbar() {
  return (
    <div className={stickyWrapperStyles}>
      <DesktopNavbar links={landingSectionLinks} />
      <MobileNavbar links={landingSectionLinks} />
    </div>
  );
}
