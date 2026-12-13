"use client";

// Preview only (MBT5), not part of the component library.
// It stands in for the future mobile navbar (3.7): it owns the open/closed state
// and passes it to the button, exactly as the navbar will.

import { useId, useState } from "react";
import { MobileMenuButton } from "@/components/layout/MobileMenuButton";

export function MobileMenuButtonPreview() {
  const [menuOpen, setMenuOpen] = useState(false);
  const panelId = useId();

  // The button only reports the tap; this component decides what happens.
  function toggleMenu() {
    setMenuOpen(!menuOpen);
  }

  let statusText = "Menu is closed";
  if (menuOpen) {
    statusText = "Menu is open";
  }

  return (
    <>
      <div className="mt-6 flex items-center gap-4 rounded-xl border border-border bg-surface px-4 py-3">
        <MobileMenuButton open={menuOpen} onClick={toggleMenu} controls={panelId} />
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {statusText}
        </p>
      </div>

      {/* Placeholder panel (preview only): the real one is task 3.6. It exists so
          that aria-controls points at a real element. Hidden while closed. */}
      <div
        id={panelId}
        hidden={!menuOpen}
        className="mt-3 rounded-xl border border-dashed border-input p-4 text-sm text-muted-foreground"
      >
        Menu panel placeholder (task 3.6)
      </div>
    </>
  );
}
