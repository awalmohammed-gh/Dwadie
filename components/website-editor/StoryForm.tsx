"use client";

import { SettingsSection } from "@/components/settings/SettingsSection";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { EditableList } from "@/components/website-editor/EditableList";
import { PictureField } from "@/components/website-editor/PictureField";
import { SavedWebsite } from "@/components/website-editor/SavedWebsite";
import { useWebsiteForm } from "@/components/website-editor/useWebsiteForm";
import { WebsiteForm } from "@/components/website-editor/WebsiteForm";
import type { StoreWebsite } from "@/lib/types";
import {
  checkStory,
  newRowId,
  storyChangesFrom,
  storyValuesFrom,
  websiteLimits,
} from "@/lib/website-editor";

// The website editor's Our story tab (17.12): the About page's heading,
// story, picture and year, then up to three cards for what the store cares
// about. The homepage shows the first paragraph too.
//
// Client Component: it keeps the values (useWebsiteForm).

const fieldsStyles = "flex flex-col gap-6";
const yearWidth = "max-w-60";

export function StoryForm({ builtWebsite }: { builtWebsite: StoreWebsite }) {
  return (
    <SavedWebsite builtWebsite={builtWebsite}>
      {(website) => <StoryFields website={website} />}
    </SavedWebsite>
  );
}

function StoryFields({ website }: { website: StoreWebsite }) {
  const form = useWebsiteForm({
    website,
    valuesFrom: storyValuesFrom,
    checkValues: checkStory,
    changesFrom: storyChangesFrom,
  });
  const { values, shownErrors, updateValue } = form;

  return (
    <WebsiteForm form={form}>
      <SettingsSection
        title="Your story"
        description="Your About page. The first paragraph also shows on your homepage."
      >
        <div className={fieldsStyles}>
          <Input
            label="Heading"
            name="heading"
            value={values.heading}
            onChange={(event) => updateValue("heading", event.target.value)}
            maxLength={websiteLimits.heading}
            error={shownErrors.heading}
          />
          <Textarea
            label="Story"
            name="story"
            value={values.story}
            onChange={(event) => updateValue("story", event.target.value)}
            maxLength={websiteLimits.story}
            helperText="Leave an empty line to start a new paragraph."
            error={shownErrors.story}
          />
          <Input
            label="Year you started (optional)"
            name="foundedYear"
            inputMode="numeric"
            value={values.foundedYear}
            onChange={(event) => updateValue("foundedYear", event.target.value)}
            maxLength={4}
            placeholder="2019"
            error={shownErrors.foundedYear}
            className={yearWidth}
          />
          <PictureField
            name="picture"
            picture={values.picture}
            description={values.pictureDescription}
            onPictureChange={(picture) => updateValue("picture", picture)}
            onDescriptionChange={(description) =>
              updateValue("pictureDescription", description)
            }
            error={shownErrors.pictureDescription}
          />
        </div>
      </SettingsSection>

      <SettingsSection
        title="What you care about"
        description="Short cards under your story, such as how your products are made."
      >
        <EditableList
          rows={values.values}
          onChange={(rows) => updateValue("values", rows)}
          makeRow={() => ({ id: newRowId(), title: "", text: "" })}
          rowName="Card"
          addLabel="Add a card"
          emptyText="No cards yet, so this part of the page is hidden."
          largestCount={websiteLimits.values}
          renderRow={(row, index, change) => (
            <div className={fieldsStyles}>
              <Input
                label="Title"
                name={`values.${index}.title`}
                value={row.title}
                onChange={(event) => change({ title: event.target.value })}
                maxLength={websiteLimits.valueTitle}
                placeholder="Made locally"
                error={shownErrors[`values.${index}.title`]}
              />
              <Textarea
                label="Text"
                name={`values.${index}.text`}
                value={row.text}
                onChange={(event) => change({ text: event.target.value })}
                maxLength={websiteLimits.valueText}
                error={shownErrors[`values.${index}.text`]}
              />
            </div>
          )}
        />
      </SettingsSection>
    </WebsiteForm>
  );
}
