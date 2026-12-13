import { Avatar } from "@/components/ui/Avatar";

// The vendor's business, under the logo in the sidebar (7.2): a 40px
// picture, the business name and its category.
// Server Component: no state. Avatar itself runs in the browser, which is fine
// because it only receives text.

type BusinessWorkspaceProps = {
  /** e.g. "Ama's Fashion". */
  name: string;
  /** e.g. "Fashion". */
  category: string;
  /** The business logo. Leave out to show its initials. */
  logoSrc?: string;
};

// ── Styles ───────────────────────────────────────────────────

// A pale box with the picture on the left and two lines of text (WS1).
// mx-4 lines its edges up with the navigation rows below.
const workspaceBox = "mx-4 flex items-center gap-3 rounded-lg bg-muted p-3";

// min-w-0 lets a long name shrink, so truncate can end it with "…".
const textColumn = "min-w-0";

// 14px name and 12px grey category, as the brief asks.
const nameStyles = "truncate text-sm font-semibold text-foreground";
const categoryStyles = "truncate text-xs text-muted-foreground";

export function BusinessWorkspace({ name, category, logoSrc }: BusinessWorkspaceProps) {
  return (
    <div className={workspaceBox}>
      {/* decorative: the name is printed right next to it (WS2). */}
      <Avatar name={name} src={logoSrc} size="md" decorative />

      <div className={textColumn}>
        <p className={nameStyles}>{name}</p>
        <p className={categoryStyles}>{category}</p>
      </div>
    </div>
  );
}
