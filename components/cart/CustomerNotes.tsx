"use client";

import { Textarea } from "@/components/ui/Textarea";

// Anything else for the vendor (11.16): optional, the approved Textarea
// with a character count. Added to the WhatsApp message (11.17); not saved
// anywhere (CT6).
//
// Its smallest height is the approved Textarea's 120px (TA1), not the
// brief's 100px, so every text box on the site matches (CU4). It grows as
// the shopper types.
//
// Client Component: the approved Textarea counts characters as they are
// typed.

type CustomerNotesProps = {
  /** What is typed. */
  value: string;
  /** Called with the new text on every change. */
  onChange: (value: string) => void;
  /** For layout only (outer spacing). */
  className?: string;
};

// Enough for a few sentences; the counter shows how many are left.
const longestNotes = 300;

export function CustomerNotes({ value, onChange, className }: CustomerNotesProps) {
  return (
    <Textarea
      label="Notes for the vendor (optional)"
      name="notes"
      placeholder="For example, a colour you prefer or the best time to call."
      maxLength={longestNotes}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={className}
    />
  );
}
