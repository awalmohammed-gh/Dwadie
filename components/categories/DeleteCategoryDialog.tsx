import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

// 9.12 DeleteCategoryDialog: Clear consequences and confirmation action.

type DeleteCategoryDialogProps = {
  open: boolean;
  categoryName: string;
  productCount: number;
  onClose: () => void;
  onConfirmDelete: () => void;
};

export function DeleteCategoryDialog({
  open,
  categoryName,
  productCount,
  onClose,
  onConfirmDelete,
}: DeleteCategoryDialogProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Delete category?"
      description="This removes the category from your storefront navigation and filters."
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          {/* Destructive confirmation placed LAST per Modal rule MO4 */}
          <Button
            variant="destructive"
            onClick={() => {
              onConfirmDelete();
              onClose();
            }}
          >
            Delete category
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-3 text-sm">
        <div className="flex items-start gap-3 rounded-xl border border-error/25 bg-error-soft p-3.5 text-error-hover">
          <AlertTriangle
            aria-hidden="true"
            className="mt-0.5 size-5 shrink-0"
          />
          <div>
            {productCount > 0 ? (
              <p>
                <strong className="font-semibold">
                  &ldquo;{categoryName}&rdquo;
                </strong>{" "}
                currently contains{" "}
                <strong className="font-semibold tabular-nums">
                  {productCount} {productCount === 1 ? "product" : "products"}
                </strong>
                . Those products will become uncategorized until you assign them
                to another category.
              </p>
            ) : (
              <p>
                <strong className="font-semibold">
                  &ldquo;{categoryName}&rdquo;
                </strong>{" "}
                has no products assigned and will be permanently removed.
              </p>
            )}
          </div>
        </div>

        <p className="text-xs text-muted-foreground">
          Deleting a category never deletes your products.
        </p>
      </div>
    </Modal>
  );
}
