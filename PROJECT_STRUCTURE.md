# Dwadie Frontend: Project Structure

This file explains where each kind of file goes and how files are named.
Folders are created only when their first file is added, so some folders below may not exist yet.

## Folder map

```
dwadie-app/
├─ app/                        Routes only. Each folder is one URL segment
│  ├─ layout.tsx               Root layout, wraps every page
│  ├─ page.tsx                 Homepage (/)
│  ├─ globals.css              Design tokens and global styles
│  ├─ favicon.ico              Browser tab icon
│  └─ how-it-works/            Example route: /how-it-works
│     ├─ page.tsx
│     └─ _components/          Components used only by this route
│
├─ components/
│  ├─ ui/                      Small, generic, reusable pieces (Button, Input, Badge, Card)
│  └─ layout/                  Site-wide structure (PageContainer, Navbar, Footer)
│
├─ lib/                        Non-visual code: helper functions, constants, shared types
│
├─ assets/                     Files used while building, never sent to visitors (preview fonts)
│
├─ public/                     Static files served as they are
│  └─ images/                  Logo and illustrations
│
└─ tests/                      Automated tests (how to run them: README.md)
   ├─ logic/                   The rules in lib/, checked without a browser
   └─ browser/                 Real pages, used like a shopper and a vendor
```

`how-it-works/` is only an example. It does not exist.

## Where does a new file go?

| Question | Answer |
|---|---|
| Is it a generic building block that could appear on any page? | `components/ui/` |
| Is it part of the frame every page shares (header, footer, page width)? | `components/layout/` |
| Is it used by one route only? | `app/<route>/_components/` |
| Is a route-only component now needed by a second route? | Move it to `components/` |
| Is it not visual (a function, a type, a constant)? | `lib/` |
| Is it an image, icon or other static file? | `public/` |
| Is it an automated test? | `tests/logic/` for a rule in `lib/`, `tests/browser/` for what a page does. Name it `<subject>.test.ts` |

The underscore in `_components/` makes it a private folder: Next.js leaves it out of routing, so it never becomes a URL.

## Naming and import rules

1. **Component files use PascalCase** and match the component's name: `Button.tsx` exports `Button`.
2. **All other files and all folders use kebab-case**: `format-price.ts`, `how-it-works/`. Folder names inside `app/` become URLs.
3. **One component per file.** A small helper part used only inside that component may stay in the same file.
4. **Components use named exports**: `export function Button() {}`, imported as `import { Button } from "@/components/ui/Button"`.
   Exception: `page.tsx` and `layout.tsx` must use `export default`, because Next.js requires it.
5. **Imports between folders use the `@/` alias**, which points to the project root: `@/components/ui/Button`, not `../../components/ui/Button`.
   Use a relative `./` import only for a file in the same folder.
6. **No barrel files.** Do not create `index.ts` files that re-export a folder. Import each file directly from its own path.
7. **Only shared types live in `lib/types.ts`.** A type used by more than one file is exported from `lib/types.ts` and imported with `import type`, for example `import type { ButtonVariant } from "@/lib/types"`. A type used by only one file (such as a component's props) stays, unexported, at the top of that file. When a second file needs it, move it to `lib/types.ts`.

## Not decided yet

These are decided when the first real case appears:

- where custom React hooks go
- route groups such as `(marketing)`, which share a layout without changing the URL
- where data-fetching code goes
