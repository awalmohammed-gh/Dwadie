"use client";

// Preview only (DDT6), not part of the component library.
// It's a Client Component because action rows need onSelect functions,
// and the Server Component preview page can't pass functions to Dropdown.

import { useState } from "react";
import {
  Copy,
  Download,
  Ellipsis,
  LogOut,
  Pencil,
  Settings,
  User,
  X,
} from "lucide-react";
import { Dropdown } from "@/components/ui/Dropdown";

export function DropdownPreview() {
  // Shows which action ran, so you can see actions work.
  const [lastChosen, setLastChosen] = useState("nothing yet");

  // choose("Edit") makes the onSelect function for the Edit row.
  function choose(label: string) {
    return () => setLastChosen(label);
  }

  // Placeholder content (preview only): sample orders, actions and links.
  // The links point at this section (#dropdown), so clicking stays on the page.
  return (
    <>
      <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">
        Last chosen: <span className="font-medium text-foreground">{lastChosen}</span>
      </p>

      <h3 className="mt-6 text-sm font-semibold text-foreground">
        Order actions (right-aligned)
      </h3>
      <div className="mt-3 flex max-w-md items-center justify-between rounded-xl border border-border bg-surface px-4 py-2">
        <span className="text-base text-foreground">Order #1042</span>
        <Dropdown
          label="More actions for order #1042"
          icon={<Ellipsis />}
          align="end"
          items={[
            { kind: "action", label: "Edit", icon: <Pencil />, onSelect: choose("Edit") },
            { kind: "action", label: "Duplicate", icon: <Copy />, onSelect: choose("Duplicate") },
            {
              kind: "action",
              label: "Download receipt",
              icon: <Download />,
              onSelect: choose("Download receipt"),
            },
            { kind: "separator" },
            {
              kind: "action",
              label: "Cancel order",
              icon: <X />,
              destructive: true,
              onSelect: choose("Cancel order"),
            },
          ]}
        />
      </div>

      <h3 className="mt-6 text-sm font-semibold text-foreground">
        Account menu (links and a disabled row)
      </h3>
      <div className="mt-3">
        <Dropdown
          label="My account"
          items={[
            { kind: "link", label: "Profile", href: "#dropdown", icon: <User /> },
            { kind: "link", label: "Settings", href: "#dropdown", icon: <Settings /> },
            { kind: "action", label: "Billing", disabled: true, onSelect: choose("Billing") },
            { kind: "separator" },
            { kind: "action", label: "Sign out", icon: <LogOut />, onSelect: choose("Sign out") },
          ]}
        />
      </div>

      <h3 className="mt-6 text-sm font-semibold text-foreground">
        Near the bottom of the page
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Scroll so this button is near the bottom of the window: the menu opens above it.
      </p>
      <div className="mt-3 pb-8">
        <Dropdown
          label="Sort by"
          items={[
            { kind: "action", label: "Newest first", onSelect: choose("Newest first") },
            { kind: "action", label: "Oldest first", onSelect: choose("Oldest first") },
            { kind: "action", label: "Price: low to high", onSelect: choose("Price: low to high") },
            { kind: "action", label: "Price: high to low", onSelect: choose("Price: high to low") },
          ]}
        />
      </div>
    </>
  );
}
