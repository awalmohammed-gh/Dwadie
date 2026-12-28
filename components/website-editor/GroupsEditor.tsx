import { Input } from "@/components/ui/Input";
import { EditableList } from "@/components/website-editor/EditableList";
import { FeaturedPicker } from "@/components/website-editor/FeaturedPicker";
import { groupLimits, type GroupRow } from "@/lib/sections-editor";
import type { StoreTemplateId } from "@/lib/types";
import { newRowId, type WebsiteChoice } from "@/lib/website-editor";

// The product groups on the Sections page (18.9): a name and the products for
// each. They can be added, removed and moved.
//
// Server Component: no state. The page's form keeps the groups.

type GroupsEditorProps = {
  groups: GroupRow[];
  products: WebsiteChoice[];
  templateId: StoreTemplateId;
  errors: Record<string, string | undefined>;
  onChange: (groups: GroupRow[]) => void;
};

const fieldsStyles = "flex flex-col gap-5";

export function GroupsEditor({
  groups,
  products,
  templateId,
  errors,
  onChange,
}: GroupsEditorProps) {
  return (
    <EditableList
      rows={groups}
      onChange={onChange}
      makeRow={(): GroupRow => ({ id: newRowId(), address: "", title: "", productSlugs: [] })}
      rowName="Group"
      addLabel="Add a group"
      emptyText="No groups yet."
      largestCount={groupLimits.most}
      renderRow={(row, index, change) => (
        <div className={fieldsStyles}>
          <Input
            label="Name"
            name={`groups.${index}.title`}
            value={row.title}
            onChange={(event) => change({ title: event.target.value })}
            maxLength={groupLimits.title}
            placeholder="Gift ideas"
            error={errors[`groups.${index}.title`]}
          />
          <FeaturedPicker
            title="Products in this group"
            noun="products"
            choices={products}
            chosenSlugs={row.productSlugs}
            onChange={(productSlugs) => change({ productSlugs })}
            largestCount={groupLimits.productsIn(templateId)}
            emptyText="Products appear here once you have published some."
          />
        </div>
      )}
    />
  );
}
