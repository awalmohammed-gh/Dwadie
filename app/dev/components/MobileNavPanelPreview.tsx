"use client";

// Preview only (MPT8), not part of the component library.
// A 360px phone frame with a mock header. It owns the open/closed state and passes
// it to the approved menu button and the panel, as the mobile navbar (3.7) will.
// The panels use position="inline" so they fit in the frame instead of
// covering the real screen.

import { useId, useState } from "react";
import { Logo } from "@/components/layout/Logo";
import { MobileMenuButton } from "@/components/layout/MobileMenuButton";
import { MobileNavPanel } from "@/components/layout/MobileNavPanel";

// The frame and mock header (preview only).
const phoneFrame = "mt-3 w-full max-w-90 overflow-hidden rounded-xl border border-border";
const mockHeader =
  "flex h-16 items-center justify-between border-b border-border bg-surface px-4";

// The always-open example can't be closed, so its onClose does nothing.
function doNothing() {}

export function MobileNavPanelPreview() {
  const [menuOpen, setMenuOpen] = useState(false);
  const panelId = useId();
  const alwaysOpenPanelId = useId();

  function toggleMenu() {
    setMenuOpen(!menuOpen);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <h3 className="mt-6 text-sm font-semibold text-foreground">
        Interactive: tap ☰ to open
      </h3>
      <div className={phoneFrame}>
        <div className={mockHeader}>
          <Logo size="sm" />
          <MobileMenuButton open={menuOpen} onClick={toggleMenu} controls={panelId} />
        </div>
        <MobileNavPanel
          id={panelId}
          open={menuOpen}
          onClose={closeMenu}
          position="inline"
        />
      </div>

      <h3 className="mt-6 text-sm font-semibold text-foreground">
        Always open, as if on /businesses
      </h3>
      <div className={phoneFrame}>
        <MobileNavPanel
          id={alwaysOpenPanelId}
          open
          onClose={doNothing}
          position="inline"
          currentPath="/businesses"
        />
      </div>
    </>
  );
}
