"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Textarea } from "@/components/ui/Textarea";
import { checkSuspensionReason, suspensionReasonMaxLength } from "@/lib/admin";

// Confirming a suspension (15.17), in the approved Modal: a warning about
// what suspending does, a box for the reason, and a red "Suspend
// business" button.
//
// The reason is required (at least 10 characters). A try without one
// shows the message under the box and puts the keyboard in it.
//
// PRETEND (ADM6): confirming only changes what the page shows.
//
// Client Component: it keeps the typed reason.

type SuspendBusinessDialogProps = {
  open: boolean;
  /** Sets `open` to false. */
  onClose: () => void;
  businessName: string;
  /** Runs with the tidied reason once it passes the check. */
  onConfirm: (reason: string) => void;
};

// ── Styles ───────────────────────────────────────────────────

// The warning: pale amber box, 12px corners, dark amber words (6.37:1)
// beside a triangle icon.
const warningBox =
  "flex gap-3 rounded-xl bg-warning-soft p-4 text-sm leading-relaxed text-warning-strong";
const warningIcon = "mt-0.5 size-4.5 shrink-0";

// 20px between the warning and the reason box.
const reasonSpacing = "mt-5";

export function SuspendBusinessDialog({
  open,
  onClose,
  businessName,
  onConfirm,
}: SuspendBusinessDialogProps) {
  const formId = useId();
  const [reason, setReason] = useState("");
  const [hasTried, setHasTried] = useState(false);
  const reasonRef = useRef<HTMLTextAreaElement>(null);

  const error = checkSuspensionReason(reason);

  // The message waits for the first try.
  let shownError: string | undefined;
  if (hasTried) {
    shownError = error;
  }

  // Each opening starts with an empty box.
  function close() {
    setReason("");
    setHasTried(false);
    onClose();
  }

  function confirm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHasTried(true);
    if (error !== undefined) {
      reasonRef.current?.focus();
      return;
    }
    onConfirm(reason.trim());
    setReason("");
    setHasTried(false);
  }

  return (
    <Modal
      open={open}
      onClose={close}
      title={`Suspend ${businessName}?`}
      description="Only do this when the business breaks Dwadie's rules."
      // A form: a stray click outside mustn't lose the typed reason.
      closeOnOverlayClick={false}
      maxWidth="480"
      footer={
        <>
          <Button variant="outline" onClick={close}>
            Cancel
          </Button>
          {/* Sends the form in the body, so Enter and this button do the same. */}
          <Button type="submit" form={formId} variant="destructive">
            Suspend business
          </Button>
        </>
      }
    >
      <div className={warningBox}>
        <TriangleAlert aria-hidden="true" className={warningIcon} />
        <p>
          Its storefront will be hidden from customers, and the owner won&apos;t
          be able to manage it until you restore it. The owner will see the
          reason you give.
        </p>
      </div>

      <form id={formId} onSubmit={confirm} noValidate className={reasonSpacing}>
        <Textarea
          ref={reasonRef}
          label="Reason for suspending"
          helperText="At least 10 characters. Be specific, so the owner can put it right."
          error={shownError}
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          maxLength={suspensionReasonMaxLength}
          required
        />
      </form>
    </Modal>
  );
}
