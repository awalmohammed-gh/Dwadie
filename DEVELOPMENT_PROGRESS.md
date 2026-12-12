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
| 1.7 | Root layout | Approved by project owner | `app/layout.tsx`, `app/page.tsx`, `public/*.svg` | Fonts are already loaded here (1.5). Includes the starter cleanup moved from former stage 5: replace the demo homepage and delete the 5 demo SVGs. Placeholder homepage design (S1) still to be approved |
| 1.8 | Reusable page container | Approved by project owner | `components/layout/PageContainer.tsx` | |
| 1.9 | Default page metadata | Approved by project owner | `app/layout.tsx` | Moved from former stage 5. Title "Dwadie" with the template "%s \| Dwadie". No description for now. Browser bar colour and link previews deferred |

### Outside the roadmap

| Task | Status | Files | Notes |
|---|---|---|---|
| Progress tracker | Approved by project owner | `DEVELOPMENT_PROGRESS.md` | Former stage 2 |

## Components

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

## Open items

- Next.js telemetry is still on. The project owner can turn it off with `npx next telemetry disable`.
- Phase 1 (tasks 1.1–1.9) is committed on the `phase-1-foundation` branch. Merging it into `master` is the project owner's decision.
- Search description: waiting for the wording from the project owner (M2).
- Link previews (Open Graph): need a preview image and the site's domain (M4).
