"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown, MapPin } from "lucide-react";
import { allOfGhana } from "@/lib/locations";

// "Deliver to Ghana" with a menu of places, in the top strip of the
// marketplace header.

type DeliveryLocationPickerProps = {
  selectedLocation: string;
  onLocationChange: (location: string) => void;
  locations: readonly string[];
};

// ── Styles ───────────────────────────────────────────────────

const buttonStyles =
  "inline-flex items-center rounded-sm whitespace-nowrap text-foreground hover:text-primary";

// The menu: a 176px white card under the button, scrolling if it is taller
// than 60% of the screen.
const menuStyles =
  "absolute top-full left-0 z-40 mt-1 max-h-[60dvh] w-44 overflow-y-auto " +
  "rounded-xl border border-border bg-surface p-1.5 shadow-lg";
const optionStyles =
  "flex min-h-10 w-full items-center rounded-lg px-3 text-left text-sm hover:bg-muted";
const chosenOptionStyles = `${optionStyles} bg-primary-soft font-semibold text-primary`;

export function DeliveryLocationPicker({
  selectedLocation,
  onLocationChange,
  locations,
}: DeliveryLocationPickerProps) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  // "Deliver to Ghana" reads better than "Deliver to All of Ghana".
  let placeName = selectedLocation;
  if (selectedLocation === allOfGhana) {
    placeName = "Ghana";
  }

  // Escape closes the menu and puts focus back on its button.
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
      trigger.current?.focus();
    }
  }

  function chooseLocation(location: string) {
    onLocationChange(location);
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <div className="relative" onKeyDown={handleKeyDown}>
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={buttonStyles}
      >
        <span className="flex min-h-9 items-center gap-1.5">
          <MapPin aria-hidden="true" className="size-4 shrink-0 text-forest" />
          {/* Below 360px "Deliver to" is only read out, to leave room for the place. */}
          <span className="max-[359px]:sr-only">Deliver to</span>
          {/* A long place name is cut short with dots on phones. */}
          <span className="max-w-24 truncate font-bold sm:max-w-none">{placeName}</span>
          <ChevronDown aria-hidden="true" className="size-3.5 shrink-0" />
        </span>
      </button>
      {open && (
        <>
          {/* A see-through layer over the page: a tap anywhere else closes the menu. */}
          <div aria-hidden="true" onClick={() => setOpen(false)} className="fixed inset-0 z-30" />
          <ul aria-label="Shopping location" className={menuStyles}>
            {locations.map((location) => {
              const isChosen = location === selectedLocation;
              return (
                <li key={location}>
                  <button
                    type="button"
                    aria-pressed={isChosen}
                    onClick={() => chooseLocation(location)}
                    className={isChosen ? chosenOptionStyles : optionStyles}
                  >
                    {location}
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
