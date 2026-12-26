"use client";

import { SettingsSection } from "@/components/settings/SettingsSection";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { EditableList } from "@/components/website-editor/EditableList";
import { SavedWebsite } from "@/components/website-editor/SavedWebsite";
import { useWebsiteForm } from "@/components/website-editor/useWebsiteForm";
import { WebsiteForm } from "@/components/website-editor/WebsiteForm";
import type { StoreWebsite } from "@/lib/types";
import {
  checkQuestions,
  newRowId,
  questionsChangesFrom,
  questionsValuesFrom,
  websiteLimits,
} from "@/lib/website-editor";

// The website editor's Questions tab (17.14): the questions and answers on
// the store's website, in the order shown.
//
// Client Component: it keeps the values (useWebsiteForm).

const fieldsStyles = "flex flex-col gap-6";

export function QuestionsForm({ builtWebsite }: { builtWebsite: StoreWebsite }) {
  return (
    <SavedWebsite builtWebsite={builtWebsite}>
      {(website) => <QuestionsFields website={website} />}
    </SavedWebsite>
  );
}

function QuestionsFields({ website }: { website: StoreWebsite }) {
  const form = useWebsiteForm({
    website,
    valuesFrom: questionsValuesFrom,
    checkValues: checkQuestions,
    changesFrom: questionsChangesFrom,
  });
  const { values, shownErrors, updateValue } = form;

  return (
    <WebsiteForm form={form}>
      <SettingsSection
        title="Questions and answers"
        description="Answer what customers often ask, such as delivery times and how to pay."
      >
        <EditableList
          rows={values.questions}
          onChange={(rows) => updateValue("questions", rows)}
          makeRow={() => ({ id: newRowId(), question: "", answer: "" })}
          rowName="Question"
          addLabel="Add a question"
          emptyText="No questions yet. The page asks customers to message you on WhatsApp."
          largestCount={websiteLimits.questions}
          renderRow={(row, index, change) => (
            <div className={fieldsStyles}>
              <Input
                label="Question"
                name={`questions.${index}.question`}
                value={row.question}
                onChange={(event) => change({ question: event.target.value })}
                maxLength={websiteLimits.question}
                placeholder="How long does delivery take?"
                error={shownErrors[`questions.${index}.question`]}
              />
              <Textarea
                label="Answer"
                name={`questions.${index}.answer`}
                value={row.answer}
                onChange={(event) => change({ answer: event.target.value })}
                maxLength={websiteLimits.answer}
                error={shownErrors[`questions.${index}.answer`]}
              />
            </div>
          )}
        />
      </SettingsSection>
    </WebsiteForm>
  );
}
