"use client";

// Client Component (MNT1): it owns the menu's open/closed state (MB4, MN4) and
// passes it to the button and the panel, so they always agree.
// It only combines approved parts: Logo (3.1), MobileMenuButton (3.5),
// MobileNavPanel (3.6) and PageContainer. No desktop links (MN6).
// One optional prop since 3.36: which links the menu shows.

import { useEffect, useId, useState } from "react";
import { Logo } from "@/components/layout/Logo";
import { MobileMenuButton } from "@/components/layout/MobileMenuButton";
import { MobileNavPanel } from "@/components/layout/MobileNavPanel";
import { PageContainer } from "@/components/layout/PageContainer";
import type { NavLink } from "@/lib/types";

type MobileNavbarProps = {
  /** Passed on to MobileNavPanel. Left out, the menu shows the main navigation.
      The homepage passes its section links (3.36). */
  links?: NavLink[];
};

// ── Styles (MNT4) ────────────────────────────────────────────

// The bar (MN1, MN3, MN5):
//   sticky top-0          → stays at the top of the screen while the page scrolls.
//                           The panel is pinned 64px from the top (MPT7), so the bar
//                           must always be there
//   z-50                  → above the panel (z-40) and the page content
//   border-b border-border → 1px #E2E8E3 line along the bottom
//   bg-surface            → white
//   lg:hidden             → hidden from 1024px (and from screen readers); the
//                           desktop bar (3.4) takes over
const headerStyles =
  "sticky top-0 z-50 border-b border-border bg-surface lg:hidden";

// The row inside PageContainer (which adds 16px side padding, 24px from 640px):
// 64px tall, logo left, button right, both vertically centred (MN1, MN2).
const rowStyles = "flex h-16 items-center justify-between";

// The same 1024px as Tailwind's lg: (64rem), where this bar disappears.
const desktopWidthQuery = "(min-width: 64rem)";

export function MobileNavbar({ links }: MobileNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  // Links the button to the panel it controls (aria-controls).
  const panelId = useId();

  // The ☰ / ✕ button.
  function toggleMenu() {
    setMenuOpen(!menuOpen);
  }

  // Esc, link taps and Tabbing out (reported by the panel).
  function closeMenu() {
    setMenuOpen(false);
  }

  // Close the menu if the window becomes desktop-wide while it's open (MN4),
  // e.g. a tablet turned sideways. This bar and its panel disappear at that
  // width; without this, the hidden menu would still lock the page's scrolling.
  // The listener only exists while the menu is open.
  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const desktopWidth = window.matchMedia(desktopWidthQuery);

    function handleWidthChange() {
      if (desktopWidth.matches) {
        setMenuOpen(false);
      }
    }

    desktopWidth.addEventListener("change", handleWidthChange);
    return () => desktopWidth.removeEventListener("change", handleWidthChange);
  }, [menuOpen]);

  // Code order = Tab order: logo, menu button, then the panel (MN5).
  // The panel sits inside the header, so hiding the header from 1024px hides it too.
  return (
    <header className={headerStyles}>
      <PageContainer className={rowStyles}>
        {/* size="sm" (always ~100px): this bar only shows below 1024px. */}
        <Logo size="sm" />
        <MobileMenuButton open={menuOpen} onClick={toggleMenu} controls={panelId} />
      </PageContainer>

      {/* Default "screen" mode: pinned 64px from the top, filling the screen. */}
      <MobileNavPanel
        id={panelId}
        open={menuOpen}
        onClose={closeMenu}
        links={links}
      />
    </header>
  );
}
