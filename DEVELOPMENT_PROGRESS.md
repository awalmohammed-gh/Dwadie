# Dwadie Frontend: Development Progress

This file tracks every component and setup stage of the Dwadie frontend.
A task is complete only when the project owner has reviewed and approved it.
Working code alone does not make a task complete.

## Status legend

| Status | Meaning |
|---|---|
| Not started | Nothing has been proposed yet |
| Design proposed | The design specification has been presented and is waiting for approval |
| Design approved | The project owner approved the design specification |
| Implementation approved | The project owner approved the technical specification and the coding can start |
| Implemented | The code is written and checked, and is waiting for review |
| Under code review | The project owner is reviewing the code |
| Approved by project owner | Reviewed and accepted. This task is complete |

Only the project owner can move a task to "Under code review" or "Approved by project owner".

## Phase 1: Project foundation

Each numbered item is a separate task. Work stops after every task, including configuration tasks.

| # | Task | Status | Files | Notes |
|---|---|---|---|---|
| 1.1 | Next.js initialization | Approved by project owner | `next.config.ts`, `AGENTS.md` (changed automatically by Next.js) | The project was created earlier with `create-next-app` (Next.js 16.5.1, React 19, Tailwind 4, TypeScript). Removed `experimental.agentFeedback` (former stage 1) |
| 1.2 | TypeScript configuration review | Approved by project owner | `tsconfig.json`, `package.json` | Approved: T1 `allowJs: false`; T2 `noUncheckedIndexedAccess`, `noImplicitReturns`, `noFallthroughCasesInSwitch`; T3 `typecheck` script |
| 1.3 | Folder structure | Approved by project owner | `PROJECT_STRUCTURE.md` | The conventions are written down. No empty folders are created; each folder appears with its first file |
| 1.4 | Global color tokens | Approved by project owner | `app/globals.css` | The 14 brand colours as Tailwind `@theme` tokens, with the default palette removed (former stage 3) |
| 1.5 | Typography configuration | Approved by project owner | `app/layout.tsx`, `app/globals.css` | Inter (body), Plus Jakarta Sans (headings), using `next/font/google` (former stage 4) |
| 1.6 | Global styles | Approved by project owner | `app/globals.css` | Already done and approved in former stages 3–4: page background and text colour, `color-scheme: light`, automatic heading font. This task covers anything else that is needed |
| 1.7 | Root layout | Approved by project owner | `app/layout.tsx`, `app/page.tsx`, `public/*.svg` | Fonts are already loaded here (1.5). Includes the starter cleanup moved from former stage 5: replace the demo homepage and delete the 5 demo SVGs. Placeholder homepage approved as L2 |
| 1.8 | Reusable page container | Approved by project owner | `components/layout/PageContainer.tsx` | |
| 1.9 | Default page metadata | Approved by project owner | `app/layout.tsx` | Moved from former stage 5. Title "Dwadie" with the template "%s \| Dwadie". No description for now. Browser bar colour and link previews deferred |

### Outside the roadmap

| Task | Status | Files | Notes |
|---|---|---|---|
| Progress tracker | Approved by project owner | `DEVELOPMENT_PROGRESS.md` | Former stage 2 |
| Shared types file | Approved by project owner | `lib/types.ts`, `PROJECT_STRUCTURE.md`, `components/ui/Button.tsx`, `components/ui/ButtonLink.tsx`, `app/dev/components/page.tsx` | Requested by the project owner during Phase 2. First version put all types in one file (TY1); revised to shared types only (TY5): `lib/types.ts` holds `ButtonVariant` and `ButtonLinkVariant`, other types stay in their component files |

## Phase 2: Reusable components

Each numbered item is a separate task. For each component, the specification explains its props, variants, HTML elements, TypeScript types and styling. A complex component may be split into smaller stages, each approved separately.

| # | Component | Status | Files | Roadmap brief |
|---|---|---|---|---|
| 2.0 | Component preview page | Approved by project owner | `app/dev/components/page.tsx` | Development-only page at `/dev/components` showing every component and state built so far. Added by decision B6 |
| 2.1 | Button | Approved by project owner | `components/ui/Button.tsx`, `app/globals.css` | 48px height, 10px radius, 14px semibold text, 20px horizontal padding. Variants: primary, secondary, outline, ghost, destructive |
| 2.1b | ButtonLink | Approved by project owner | `components/ui/ButtonLink.tsx`, `app/dev/components/page.tsx` | Button styles on a Next.js `<Link>`, for navigation. Added by decision B4 |
| 2.2 | IconButton | Approved by project owner | `components/ui/IconButton.tsx`, `app/dev/components/page.tsx`, `package.json`, `package-lock.json` | 44 × 44px touch area, 20px icon, accessible label, subtle hover background |
| 2.3 | Input | Approved by project owner | `components/ui/Input.tsx`, `app/globals.css`, `app/dev/components/page.tsx` | 48px height, white surface, neutral 1px border, green focus ring, label and optional helper text |
| 2.4 | Textarea | Approved by project owner | `components/ui/Textarea.tsx`, `app/dev/components/page.tsx` | Minimum 120px height, adjustable height, character count when necessary, same styling as Input |
| 2.5 | Select | Approved by project owner | `components/ui/Select.tsx`, `app/dev/components/page.tsx` | 48px height, right-aligned chevron, visible selected value, keyboard support |
| 2.6 | Checkbox | Approved by project owner | `components/ui/Checkbox.tsx`, `app/dev/components/page.tsx` | 18–20px indicator, green checked state, readable label, enlarged touch area |
| 2.7 | Radio | Approved by project owner | `components/ui/RadioGroup.tsx`, `app/dev/components/page.tsx` | Circular 20px control, green selected indicator, clear label |
| 2.8 | Switch | Approved by project owner | `components/ui/Switch.tsx`, `app/dev/components/page.tsx` | 44 × 24px track, white thumb, green enabled state, muted disabled state |
| 2.9 | Badge | Approved by project owner | `components/ui/Badge.tsx`, `lib/types.ts`, `app/globals.css`, `app/dev/components/page.tsx` | 24px height, 12px medium text, pill-shaped, semantic background and text colours (for example Active, Pending, Expired) |
| 2.10 | Avatar | Approved by project owner | `components/ui/Avatar.tsx`, `public/placeholders/avatar-sample.svg`, `lib/types.ts`, `app/dev/components/page.tsx` | 32, 40, 48 and 64px; circular image with initials fallback |
| 2.11 | Spinner | Approved by project owner | `components/ui/Spinner.tsx`, `lib/types.ts`, `app/globals.css`, `app/dev/components/page.tsx` | Circular 16, 24 or 32px indicator with accessible loading text |
| 2.12 | Skeleton | Approved by project owner | `components/ui/Skeleton.tsx`, `app/dev/components/page.tsx` | Neutral placeholder matching the content's size, subtle animation |
| 2.13a | Dropdown, stage a: panel, rows, opening and closing | Approved by project owner | `components/ui/Dropdown.tsx`, `app/dev/components/DropdownPreview.tsx`, `app/dev/components/page.tsx` | White panel, 12px radius, minimum 180px width, 40px menu rows, keyboard interaction |
| 2.13b | Dropdown, stage b: arrow keys, Home/End, type to jump | Approved by project owner | `components/ui/Dropdown.tsx`, `app/dev/components/page.tsx` | Split from 2.13 by decision DD8 |
| 2.14 | Modal | Approved by project owner | `components/ui/Modal.tsx`, `app/dev/components/ModalPreview.tsx`, `app/globals.css`, `app/dev/components/page.tsx` | 440px maximum width, white background, 16px radius, 24px padding, dark translucent overlay |
| 2.15 | EmptyState | Approved by project owner | `components/ui/EmptyState.tsx`, `app/dev/components/page.tsx` | 48px icon, 18px heading, 14px description, optional action |
| 2.16 | Pagination | Approved by project owner | `components/ui/Pagination.tsx`, `app/dev/components/page.tsx` | 36–40px page controls, primary green active state, simplified on mobile |
| 2.17 | Breadcrumbs | Approved by project owner | `components/ui/Breadcrumbs.tsx`, `app/dev/components/page.tsx` | 13px text, muted parent links, chevron separators, darker current-page label |
| 2.18 | SectionHeading | Approved by project owner | `components/ui/SectionHeading.tsx`, `app/dev/components/page.tsx` | 28–36px heading, 14–16px description, optional right-aligned action |

## Later components (not yet scheduled)

| Component | Stage | Status | Files | Notes |
|---|---|---|---|---|
| Navbar | 1. Basic navigation structure | Not started | | |
| Navbar | 2. Logo | Not started | | |
| Navbar | 3. Desktop navigation links | Not started | | |
| Navbar | 4. Authentication actions | Not started | | |
| Navbar | 5. Mobile menu button | Not started | | |
| Navbar | 6. Mobile menu panel | Not started | | |
| Navbar | 7. Mobile menu behaviour | Not started | | |

Later components will be added here once the project owner agrees on them.

## Decisions

| Date | Decision | Status |
|---|---|---|
| 2026-12-12 | A: Turn off `experimental.agentFeedback` | Approved |
| 2026-12-12 | B: Remove the automatic dark mode, because the brand palette is light only | Approved |
| 2026-12-12 | C: Keep `app/` at the project root (no `src/` folder). Use `components/ui`, `components/layout` and `lib/`, and create each folder only when it is first needed | Approved |
| 2026-12-12 | D1: Remove Tailwind's default colour palette, so only the 14 brand colour tokens exist | Approved |
| 2026-12-12 | D2: Lock the browser to light mode (`color-scheme: light`) | Approved |
| 2026-12-12 | F1: Load only the `latin` character set for both fonts | Approved |
| 2026-12-12 | F2: Apply the heading font to `h1`–`h6` automatically. The `font-heading` class stays available | Approved |
| 2026-12-12 | F3: Remove Geist Mono. `font-mono` uses the computer's own monospace font | Approved |
| 2026-12-12 | Fonts confirmed again: Inter for body text, Plus Jakarta Sans for headings | Approved |
| 2026-12-12 | The brand name is spelled "Dwadie" | Approved |
| 2026-12-12 | Follow the Phase 1 roadmap (tasks 1.1–1.9). Former stage 5 is split into 1.7 (starter cleanup) and 1.9 (metadata) | Approved |
| 2026-12-12 | S1: Write the folder conventions in `PROJECT_STRUCTURE.md` instead of creating empty folders | Approved |
| 2026-12-12 | S2: Components used by only one route go in a private `_components/` folder next to that route | Approved |
| 2026-12-12 | N1–N6: PascalCase component files; kebab-case for other files and all folders; one component per file; named exports (except `page.tsx` and `layout.tsx`); `@/` imports between folders; no barrel `index.ts` files | Approved |
| 2026-12-12 | G1: Keyboard focus ring: 2px solid `primary` outline with a 2px gap. Components on `primary` backgrounds switch to an `accent` ring | Approved |
| 2026-12-12 | G2: Hand cursor on enabled buttons and `role="button"` elements | Approved |
| 2026-12-12 | G3: Animations and transitions finish instantly when the visitor asks for reduced motion | Approved |
| 2026-12-12 | G4: Balanced line breaks in headings (`text-wrap: balance`) | Approved |
| 2026-12-12 | G5: Text selection uses a `primary` background with white text | Approved |
| 2026-12-12 | L1: The root layout provides the single `<main>` element for every page | Approved |
| 2026-12-12 | L2: Temporary homepage is a clearly labelled placeholder ("Dwadie" heading and an explanation) | Approved |
| 2026-12-12 | L3: Page language is English (`lang="en"`) | Approved |
| 2026-12-12 | P1: Page container maximum width is 1280px, including its side padding | Approved |
| 2026-12-12 | P2: Page container side padding is 16px, then 24px from 640px, then 32px from 1024px | Approved |
| 2026-12-12 | P3: The page container sets horizontal spacing only. Sections set their own vertical spacing | Approved |
| 2026-12-12 | P4: `PageContainer` takes `children` and an optional `className`. `className` must never set width, maximum width, horizontal padding or horizontal margin. No `as` prop | Approved |
| 2026-12-12 | P5: The placeholder homepage uses `PageContainer` | Approved |
| 2026-12-12 | M1: Title template. The homepage shows "Dwadie"; other pages show "Page name \| Dwadie" | Approved |
| 2026-12-12 | M2: No search description until the project owner provides the wording | Approved |
| 2026-12-12 | M3: Browser bar colour (`themeColor`) is deferred to the Navbar task | Approved |
| 2026-12-12 | M4: Link previews (Open Graph) are deferred until there is a preview image and a domain | Approved |
| 2026-12-12 | Commits and pull requests never credit Claude as co-author or collaborator | Approved |
| 2026-12-12 | B1: New radius token `--radius-control` (10px), class `rounded-control` | Approved |
| 2026-12-12 | B2: Secondary button is lime: `accent` background with `primary` text | Approved |
| 2026-12-12 | B3: New colour tokens `accent-hover` #C5E356 and `error-hover` #B91C1C (palette grows from 14 to 16 colours) | Approved |
| 2026-12-12 | B4: Links styled as buttons are a separate task (2.1b ButtonLink). `Button` only renders `<button>` | Approved |
| 2026-12-12 | B5: Button `className` is for additions only (such as `w-full`). No class-merging package | Approved |
| 2026-12-12 | B6: Components are previewed on a development-only page (task 2.0) | Approved |
| 2026-12-12 | V1: The preview page shows a 404 in production builds, using `notFound()` | Approved |
| 2026-12-12 | V2: Every later component task adds its own section to the preview page | Approved |
| 2026-12-12 | V3: The Button preview shows variants, disabled, on a white surface and full width on mobile | Approved |
| 2026-12-12 | V4: A `PreviewSection` helper lives inside the preview page file and is not exported | Approved |
| 2026-12-12 | V5: The preview page uses `generateMetadata`, which returns no metadata in production, so the 404 response does not reveal the page title | Approved |
| 2026-12-12 | BL1: ButtonLink has four variants: primary, secondary, outline, ghost. No destructive | Approved |
| 2026-12-12 | BL2: ButtonLink has no disabled state | Approved |
| 2026-12-12 | BL3: ButtonLink works for internal routes and external URLs, opens in the same tab unless the page passes `target`, and adds no `rel` automatically | Approved |
| 2026-12-12 | BL4: The ButtonLink preview uses the placeholder `href="#button-link"`, marked in the code | Approved |
| 2026-12-12 | T1: ButtonLink keeps its own copy of Button's classes, using `hover:` and `active:` (the `enabled:` variant never matches `<a>`). `Button.tsx` is not changed | Approved |
| 2026-12-12 | T2: `PreviewSection` gets an optional `id` prop | Approved |
| 2026-12-12 | T3: ButtonLink props are `ComponentProps<typeof Link>` plus `variant` and `children`, so TypeScript rejects `disabled` and a missing `href` | Approved |
| 2026-12-12 | IB1: Icon set is lucide-react (the project's first dependency) | Approved |
| 2026-12-12 | IB2: IconButton has one style: subtle grey | Approved |
| 2026-12-12 | IB3: IconButton is a rounded square with 10px corners (`rounded-control`) | Approved |
| 2026-12-12 | IB4: A required `label` prop becomes `aria-label`; the icon gets `aria-hidden`; no native `title` tooltip | Approved |
| 2026-12-12 | IB5: Icon colour `muted-foreground`, darkening to `foreground` on a `muted` fill on hover and press | Approved |
| 2026-12-12 | IT1: `lucide-react` 1.88.0 installed, pinned exactly (`--save-exact`) | Approved |
| 2026-12-12 | IT2: The icon is passed as an element (`icon={<Menu />}`); IconButton forces 20px with `[&_svg]:size-5` and hides it with `<span aria-hidden="true">` | Approved |
| 2026-12-12 | IT3: IconButton props are `<button>` attributes without `children` and `aria-label`, plus required `label` and `icon`. `aria-label` is also typed `never`, because `Omit` alone does not block hyphenated JSX attributes | Approved (the `never` line was added during implementation, to make the approved rule work; see the 2.2 review) |
| 2026-12-12 | IT4: The IconButton preview shows five icons, two disabled, and the five on a white surface; no click handlers (placeholder) | Approved |
| 2026-12-12 | IN1: New colour token `input` #829189 for form-field edges (3.30:1 on white, 3.09:1 on the page). Palette grows from 16 to 17 colours | Approved |
| 2026-12-12 | IN2: Input focus is a `primary` border plus the 2px `primary` outline with no gap (3px green ring) | Approved |
| 2026-12-12 | IN3: Input includes an error state: red border, red focus ring, red message replacing the helper text, `aria-invalid` | Approved |
| 2026-12-12 | IN4: Required fields show a red " *" after the label, hidden from screen readers; the `required` attribute does the announcing | Approved |
| 2026-12-12 | IN5: Typed text is 16px (stops iPhone zoom); label, helper and error text are 14px | Approved |
| 2026-12-12 | INT1: Input is server-compatible and uses `useId` to connect label, field and message; a page-supplied `id` takes priority | Approved |
| 2026-12-12 | INT2: Input `className` goes on the wrapper `<div>`, for layout only | Approved |
| 2026-12-12 | INT3: Input `type` is limited to 7 text-like types; `aria-invalid` and `aria-describedby` are computed and blocked as props (`Omit` plus `never`); `children` removed | Approved |
| 2026-12-12 | INT4: Input uses plain `hover:` (not `enabled:hover:`) so focus beats hover, and `disabled:` beats both | Approved |
| 2026-12-12 | INT5: Input errors are linked with `aria-describedby` and `aria-invalid`, without `role="alert"`; announcing errors is left to a future form task | Approved |
| 2026-12-12 | INT6: The Input preview shows default with helper, required, error, disabled, and on a white surface (placeholder content) | Approved |
| 2026-12-12 | TY1: All reusable component prop and variant types live in one file, `lib/types.ts`, and are exported | Replaced by TY5 |
| 2026-12-12 | TY2: `PreviewSectionProps` stays in the preview page, because it belongs to a private helper (V4) | Approved |
| 2026-12-12 | TY3: Rule N7 added to `PROJECT_STRUCTURE.md`, so future components follow the types rule | Approved (wording updated by TY5) |
| 2026-12-12 | TY4: The explanation comments move with the types into `lib/types.ts` | Replaced by TY5: the comments moved back with their types |
| 2026-12-12 | TY5: Rule N7 is "shared types only": a type goes in `lib/types.ts` only when more than one file uses it. Today that is `ButtonVariant` and `ButtonLinkVariant`; the 7 other types are back in their component files | Approved |
| 2026-12-12 | TY6: Types used by one file stay unexported in that file, and move to `lib/types.ts` when a second file needs them | Approved |
| 2026-12-12 | TA1: Textarea grows from 120px to 320px as you type (CSS `field-sizing: content`), then scrolls, and can be dragged vertically | Approved |
| 2026-12-12 | TA2: The character counter appears only when `maxLength` is set; hard limit; amber at 90% | Approved |
| 2026-12-12 | TA3: The counter is read on focus; one polite "Character limit reached" announcement | Approved |
| 2026-12-12 | TA4: Textarea matches Input (IN1–IN5) for border, focus, error, required, 16px text and disabled | Approved |
| 2026-12-12 | TAT1: Textarea is a Client Component (`"use client"`) so the counter updates live | Approved |
| 2026-12-12 | TAT2: Textarea copies Input's field classes with a "keep in step" comment; combining shared form styles can be a separate task after Select | Approved |
| 2026-12-12 | TAT3: The 320px maximum also caps dragging (drag works between 120px and 320px) | Approved |
| 2026-12-12 | TAT4: The counter works with `defaultValue` and `value`; the parent's `onChange` is still called | Approved |
| 2026-12-12 | TAT5: Counter linked with `aria-describedby` (visible "N/M" hidden, "N of M characters used" for screen readers); a live region always present when there is a counter | Approved |
| 2026-12-12 | SE1: Select is a native `<select>` with a branded closed field; the open list is drawn by the device | Approved |
| 2026-12-12 | SE2: Optional grey placeholder; disabled (can't be re-chosen) when the field is required, acts as "clear" when optional | Approved |
| 2026-12-12 | SE3: Static 20px lucide `ChevronDown` in `muted-foreground`, 44px right padding, hidden from screen readers | Approved |
| 2026-12-12 | SE4: Select matches Input (IN1–IN5) for everything else | Approved |
| 2026-12-12 | SE5: Single choice only; `multiple` and `size` excluded | Approved |
| 2026-12-12 | SET1: Select is server-compatible (no `"use client"`, only `useId`) | Approved |
| 2026-12-12 | SET2: Options are passed as `<option>` / `<optgroup>` children; `placeholder` prop adds the first option | Approved |
| 2026-12-12 | SET3: Select types remove `multiple` and `size`, block `aria-invalid` and `aria-describedby`; `label` and `children` required | Approved |
| 2026-12-12 | SET4: Grey placeholder text through CSS `:has()`, options kept dark; a required placeholder is disabled and the field starts on it | Approved |
| 2026-12-12 | SET5: Readable code style: named, commented class groups and no nested ternaries. Rewriting Input and Textarea in this style is an optional later task | Approved |
| 2026-12-12 | SET6: The Select preview shows default, required, error, disabled, option groups and white surface (placeholder content) | Approved |
| 2026-12-12 | All code must be readable and understandable (project owner's standing requirement, from task 2.5) | Approved |
| 2026-12-12 | CB1: Checkbox is a custom-drawn box on a real native checkbox (`appearance-none`) | Approved |
| 2026-12-12 | CB2: 20px box, 4px corners, 2px `input` edge; checked is a `primary` fill with a 14px white check | Approved |
| 2026-12-12 | CB3: The whole row (box and label text) is clickable and at least 44px tall; a visible label is required | Approved |
| 2026-12-12 | CB4: 16px label, optional 14px grey description, 14px red error, red " *" when required | Approved |
| 2026-12-12 | CB5: Checkbox focus uses the global 2px outline with its 2px gap, like buttons | Approved |
| 2026-12-12 | CB6: Disabled checkbox: box and text at 50% opacity, not-allowed cursor | Approved |
| 2026-12-12 | CB7: Indeterminate state and checkbox group are out of scope (later tasks) | Approved |
| 2026-12-12 | CBT1: Checkbox is server-compatible; the tick is a lucide `Check` shown with `peer-checked:` | Approved |
| 2026-12-12 | CBT2: Checkbox `label` is a `ReactNode` (can contain links); `type` removed; `aria-invalid` and `aria-describedby` blocked | Approved |
| 2026-12-12 | CBT3: Checkbox description and error sit outside the `<label>` and are linked with `aria-describedby`, so they are not read twice | Approved |
| 2026-12-12 | CBT4: Row hover uses `group-hover:` with stacked `enabled:` and `checked:` / `not-checked:` conditions; an error edge stays red on hover | Approved |
| 2026-12-12 | CBT5: The Checkbox preview shows unchecked, checked with description, required with a placeholder link, error, disabled (both), white surface | Approved |
| 2026-12-12 | RA1: One `RadioGroup` component with `<fieldset>` and `<legend>`; each option is a helper in the same file | Approved |
| 2026-12-12 | RA2: 20px circle, 2px `input` edge; selected is a `primary` ring with a 10px `primary` dot | Approved |
| 2026-12-12 | RA3: 14px medium legend, helper under the legend, 16px option labels with optional 14px descriptions, error under the options, rows at least 44px and fully clickable | Approved |
| 2026-12-12 | RA4: Radio options are a vertical list only for now | Approved |
| 2026-12-12 | RA5: Radio focus, disabled (per option or whole group) and error states follow Checkbox | Approved |
| 2026-12-12 | RA6: Card-style options, horizontal layout and a single stand-alone radio are out of scope | Approved |
| 2026-12-12 | RAT1: `RadioGroup` is server-compatible; each row is an unexported `RadioOption` helper; the dot is shown with `peer-checked:` | Approved |
| 2026-12-12 | RAT2: Explicit props (`legend`, `name`, `options`, `defaultValue` / `value` + `onChange`, `required`, `disabled`, `helperText`, `error`, `className`); `legend`, `name` and `options` required | Approved |
| 2026-12-12 | RAT3: Helper and error are linked to the `<fieldset>` with `aria-describedby`; no `aria-invalid` (ARIA doesn't support it on groups or radios). Changes RA5's error behaviour for screen readers only | Approved |
| 2026-12-12 | RAT4: `<fieldset disabled>` fades a fully disabled group; a single disabled option gets `opacity-50`; `required` goes on every radio | Approved |
| 2026-12-12 | RAT5: The Radio preview shows a default with descriptions and helper, required, error, one disabled option, a disabled group, white surface (placeholder content) | Approved |
| 2026-12-12 | SW1: A switch is for settings that apply straight away; required visible label, optional description, no error or required states | Approved |
| 2026-12-12 | SW2: 44 × 24px track, off `input` #829189, on `primary` #113F36; 20px white thumb with 2px inset; 150ms slide | Approved |
| 2026-12-12 | SW3: Switch label on the left, switch on the right, across the full width of the row | Approved |
| 2026-12-12 | SW4: Row hover darkens the track (off #64756C, on #0B3029); global focus outline around the track | Approved |
| 2026-12-12 | SW5: A disabled switch is 50% opacity on the whole row, not a flat #EEF2ED track (the thumb would be barely visible) | Approved |
| 2026-12-12 | SW6: Switch sizes, icons or On/Off text inside the switch, and a loading state are out of scope | Approved |
| 2026-12-12 | SWT1: `Switch` is server-compatible: a restyled native `<input type="checkbox" role="switch">` with an `aria-hidden` thumb moved by `peer-checked:` | Approved |
| 2026-12-12 | SWT2: Switch props are native input props minus `type`, `role`, `children`, `required`; `aria-invalid`, `aria-describedby`, `aria-checked` blocked; `label` required, `description` optional | Approved |
| 2026-12-12 | SWT3: Switch description sits outside the label, linked with `aria-describedby`, kept under the text with `pr-15` | Approved |
| 2026-12-12 | SWT4: Windows high contrast: transparent 1px track border, thumb drawn in `CanvasText` with `forced-color-adjust-none` | Approved |
| 2026-12-12 | SWT5: The Switch preview shows off, on with description, long label, disabled (both), settings rows on a white surface (placeholder content) | Approved |
| 2026-12-12 | BA1: Badge is a non-interactive label: 24px pill, 12px medium text, 10px side padding, never wraps | Approved |
| 2026-12-12 | BA2: Six badge variants: `neutral` (default), `success`, `warning`, `error`, `info`, `brand` | Approved |
| 2026-12-12 | BA3: Badge text uses darker shades (at least 5.30:1); 7 colour tokens added to `globals.css` | Approved |
| 2026-12-12 | BA4: Badge meaning comes from the words, no dot or icon; a transparent border shows as an outline in high contrast | Approved |
| 2026-12-12 | BA5: Badge labels are short (1–3 words); text does not wrap and is not cut off | Approved |
| 2026-12-12 | BA6: Badge dots or icons, removable or clickable badges, counts, sizes and a solid style are out of scope | Approved |
| 2026-12-12 | BAT1: Badge is a Server Component rendering a `<span>`, no hooks and no client code | Approved |
| 2026-12-12 | BAT2: Badge props are `variant` (default `neutral`), `children: string` and `className` (layout only) | Approved |
| 2026-12-12 | BAT3: `BadgeVariant` lives in `lib/types.ts` (used by Badge and the preview page, TY5) | Approved |
| 2026-12-12 | BAT4: Badge colour tokens in `globals.css`; variant classes come from a `Record<BadgeVariant, string>` lookup | Approved |
| 2026-12-12 | BAT5: The Badge preview shows all six variants, an order list and a white surface (placeholder content) | Approved |
| 2026-12-12 | AV1: Four avatar sizes: `sm` 32, `md` 40 (default), `lg` 48, `xl` 64px; always a circle | Approved |
| 2026-12-12 | AV2: Avatar photos are cropped to the centre; every avatar has a 1px #E2E8E3 ring | Approved |
| 2026-12-12 | AV3: Avatar fallback: #113F36 initials on #EEF2ED, Plus Jakarta Sans semibold, 12/14/16/24px | Approved |
| 2026-12-12 | AV4: Initials from the first and last words (one letter for one word); a person icon for an empty name | Approved |
| 2026-12-12 | AV5: Initials show while the photo loads and stay if it fails | Approved |
| 2026-12-12 | AV6: An avatar announces the name when alone and is marked decorative when the name is printed beside it | Approved |
| 2026-12-12 | AV7: Status dot, avatar groups, square shape, photo upload, per-person colours and built-in click behaviour are out of scope | Approved |
| 2026-12-12 | AVT1: Avatar is a Client Component and shows photos with `next/image` | Approved |
| 2026-12-12 | AVT2: Avatar props are `name` (required), `src`, `size` (default `md`), `decorative`, `className`; `AvatarSize` lives in `lib/types.ts` | Approved |
| 2026-12-12 | AVT3: Avatar stores which photo address loaded and which failed, so a new address is tried automatically | Approved |
| 2026-12-12 | AVT4: Avatar wrapper is `role="img"` with the name ("User" if blank) or `aria-hidden` when decorative; photo `alt=""`, initials hidden from screen readers | Approved |
| 2026-12-12 | AVT5: Placeholder SVG (not a real person) in `public/placeholders/`; remote photo domains are configured later with the backend | Approved |
| 2026-12-12 | AVT6: The Avatar preview shows four sizes with photo and initials, fallbacks, an avatar beside a name, and a white surface (placeholder content) | Approved |
| 2026-12-12 | SP1: Three spinner sizes: `sm` 16 (2px line), `md` 24 (default, 2.5px), `lg` 32px (3px); a quarter arc over a faint full circle | Approved |
| 2026-12-12 | SP2: Spinner colour follows the text: green #113F36 by default, white inside a green button; track at 20% | Approved |
| 2026-12-12 | SP3: Spinner turns once per second at a steady speed | Approved |
| 2026-12-12 | SP4: Spinner announces a label (default "Loading") in a polite status area; optional visible label; hidden when a parent announces loading | Approved |
| 2026-12-12 | SP5: Under reduced motion the spinner turns slowly (once every 2s) instead of stopping | Approved |
| 2026-12-12 | SP6: Percentage progress, full-page overlays, a show delay and the Button loading state are out of scope | Approved |
| 2026-12-12 | SPT1: Spinner is a Server Component: an SVG (track and quarter arc, `currentColor`) rotated by `animate-spin` | Approved |
| 2026-12-12 | SPT2: Spinner props are `size` (default `md`), `label`, `showLabel`, `inheritColour`, `decorative`, `className`; `SpinnerSize` lives in `lib/types.ts` | Approved |
| 2026-12-12 | SPT3: Spinner is green unless `inheritColour`; the track is 20% in both cases (white arc on 20% white track over green: 6.47:1) | Approved |
| 2026-12-12 | SPT4: Spinner is a `role="status"` wrapper with the label once (hidden or visible); `decorative` hides it and draws no label | Approved |
| 2026-12-12 | SPT5: A `[data-spinner]` rule in the reduced-motion block of `globals.css` (base layer) keeps it turning every 2s | Approved |
| 2026-12-12 | SPT6: The Spinner preview shows three sizes, a visible label, white inside a green panel, and a white card (placeholder content) | Approved |
| 2026-12-12 | SK1: Three skeleton shapes: `text` (16px bars, 8px apart, last of several at 60%), `rect` (12px corners) and `circle`; the page sets sizes | Approved |
| 2026-12-12 | SK2: Skeleton colour is `border` #E2E8E3 (`muted` almost disappears on the page) | Approved |
| 2026-12-12 | SK3: Skeletons pulse gently (half strength and back every 2s) | Approved |
| 2026-12-12 | SK4: Skeletons are hidden from screen readers; the page announces loading once per area and marks it `aria-busy` | Approved |
| 2026-12-12 | SK5: Under reduced motion the pulse stops (site-wide default); a transparent edge keeps shapes visible in high contrast | Approved |
| 2026-12-12 | SK6: Ready-made skeleton layouts, shimmer and a show delay are out of scope | Approved |
| 2026-12-12 | SKT1: Skeleton is a Server Component rendering block `<span>` elements, always `aria-hidden` | Approved |
| 2026-12-12 | SKT2: Skeleton props are `shape` (default `text`), `lines` (text only, whole number of at least 1) and `className`; two object types reject `lines` on rect or circle | Approved |
| 2026-12-12 | SKT3: Rect and circle skeleton sizes come only from `className`, with no built-in default | Approved |
| 2026-12-12 | SKT4: Skeleton styles: shared base (`bg-border`, `animate-pulse`, transparent border) and a corners lookup; text lines 8px apart | Approved |
| 2026-12-12 | SKT5: The Skeleton preview shows text, a list item, a product card and an `aria-busy` loading area (placeholder content) | Approved |
| 2026-12-12 | DD1: Dropdown is an action menu opened by a button; not for form values or navigation bars | Approved |
| 2026-12-12 | DD2: Dropdown rows are actions or links, with an optional 16px icon; separators; disabled rows | Approved |
| 2026-12-12 | DD3: Dropdown panel is white, 1px edge, 12px corners, soft shadow, 180–280px wide; 40px rows (44px on touch screens); grey hover; green focus outline inside the row | Approved |
| 2026-12-12 | DD4: Destructive dropdown rows use red #B91C1C text and a pale red hover (5.30:1) | Approved |
| 2026-12-12 | DD5: Dropdown opens below, left-aligned by default or right-aligned; flips above when there isn't room; never wider than the screen | Approved |
| 2026-12-12 | DD6: Dropdown follows the WAI-ARIA menu-button keyboard pattern | Approved |
| 2026-12-12 | DD7: Sub-menus, tick-box rows, group headings, search and phone bottom sheets are out of scope | Approved |
| 2026-12-12 | DD8: Dropdown is built in two stages: 2.13a (panel, rows, opening and closing) and 2.13b (arrow keys, Home/End, type to jump) | Approved |
| 2026-12-12 | DDT1: Dropdown is a Client Component using the Popover API (top layer, outside-click and Esc closing, focus return) | Approved |
| 2026-12-12 | DDT2: Dropdown placement uses CSS anchor positioning inside `@supports`; older browsers show the menu centred on screen; no JavaScript positioning | Approved |
| 2026-12-12 | DDT3: Dropdown props are `label`, `icon`, `items` (action / link / separator), `align`, `className`; the trigger reuses IconButton or Button (`outline`) | Approved |
| 2026-12-12 | DDT4: Menu-button ARIA; `aria-expanded` follows the popover toggle event; focus goes to the first enabled row; close first, then run the action; in 2.13a rows are in the Tab order and leaving the panel closes it | Approved |
| 2026-12-12 | DDT5: Dropdown styles: 40px rows (`pointer-coarse:` 44px), inside focus outline, red destructive rows, 100ms fade | Approved |
| 2026-12-12 | DDT6: Dropdown examples live in the preview-only Client Component `app/dev/components/DropdownPreview.tsx` | Approved |
| 2026-12-12 | DDT7: This technical spec covers 2.13a only; 2.13b gets its own spec after 2.13a is approved | Approved |
| 2026-12-12 | DDB1: Dropdown rows leave the Tab order (`tabIndex={-1}`); real focus moves between rows (no `aria-activedescendant`) | Approved |
| 2026-12-12 | DDB2: Dropdown menu keys: ↓/↑ wrap, Home/End, a single letter jumps (any case, cycles, ignores Ctrl/Alt/Meta), Space opens links, Tab closes the menu and lets the browser move on | Approved |
| 2026-12-12 | DDB3: Dropdown trigger keys: ↓ opens onto the first row, ↑ onto the last; a `focusOnOpen` ref tells the toggle handler which | Approved |
| 2026-12-12 | DDB4: `wrapIndex` and `indexOfNextLetter` are pure file-level helpers, tested directly with node | Approved |
| 2026-12-12 | DDB5: Only the Dropdown preview description changes; the existing three menus cover every key | Approved |
| 2026-12-12 | MO1: Modal panel: white, 16px corners, 24px padding, soft shadow; 440px max (screen minus 32px on phones); at most the screen height minus 32px, with only the body scrolling | Approved |
| 2026-12-12 | MO2: Modal overlay #17221E at 50% (panel edge 3.39:1) | Approved |
| 2026-12-12 | MO3: Modal contents: title (20px, required), ✕ close button, optional description (14px grey), body, footer | Approved |
| 2026-12-12 | MO4: Modal footer side by side and right-aligned from 640px; stacked full-width with the main action on top on phones | Approved |
| 2026-12-12 | MO5: Modal focus moves in on opening, stays inside while open, and returns to the opening button after closing; the page behind is unreachable | Approved |
| 2026-12-12 | MO6: ✕, Esc and footer buttons close the modal; an overlay click closes it unless the page turns that off | Approved |
| 2026-12-12 | MO7: Out of scope for Modal: several sizes, full-screen phone sheets, side drawers, modals on top of modals, built-in "unsaved changes" warnings | Approved |
| 2026-12-12 | MOT1: Modal is a Client Component on the native `<dialog>` with `showModal()` (top layer, inert page, Esc, focus in and back) | Approved |
| 2026-12-12 | MOT2: Modal is controlled by the page: `open` and `onClose`; an effect calls `showModal()` or `close()`; the dialog's `close` event calls `onClose`, so Esc stays in step | Approved |
| 2026-12-12 | MOT3: Modal props are `open`, `onClose`, `title`, `description`, `children` (body), `footer` (main action last) and `closeOnOverlayClick` (default true); the types stay in `Modal.tsx` | Approved |
| 2026-12-12 | MOT4: Modal ✕ is last in the code but shown top-right, so focus starts on the first input or the safe footer button | Approved |
| 2026-12-12 | MOT5: An overlay click closes the modal only if both the press and the release are on the overlay | Approved |
| 2026-12-12 | MOT6: Modal styles as named constants, plus the scroll-lock rule `html:has(dialog:modal)` in `globals.css` | Approved |
| 2026-12-12 | MOT7: Modal examples live in the preview-only Client Component `app/dev/components/ModalPreview.tsx` | Approved |
| 2026-12-12 | ES1: EmptyState icon: 48px #113F36 lucide icon inside an 80px #EEF2ED circle | Approved |
| 2026-12-12 | ES2: EmptyState text: 18px semibold heading in #17221E; 14px description in #64756C (4.88:1 on white, 4.57:1 on #F7F8F2), at most 360px wide; all centred | Approved |
| 2026-12-12 | ES3: EmptyState has one optional action, passed in by the page as a ready-made Button or ButtonLink | Approved |
| 2026-12-12 | ES4: EmptyState has no box of its own; 48px space above and below (64px from 768px) and 24px at the sides | Approved |
| 2026-12-12 | ES5: EmptyState icon is decorative; the heading is real and the page picks its level (`h2` default, or `h3`); not a live region | Approved |
| 2026-12-12 | ES6: Out of scope for EmptyState: illustrations, sizes, a separate error/retry version, more than one action | Approved |
| 2026-12-12 | EST1: EmptyState is a Server Component in `components/ui/EmptyState.tsx`, with no new dependencies | Approved |
| 2026-12-12 | EST2: EmptyState props are `icon`, `title`, `description`, `action` (one element), `headingLevel` (2 or 3, default 2) and `className`; the types stay in the file | Approved |
| 2026-12-12 | EST3: EmptyState styles as named constants, including a 1.5 stroke width (3px lines at 48px) and wrapping for very long words | Approved |
| 2026-12-12 | EST4: EmptyState: decorative icon, a real heading, no live region; high contrast handled by `currentColor` | Approved |
| 2026-12-12 | EST5: EmptyState examples sit directly in `page.tsx`, with no helper file; "Clear search" does nothing | Approved |
| 2026-12-12 | EST6: EmptyState files and checks as in the technical specification | Approved |
| 2026-12-12 | PG1: Pagination controls are real links (`?page=3`), so back, new tab, sharing and search engines all work | Approved |
| 2026-12-12 | PG2: Pagination controls 40px (44px on touch screens), at least 40px wide, 10px corners, 4px gaps, 14px semibold, equal-width digits | Approved |
| 2026-12-12 | PG3: Pagination current page #113F36 with white text, not a link; others #17221E with a #EEF2ED hover; unavailable Previous/Next #829189, still shown | Approved |
| 2026-12-12 | PG4: Pagination always uses 7 slots: first, last, the current page and its neighbours, with "…" gaps; all pages when there are 7 or fewer | Approved |
| 2026-12-12 | PG5: Pagination below 640px: Previous, "Page 3 of 20", Next; the full row from 640px | Approved |
| 2026-12-12 | PG6: Pagination accessibility: a navigation area named "Pagination"; pages read as "Page 5"; current page marked; "…" hidden; unavailable controls skipped by Tab; border on the current page in high contrast; nothing shown for one page | Approved |
| 2026-12-12 | PG7: Out of scope for Pagination: results-per-page selector, "go to page" box, "Load more" / endless scrolling, a button-only version | Approved |
| 2026-12-12 | PGT1: Pagination is a Server Component in `components/ui/Pagination.tsx` using `next/link`, with no new dependencies | Approved |
| 2026-12-12 | PGT2: Pagination props are `currentPage`, `totalPages`, `getPageHref` (a function), `label` (default "Pagination") and `className`; the types stay in the file | Approved |
| 2026-12-12 | PGT3: Pagination file-level helpers `getPageSlots` (7 slots) and `toPageNumber` (safe input), tested with Node | Approved |
| 2026-12-12 | PGT4: Pagination is one list: phone summary and page numbers switched by CSS; hidden "Page" text before numbers; current page is a `span`; unavailable Previous/Next are `<a role="link" aria-disabled="true">` with no `href` | Approved |
| 2026-12-12 | PGT5: Pagination styles as named constants, including a transparent border on the current page for high contrast | Approved |
| 2026-12-12 | PGT6: Pagination examples sit directly in `page.tsx`, each with its own `label` | Approved |
| 2026-12-12 | PGT7: Pagination files and checks as in the technical specification | Approved |
| 2026-12-12 | BC1: Breadcrumbs text 13px Inter, 20px line height | Approved |
| 2026-12-12 | BC2: Breadcrumbs parent links #64756C (hover #17221E + underline); current page #17221E medium, not a link | Approved |
| 2026-12-12 | BC3: Breadcrumbs separators: 14px chevron in #829189, 4px each side, hidden from screen readers | Approved |
| 2026-12-12 | BC4: Breadcrumbs first item is the word "Home", with no icon | Approved |
| 2026-12-12 | BC5: Breadcrumbs links are at least 24px tall (WCAG 2.2 AA target size) | Approved |
| 2026-12-12 | BC6: Breadcrumbs show the full trail at every width and wrap when needed; long names wrap (separator placement corrected by BCT3) | Approved |
| 2026-12-12 | BC7: Breadcrumbs: a navigation area named "Breadcrumb", an ordered list, the current page marked, separators hidden, nothing for a single item. Out of scope: search engine structured data, collapsing long trails into "…" | Approved |
| 2026-12-12 | BCT1: Breadcrumbs is a Server Component in `components/ui/Breadcrumbs.tsx` using `next/link`, with no new dependencies | Approved |
| 2026-12-12 | BCT2: Breadcrumbs props: separate `items` (parents, each with `label` and `href`) and `current` (text), plus `label` (default "Breadcrumb") and `className`; the types stay in the file | Approved |
| 2026-12-12 | BCT3: Each Breadcrumbs separator sits inside the item after it, so a wrapped line can start with `›` (corrects the BC6 wording, matches the approved sketch) | Approved |
| 2026-12-12 | BCT4: Breadcrumbs styles as named constants: 13px as `0.8125rem`, 24px-tall links, the chevron lined up with the first line | Approved |
| 2026-12-12 | BCT5: Breadcrumbs examples sit directly in `page.tsx`, each with its own `label`; the long trail in a 360px box | Approved |
| 2026-12-12 | BCT6: Breadcrumbs files and checks as in the technical specification | Approved |
| 2026-12-12 | SH1: SectionHeading heading: Plus Jakarta Sans bold, #17221E, 28px (36px from 1024px), line height 1.25, -0.01em letter spacing | Approved |
| 2026-12-12 | SH2: SectionHeading description: #64756C, 14px (16px from 768px), 8px below the heading, lines at most 640px | Approved |
| 2026-12-12 | SH3: SectionHeading has one optional action, passed in by the page as a ready-made Button or ButtonLink | Approved |
| 2026-12-12 | SH4: SectionHeading is left-aligned, with no box and no outer margin | Approved |
| 2026-12-12 | SH5: SectionHeading stacked on phones (action below, on the left); from 640px side by side, lined up along the bottom, at least 24px apart, the text giving way before the action | Approved |
| 2026-12-12 | SH6: SectionHeading is a real heading whose level the page picks (`h1`, `h2` default, or `h3`), the same look at every level; an optional id so a section can be named after it | Approved |
| 2026-12-12 | SH7: Out of scope for SectionHeading: an eyebrow label, a centred version, a size option, more than one action | Approved |
| 2026-12-12 | SHT1: SectionHeading is a Server Component in `components/ui/SectionHeading.tsx`, with no new dependencies | Approved |
| 2026-12-12 | SHT2: SectionHeading props are `title`, `description`, `action` (one element), `headingLevel` (1, 2 or 3; default 2), `headingId` and `className`; the types stay in the file | Approved |
| 2026-12-12 | SHT3: SectionHeading structure: a text column and an action box; plain `if`s pick the heading tag | Approved |
| 2026-12-12 | SHT4: SectionHeading styles as named constants, with sizes in rem (1.75rem / 2.25rem) and an explicit 1.25 line height | Approved |
| 2026-12-12 | SHT5: SectionHeading examples sit directly in `page.tsx`, including a real `h1` example (a second `h1` on the dev-only preview page) | Approved |
| 2026-12-12 | SHT6: SectionHeading files and checks as in the technical specification | Approved |

## Open items

- Next.js telemetry is still on. The project owner can turn it off with `npx next telemetry disable`.
- Phase 1 (tasks 1.1–1.9) is merged into `master` (commit `e8f3bf8`). Phase 2 tasks 2.0–2.8 are merged into `master` (commit `e440a4e`), and tasks 2.9–2.18 in the commit after it. Phase 2 work happened on the `phase-2-reusable-components` branch.
- Search description: waiting for the wording from the project owner (M2).
- Link previews (Open Graph): need a preview image and the site's domain (M4).
- `npm install` shows an existing peer warning: `eslint-plugin-import` (inside `eslint-config-next`) lists eslint up to v9, and the project uses eslint 10. Linting works. Not caused by lucide-react.
- Button loading state: to be added as a later stage once Spinner (2.11) exists.
- Form field styles are now copied in Input, Textarea and Select (TAT2). A separate task could move them into one shared file.
- Optional (SET5): rewrite Input and Textarea in the readable, grouped-class style used by Select. No visual change.
- Real user photos will come from another domain. Avatar needs an `images.remotePatterns` setting in `next.config.ts` when the backend exists (AVT5).
- `public/placeholders/avatar-sample.svg` is a preview-only placeholder, but files in `public/` are served in production too. Remove it, or keep it, before launch.
- Spinner status announcements: some screen readers only read a status area that existed before its text appeared. A page that must guarantee an announcement should keep its own status area (SPT4).
- Dropdown placement needs CSS anchor positioning (Baseline since January 2026). Browsers without it (e.g. some Safari 26 versions) show the menu centred on the screen instead (DDT2).
- Modal: in Safari, a long modal body may not scroll with the keyboard alone, because the scrolling body isn't focusable. Mouse, touch and trackpad scrolling work.
- Modal: on desktop browsers with always-visible scrollbars, the page may shift sideways by the scrollbar's width while a modal is open (the scroll lock hides the scrollbar).
- Breadcrumbs: search engine breadcrumb data (structured data) is left for the later SEO work (BC7).
