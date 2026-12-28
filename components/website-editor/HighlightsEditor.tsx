import { SettingsSection } from "@/components/settings/SettingsSection";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { EditableList } from "@/components/website-editor/EditableList";
import type { StoreHighlightIcon } from "@/lib/types";
import {
  highlightIconNames,
  newRowId,
  websiteLimits,
  type HighlightRow,
} from "@/lib/website-editor";

// The short reasons to buy under the homepage's opening section, in the
// website editor (17.11): a few words and an icon each.
//
// Server Component: no state. The homepage form keeps the values.

type HighlightsEditorProps = {
  highlights: HighlightRow[];
  /** Whether the strip is switched on (the Sections tab). */
  areShown: boolean;
  errors: Record<string, string | undefined>;
  onChange: (highlights: HighlightRow[]) => void;
};

const rowFieldsStyles = "grid items-start gap-4 sm:grid-cols-2";

const iconChoices = Object.entries(highlightIconNames) as [StoreHighlightIcon, string][];

export function HighlightsEditor({
  highlights,
  areShown,
  errors,
  onChange,
}: HighlightsEditorProps) {
  let description = "A few words each, in a strip near the top of your homepage.";
  if (!areShown) {
    description = "Hidden for now. Switch them on again on the Sections page.";
  }

  return (
    <SettingsSection
      title="Reasons to buy"
      description={description}
    >
      <EditableList
        rows={highlights}
        onChange={onChange}
        makeRow={(): HighlightRow => ({ id: newRowId(), icon: "quality", title: "" })}
        rowName="Reason"
        addLabel="Add a reason"
        emptyText="No reasons yet, so the strip is hidden."
        largestCount={websiteLimits.highlights}
        renderRow={(row, index, change) => (
          <div className={rowFieldsStyles}>
            <Input
              label="Words"
              name={`highlights.${index}.title`}
              value={row.title}
              onChange={(event) => change({ title: event.target.value })}
              maxLength={websiteLimits.highlightTitle}
              placeholder="Delivery across Accra"
              error={errors[`highlights.${index}.title`]}
            />
            <Select
              label="Icon"
              name={`highlights.${index}.icon`}
              value={row.icon}
              onChange={(event) =>
                change({ icon: event.target.value as StoreHighlightIcon })
              }
            >
              {iconChoices.map(([icon, name]) => (
                <option key={icon} value={icon}>
                  {name}
                </option>
              ))}
            </Select>
          </div>
        )}
      />
    </SettingsSection>
  );
}
