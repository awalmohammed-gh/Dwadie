"use client";

import { SettingsSection } from "@/components/settings/SettingsSection";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { EditableList } from "@/components/website-editor/EditableList";
import { SavedWebsite } from "@/components/website-editor/SavedWebsite";
import { useWebsiteForm } from "@/components/website-editor/useWebsiteForm";
import { WebsiteForm } from "@/components/website-editor/WebsiteForm";
import type { StorePolicyKey, StoreWebsite } from "@/lib/types";
import {
  checkPolicies,
  newRowId,
  policiesChangesFrom,
  policiesValuesFrom,
  websiteLimits,
  type PolicyValues,
} from "@/lib/website-editor";

// The website editor's Policies tab (17.15): one panel for each of the
// store's four policies, with its one sentence summary and its parts. The
// titles are fixed, and a policy whose words change is dated the day it is
// saved.
//
// Client Component: it keeps the values (useWebsiteForm).

const fieldsStyles = "flex flex-col gap-6";

export function PoliciesForm({ builtWebsite }: { builtWebsite: StoreWebsite }) {
  return (
    <SavedWebsite builtWebsite={builtWebsite}>
      {(website) => <PoliciesFields website={website} />}
    </SavedWebsite>
  );
}

function PoliciesFields({ website }: { website: StoreWebsite }) {
  const form = useWebsiteForm({
    website,
    valuesFrom: policiesValuesFrom,
    checkValues: checkPolicies,
    changesFrom: policiesChangesFrom,
  });
  const { values, shownErrors, updateValue } = form;

  function changePolicy(key: StorePolicyKey, changes: Partial<PolicyValues>) {
    updateValue(
      "policies",
      values.policies.map((policy) => (policy.key === key ? { ...policy, ...changes } : policy)),
    );
  }

  return (
    <WebsiteForm form={form}>
      {values.policies.map((policy) => (
        <SettingsSection key={policy.key} title={policy.title}>
          <div className={fieldsStyles}>
            <Input
              label="In one sentence"
              name={`${policy.key}.summary`}
              value={policy.summary}
              onChange={(event) => changePolicy(policy.key, { summary: event.target.value })}
              maxLength={websiteLimits.question}
              error={shownErrors[`${policy.key}.summary`]}
            />
            <EditableList
              rows={policy.sections}
              onChange={(sections) => changePolicy(policy.key, { sections })}
              makeRow={() => ({ id: newRowId(), heading: "", text: "" })}
              rowName="Part"
              addLabel="Add a part"
              emptyText="No parts yet, so the page shows only the sentence above."
              largestCount={websiteLimits.policySections}
              renderRow={(row, index, change) => (
                <div className={fieldsStyles}>
                  <Input
                    label="Heading"
                    name={`${policy.key}.${index}.heading`}
                    value={row.heading}
                    onChange={(event) => change({ heading: event.target.value })}
                    maxLength={websiteLimits.heading}
                    error={shownErrors[`${policy.key}.${index}.heading`]}
                  />
                  <Textarea
                    label="Text"
                    name={`${policy.key}.${index}.text`}
                    value={row.text}
                    onChange={(event) => change({ text: event.target.value })}
                    maxLength={websiteLimits.policyText}
                    helperText="Leave an empty line to start a new paragraph."
                    error={shownErrors[`${policy.key}.${index}.text`]}
                  />
                </div>
              )}
            />
          </div>
        </SettingsSection>
      ))}
    </WebsiteForm>
  );
}
