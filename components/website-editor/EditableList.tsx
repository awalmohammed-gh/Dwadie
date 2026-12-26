"use client";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import type { EditorRow } from "@/lib/website-editor";

// A list whose rows can be added, removed and moved up or down (17.10),
// such as the questions or the opening hours. Each row's boxes come from
// `renderRow`.
//
// The keyboard always has somewhere to be: after "Add" it is in the new
// row's first box, after "Remove" on the Add button, and after a move
// still on the row that moved.
//
// Client Component: it moves the keyboard after each change.

type EditableListProps<Row extends EditorRow<object>> = {
  rows: Row[];
  onChange: (rows: Row[]) => void;
  /** Makes an empty row (newRowId for its id). */
  makeRow: () => Row;
  /** One row's boxes. The index is for the boxes' names. */
  renderRow: (row: Row, index: number, change: (changes: Partial<Row>) => void) => ReactNode;
  /** What a row is, with a capital, e.g. "Question". Numbered on screen. */
  rowName: string;
  /** e.g. "Add a question". */
  addLabel: string;
  /** Shown when there are no rows, saying what customers will see. */
  emptyText: string;
  /** The most rows. The Add button turns off there. */
  largestCount: number;
};

/** Where the keyboard goes once the changed list is on screen. */
type NextFocus =
  | { place: "add-button" }
  | { place: "first-box"; rowId: string }
  | { place: "move-button"; rowId: string; direction: "up" | "down" };

// ── Styles ───────────────────────────────────────────────────

const listStyles = "flex flex-col gap-4";

// Each row: a light edge, 12px corners, 16px inside.
const rowStyles = "rounded-xl border border-border p-4";
const rowTopStyles = "mb-3 flex items-center justify-between gap-3";
const rowNameStyles = "text-sm font-semibold text-foreground";
const rowButtonsStyles = "-mr-2 flex";

const emptyStyles = "text-sm text-muted-foreground";
const addRowStyles = "mt-4 flex flex-wrap items-center gap-x-4 gap-y-2";
const fullStyles = "text-sm text-muted-foreground";

export function EditableList<Row extends EditorRow<object>>({
  rows,
  onChange,
  makeRow,
  renderRow,
  rowName,
  addLabel,
  emptyText,
  largestCount,
}: EditableListProps<Row>) {
  const listRef = useRef<HTMLUListElement>(null);
  const addButtonRef = useRef<HTMLButtonElement>(null);
  const nextFocus = useRef<NextFocus | undefined>(undefined);

  // Runs after every change to the list, once it is on screen.
  useEffect(() => {
    const focus = nextFocus.current;
    nextFocus.current = undefined;
    if (focus === undefined) {
      return;
    }
    if (focus.place === "add-button") {
      addButtonRef.current?.focus();
      return;
    }

    const row = Array.from(listRef.current?.children ?? []).find(
      (element) => element instanceof HTMLElement && element.dataset.rowId === focus.rowId,
    );
    if (focus.place === "first-box") {
      row?.querySelector<HTMLElement>("input, textarea, select")?.focus();
      return;
    }
    // At the top or bottom the button just used is off, so use the other.
    const sameButton = row?.querySelector<HTMLButtonElement>(
      `button[data-move=${focus.direction}]:enabled`,
    );
    const otherButton = row?.querySelector<HTMLButtonElement>("button[data-move]:enabled");
    (sameButton ?? otherButton)?.focus();
  }, [rows]);

  function addRow() {
    const row = makeRow();
    nextFocus.current = { place: "first-box", rowId: row.id };
    onChange([...rows, row]);
  }

  function removeRow(rowId: string) {
    nextFocus.current = { place: "add-button" };
    onChange(rows.filter((row) => row.id !== rowId));
  }

  function moveRow(index: number, direction: "up" | "down") {
    const row = rows[index];
    if (row === undefined) {
      return;
    }
    let newIndex = index + 1;
    if (direction === "up") {
      newIndex = index - 1;
    }
    const others = rows.filter((other) => other.id !== row.id);
    nextFocus.current = { place: "move-button", rowId: row.id, direction };
    onChange([...others.slice(0, newIndex), row, ...others.slice(newIndex)]);
  }

  function changeRow(rowId: string, changes: Partial<Row>) {
    onChange(rows.map((row) => (row.id === rowId ? { ...row, ...changes } : row)));
  }

  const isFull = rows.length >= largestCount;

  return (
    <div>
      {rows.length === 0 && <p className={emptyStyles}>{emptyText}</p>}

      <ul ref={listRef} role="list" className={listStyles}>
        {rows.map((row, index) => {
          const name = `${rowName} ${index + 1}`;
          return (
            <li key={row.id} data-row-id={row.id} className={rowStyles}>
              <div className={rowTopStyles}>
                <p className={rowNameStyles}>{name}</p>
                <div className={rowButtonsStyles}>
                  <IconButton
                    label={`Move ${name.toLowerCase()} up`}
                    icon={<ArrowUp />}
                    data-move="up"
                    disabled={index === 0}
                    onClick={() => moveRow(index, "up")}
                  />
                  <IconButton
                    label={`Move ${name.toLowerCase()} down`}
                    icon={<ArrowDown />}
                    data-move="down"
                    disabled={index === rows.length - 1}
                    onClick={() => moveRow(index, "down")}
                  />
                  <IconButton
                    label={`Remove ${name.toLowerCase()}`}
                    icon={<Trash2 />}
                    onClick={() => removeRow(row.id)}
                  />
                </div>
              </div>
              {renderRow(row, index, (changes) => changeRow(row.id, changes))}
            </li>
          );
        })}
      </ul>

      <div className={addRowStyles}>
        <Button ref={addButtonRef} variant="outline" onClick={addRow} disabled={isFull}>
          <Plus aria-hidden="true" className="mr-2 size-4" />
          {addLabel}
        </Button>
        {isFull && <p className={fullStyles}>That&apos;s the most you can have: {largestCount}.</p>}
      </div>
    </div>
  );
}
