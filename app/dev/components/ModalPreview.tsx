"use client";

// Preview only (MOT7), not part of the component library.
// It's a Client Component because each modal needs open/close state.

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";

// Which modal is open, or none.
type OpenModal = "cancel-order" | "edit-address" | "terms" | null;

// Placeholder content (preview only): about 15 paragraphs, to show the body scrolling.
const termsParagraphs = Array.from(
  { length: 15 },
  (_, index) =>
    `${index + 1}. Placeholder terms text. Orders are confirmed by the seller ` +
    "before payment is taken. Delivery times are estimates and can change. " +
    "Refunds go back to the original payment method.",
);

export function ModalPreview() {
  const [openModal, setOpenModal] = useState<OpenModal>(null);
  // Shows what the main actions did, so you can see them work.
  const [lastResult, setLastResult] = useState("nothing yet");

  // Every modal uses this for onClose: it only closes (see the onClose comment in Modal.tsx).
  function closeModal() {
    setOpenModal(null);
  }

  // Placeholder content (preview only): sample orders, addresses and terms.
  return (
    <>
      <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">
        Last result:{" "}
        <span className="font-medium text-foreground">{lastResult}</span>
      </p>

      <div className="mt-3 flex flex-wrap gap-3">
        <Button variant="outline" onClick={() => setOpenModal("cancel-order")}>
          Cancel order…
        </Button>
        <Button variant="outline" onClick={() => setOpenModal("edit-address")}>
          Edit delivery address…
        </Button>
        <Button variant="outline" onClick={() => setOpenModal("terms")}>
          Terms of sale…
        </Button>
      </div>

      {/* 1. Confirmation with a red main action (main action last). */}
      <Modal
        open={openModal === "cancel-order"}
        onClose={closeModal}
        title="Cancel order #1042?"
        description="This can't be undone."
        footer={
          <>
            <Button variant="outline" onClick={closeModal}>
              Keep order
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                setLastResult("Order #1042 cancelled");
                closeModal();
              }}
            >
              Cancel order
            </Button>
          </>
        }
      >
        <p className="text-base text-foreground">
          The buyer will be refunded in 3 to 5 working days.
        </p>
      </Modal>

      {/* 2. Short form. Overlay clicks don't close it, so typing isn't lost. */}
      <Modal
        open={openModal === "edit-address"}
        onClose={closeModal}
        title="Edit delivery address"
        closeOnOverlayClick={false}
        footer={
          <>
            <Button variant="outline" onClick={closeModal}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                // Placeholder: no backend yet, so Save only closes.
                setLastResult("Address saved (placeholder)");
                closeModal();
              }}
            >
              Save
            </Button>
          </>
        }
      >
        <div className="grid gap-4">
          <Input label="Street address" autoComplete="street-address" />
          <Input label="City" autoComplete="address-level2" />
          <Input label="Phone number" type="tel" autoComplete="tel" />
        </div>
      </Modal>

      {/* 3. Long text: only the body scrolls; title and footer stay visible. */}
      <Modal
        open={openModal === "terms"}
        onClose={closeModal}
        title="Terms of sale"
        footer={<Button onClick={closeModal}>Close</Button>}
      >
        <div className="grid gap-3 text-sm text-foreground">
          {termsParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Modal>
    </>
  );
}
