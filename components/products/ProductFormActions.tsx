import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";

// 8.29 ProductFormActions: Cancel, Save draft and Publish actions.

type ProductFormActionsProps = {
  /** The page Cancel goes to. */
  cancelHref: string;
  onSaveDraft: () => void;
  onPublish: () => void;
  /** The first button's words. "Save changes" on an archived product's
      edit page, where saving keeps it archived. Defaults to "Save draft". */
  saveLabel?: string;
  publishLabel?: string;
  disabled?: boolean;
};

export function ProductFormActions({
  cancelHref,
  onSaveDraft,
  onPublish,
  saveLabel = "Save draft",
  publishLabel = "Publish product",
  disabled = false,
}: ProductFormActionsProps) {
  return (
    <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <ButtonLink href={cancelHref} variant="ghost" className="w-full sm:w-auto">
          Cancel
        </ButtonLink>
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
        <Button
          variant="outline"
          onClick={onSaveDraft}
          disabled={disabled}
          className="w-full sm:w-auto"
        >
          {saveLabel}
        </Button>

        <Button
          variant="primary"
          onClick={onPublish}
          disabled={disabled}
          className="w-full sm:w-auto"
        >
          {publishLabel}
        </Button>
      </div>
    </div>
  );
}
