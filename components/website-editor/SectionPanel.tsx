import { Info } from "lucide-react";
import type { ReactNode } from "react";
import { SettingsSection } from "@/components/settings/SettingsSection";
import { Input } from "@/components/ui/Input";
import { Switch } from "@/components/ui/Switch";
import { websiteLimits } from "@/lib/website-editor";

// One homepage section on the Sections page (18.9): a switch, and while it is
// on, why it may not show yet, its heading and what is in it.
//
// Server Component: no state. The page's form keeps the values.

type SectionPanelProps = {
  /** e.g. "New arrivals". */
  title: string;
  description: string;
  /** The switch's words, e.g. "Show new arrivals". */
  switchLabel: string;
  /** The switch's name, for the browser. */
  name: string;
  isShown: boolean;
  onShownChange: (isShown: boolean) => void;
  /** What customers see instead, when there is too little to show. */
  note?: string;
  /** Left out for a section without a heading of its own. */
  heading?: {
    value: string;
    /** The template's words, used while the box is empty. */
    usual: string | undefined;
    onChange: (heading: string) => void;
  };
  /** The rest of the section's boxes. */
  children?: ReactNode;
};

const fieldsStyles = "flex flex-col gap-6";
const noteStyles = "flex gap-2.5 rounded-lg bg-muted px-4 py-3 text-sm text-foreground";
const noteIconStyles = "mt-0.5 size-4 shrink-0 text-muted-foreground";

export function SectionPanel({
  title,
  description,
  switchLabel,
  name,
  isShown,
  onShownChange,
  note,
  heading,
  children,
}: SectionPanelProps) {
  return (
    <SettingsSection title={title} description={description}>
      <div className={fieldsStyles}>
        <Switch
          label={switchLabel}
          name={`show.${name}`}
          checked={isShown}
          onChange={(event) => onShownChange(event.target.checked)}
        />

        {isShown && note !== undefined && (
          <p className={noteStyles}>
            <Info aria-hidden="true" className={noteIconStyles} />
            {note}
          </p>
        )}

        {isShown && heading !== undefined && (
          <Input
            label="Heading (optional)"
            name={`headings.${name}`}
            value={heading.value}
            onChange={(event) => heading.onChange(event.target.value)}
            maxLength={websiteLimits.sectionHeading}
            placeholder={heading.usual}
            helperText={
              heading.usual === undefined
                ? "Leave empty for no heading."
                : `Leave empty for "${heading.usual}".`
            }
          />
        )}

        {isShown && children}
      </div>
    </SettingsSection>
  );
}
