"use client";

import { SettingsSection } from "@/components/settings/SettingsSection";
import { Input } from "@/components/ui/Input";
import { EditableList } from "@/components/website-editor/EditableList";
import { SavedWebsite } from "@/components/website-editor/SavedWebsite";
import { useWebsiteForm } from "@/components/website-editor/useWebsiteForm";
import { WebsiteForm } from "@/components/website-editor/WebsiteForm";
import type { StoreWebsite } from "@/lib/types";
import {
  checkContact,
  contactChangesFrom,
  contactValuesFrom,
  newRowId,
  websiteLimits,
} from "@/lib/website-editor";

// The website editor's Contact tab (17.13): the Contact page's email, reply
// time, area and opening hours. The bottom of every page shows them too.
//
// The WhatsApp number is not here: it is in Settings with the business's
// details, and the website never prints it (SV12).
//
// Client Component: it keeps the values (useWebsiteForm).

const fieldsStyles = "flex flex-col gap-6";
const hoursStyles = "grid items-start gap-4 sm:grid-cols-2";

export function ContactForm({ builtWebsite }: { builtWebsite: StoreWebsite }) {
  return (
    <SavedWebsite builtWebsite={builtWebsite}>
      {(website) => <ContactFields website={website} />}
    </SavedWebsite>
  );
}

function ContactFields({ website }: { website: StoreWebsite }) {
  const form = useWebsiteForm({
    website,
    valuesFrom: contactValuesFrom,
    checkValues: checkContact,
    changesFrom: contactChangesFrom,
  });
  const { values, shownErrors, updateValue } = form;

  return (
    <WebsiteForm form={form}>
      <SettingsSection
        title="Contact details"
        description="Everyone can see these. Your WhatsApp number is set in Settings and is never printed on your website."
      >
        <div className={fieldsStyles}>
          <Input
            label="Email (optional)"
            name="email"
            type="email"
            autoComplete="off"
            value={values.email}
            onChange={(event) => updateValue("email", event.target.value)}
            maxLength={websiteLimits.contactLine}
            placeholder="yourstore@example.com"
            error={shownErrors.email}
          />
          <Input
            label="How soon you reply"
            name="responseTime"
            value={values.responseTime}
            onChange={(event) => updateValue("responseTime", event.target.value)}
            maxLength={websiteLimits.contactLine}
            placeholder="We usually reply on WhatsApp within an hour."
            error={shownErrors.responseTime}
          />
          <Input
            label="Your area"
            name="address"
            value={values.address}
            onChange={(event) => updateValue("address", event.target.value)}
            maxLength={websiteLimits.contactLine}
            placeholder="Osu, Accra"
            helperText="A neighbourhood and town is enough. Don't put your home address here."
            error={shownErrors.address}
          />
          <Input
            label="Where you deliver"
            name="areaServed"
            value={values.areaServed}
            onChange={(event) => updateValue("areaServed", event.target.value)}
            maxLength={websiteLimits.contactLine}
            placeholder="All of Greater Accra"
            error={shownErrors.areaServed}
          />
        </div>
      </SettingsSection>

      <SettingsSection title="Opening hours" description="When customers can reach you.">
        <EditableList
          rows={values.openingHours}
          onChange={(rows) => updateValue("openingHours", rows)}
          makeRow={() => ({ id: newRowId(), days: "", hours: "" })}
          rowName="Line"
          addLabel="Add hours"
          emptyText="No hours yet. Customers are told to ask on WhatsApp."
          largestCount={websiteLimits.openingHours}
          renderRow={(row, index, change) => (
            <div className={hoursStyles}>
              <Input
                label="Days"
                name={`openingHours.${index}.days`}
                value={row.days}
                onChange={(event) => change({ days: event.target.value })}
                maxLength={websiteLimits.hoursDays}
                placeholder="Monday to Friday"
                error={shownErrors[`openingHours.${index}.days`]}
              />
              <Input
                label="Hours"
                name={`openingHours.${index}.hours`}
                value={row.hours}
                onChange={(event) => change({ hours: event.target.value })}
                maxLength={websiteLimits.hoursTimes}
                placeholder="9am to 6pm"
                error={shownErrors[`openingHours.${index}.hours`]}
              />
            </div>
          )}
        />
      </SettingsSection>
    </WebsiteForm>
  );
}
