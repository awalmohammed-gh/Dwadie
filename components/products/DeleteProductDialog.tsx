import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

// Asks before deleting one product or several (8.31, 18.1).

type DeleteProductDialogProps = {
  open: boolean;
  /** The products to delete, by name. */
  productNames: string[];
  onClose: () => void;
  onConfirmDelete: () => void;
};

/** The most names listed; the rest are counted. */
const longestNameList = 5;

export function DeleteProductDialog({
  open,
  productNames,
  onClose,
  onConfirmDelete,
}: DeleteProductDialogProps) {
  const isOne = productNames.length === 1;
  const subject = isOne ? `“${productNames[0]}”` : `These ${productNames.length} products`;
  const shownNames = productNames.slice(0, longestNameList);
  const otherCount = productNames.length - shownNames.length;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isOne ? "Delete this product?" : `Delete ${productNames.length} products?`}
      description="This can't be undone."
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          {/* Main destructive action placed LAST per Modal rule MO4 */}
          <Button
            variant="destructive"
            onClick={() => {
              onConfirmDelete();
              onClose();
            }}
          >
            {isOne ? "Delete product" : `Delete ${productNames.length} products`}
          </Button>
        </>
      }
    >
      <div className="flex items-start gap-3 rounded-xl border border-error/25 bg-error-soft p-3.5 text-sm text-error-hover">
        <AlertTriangle aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
        <p>
          {subject} will be removed from your product list, your shop and the
          marketplace. To hide{" "}
          {isOne ? "it" : "them"} for now, unpublish {isOne ? "it" : "them"} instead.
        </p>
      </div>
      {!isOne && (
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-foreground">
          {shownNames.map((name, index) => (
            <li key={index}>{name}</li>
          ))}
          {otherCount > 0 && <li>and {otherCount} more</li>}
        </ul>
      )}
    </Modal>
  );
}
