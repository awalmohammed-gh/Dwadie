import { AuthActions } from "@/components/layout/AuthActions";
import { DesktopNavLinks } from "@/components/layout/DesktopNavLinks";
import { Logo } from "@/components/layout/Logo";
import { PageContainer } from "@/components/layout/PageContainer";
import type { NavLink } from "@/lib/types";

// Server Component (DNT1). It only combines approved parts: Logo (3.1),
// DesktopNavLinks (3.2), AuthActions (3.3) and PageContainer.
// DesktopNavLinks is a Client Component inside it, so only that row runs in the browser.
// One optional prop since 3.36: which links the middle shows.

type DesktopNavbarProps = {
  /** Passed on to DesktopNavLinks. Left out, the bar shows the main navigation.
      The homepage passes its section links (3.36). */
  links?: NavLink[];
};

// ── Styles (DNT4) ────────────────────────────────────────────

// The full-width bar (DN1, DN3, DN5):
//   hidden lg:block       → shown from 1024px only. display:none below that also
//                           hides it from screen readers, so the mobile header is
//                           the only one they find
//   border-b border-border → 1px #E2E8E3 line along the bottom
//   bg-surface            → white
const headerStyles = "hidden border-b border-border bg-surface lg:block";

// The row inside PageContainer (which adds the 1280px max width and 32px padding):
//   h-19                     → 76px tall
//   grid-cols-[1fr_auto_1fr] → three columns: the two sides share the leftover space
//                              equally and the middle fits the links, so the links
//                              sit exactly in the centre (DN2)
//   items-center             → everything vertically centred
const rowStyles = "grid h-19 grid-cols-[1fr_auto_1fr] items-center";

// Grid items stretch to fill their column by default. justify-self-start keeps the
// logo at its own width, so the whole left third doesn't become one big link.
const logoPosition = "justify-self-start";

// Pushes the buttons to the right edge.
const actionsPosition = "justify-self-end";

export function DesktopNavbar({ links }: DesktopNavbarProps) {
  // Code order = screen order = Tab order: logo, links, actions (DN5).
  return (
    <header className={headerStyles}>
      <PageContainer className={rowStyles}>
        {/* size="md" (always ~120px): this bar only shows from 1024px. */}
        <Logo size="md" className={logoPosition} />
        <DesktopNavLinks links={links} />
        <AuthActions className={actionsPosition} />
      </PageContainer>
    </header>
  );
}
