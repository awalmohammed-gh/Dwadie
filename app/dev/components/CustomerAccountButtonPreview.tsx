"use client";

// Preview only, not part of the component library.
// It's a Client Component because CustomerAccountButton needs an onSignOut
// function, and the Server Component preview page can't pass functions.

import { useState } from "react";
import { CustomerAccountButton } from "@/components/marketplace/CustomerAccountButton";

// Placeholder photo (preview only, AVT5): abstract shapes, not a real person.
const placeholderPhoto = "/placeholders/avatar-sample.svg";

export function CustomerAccountButtonPreview() {
  // Shows when Sign out is chosen, so you can see the action work.
  const [lastAction, setLastAction] = useState("nothing yet");

  function showSignOut() {
    setLastAction("Sign out");
  }

  // justify-end: the buttons sit on the right, as in the header, so the
  // menus open towards the left.
  return (
    <>
      <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">
        Last action: <span className="font-medium text-foreground">{lastAction}</span>
      </p>
      <div className="mt-6 flex flex-wrap items-start justify-end gap-8 rounded-xl border border-border bg-surface p-6">
        <div className="flex flex-col items-center gap-2">
          <CustomerAccountButton />
          <span className="text-xs text-muted-foreground">Signed out</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <CustomerAccountButton
            customer={{ name: "Ama Mensah" }}
            onSignOut={showSignOut}
          />
          <span className="text-xs text-muted-foreground">Initials</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <CustomerAccountButton
            customer={{ name: "Kofi Owusu", photoSrc: placeholderPhoto }}
            onSignOut={showSignOut}
          />
          <span className="text-xs text-muted-foreground">Photo</span>
        </div>
      </div>
    </>
  );
}
