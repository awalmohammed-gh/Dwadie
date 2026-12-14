import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

// 8.31 DeleteProductDialog: Approved modal, clear warning, and destructive button.

type DeleteProductDialogProps = {
  open: boolean;
  productName: string;
  onClose: () => void;
  onConfirmDelete: () => void;
};

export function DeleteProductDialog({
  open,
  productName,
  onClose,
  onConfirmDelete,
}: DeleteProductDialogProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Delete product?"
      description="This action permanently removes the product from your storefront."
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
            Delete product
          </Button>
        </>
      }
    >
      <div className="flex items-start gap-3 rounded-xl border border-error/25 bg-error-soft p-3.5 text-sm text-error-hover">
        <AlertTriangle aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
        <p>
          Customers with a link to{" "}
          <strong className="font-semibold">&ldquo;{productName}&rdquo;</strong>{" "}
          will no longer be able to view or order it on WhatsApp.
        </p>
      </div>
    </Modal>
  );
}
