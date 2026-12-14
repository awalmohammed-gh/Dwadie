import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";

// 8.29 ProductFormActions: Cancel, Save draft and Publish actions.

type ProductFormActionsProps = {
  cancelHref?: string;
  onCancel?: () => void;
  onSaveDraft: () => void;
  onPublish: () => void;
  publishLabel?: string;
  disabled?: boolean;
};

export function ProductFormActions({
  cancelHref = "/dashboard/products",
  onCancel,
  onSaveDraft,
  onPublish,
  publishLabel = "Publish product",
  disabled = false,
}: ProductFormActionsProps) {
  return (
    <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        {onCancel ? (
          <Button
            variant="ghost"
            onClick={onCancel}
            disabled={disabled}
            className="w-full sm:w-auto"
          >
            Cancel
          </Button>
        ) : (
          <ButtonLink
            href={cancelHref}
            variant="ghost"
            className="w-full sm:w-auto"
          >
            Cancel
          </ButtonLink>
        )}
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
        <Button
          variant="outline"
          onClick={onSaveDraft}
          disabled={disabled}
          className="w-full sm:w-auto"
        >
          Save draft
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
