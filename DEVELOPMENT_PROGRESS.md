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
| 1.6 | Global styles | Approved by project owner | `app/globals.css` | Already done and approved in former stages 3 to 4: page background and text colour, `color-scheme: light`, automatic heading font. This task covers anything else that is needed |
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
| 2.6 | Checkbox | Approved by project owner | `components/ui/Checkbox.tsx`, `app/dev/components/page.tsx` | 18 to 20px indicator, green checked state, readable label, enlarged touch area |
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
| 2.16 | Pagination | Approved by project owner | `components/ui/Pagination.tsx`, `app/dev/components/page.tsx` | 36 to 40px page controls, primary green active state, simplified on mobile |
| 2.17 | Breadcrumbs | Approved by project owner | `components/ui/Breadcrumbs.tsx`, `app/dev/components/page.tsx` | 13px text, muted parent links, chevron separators, darker current-page label |
| 2.18 | SectionHeading | Approved by project owner | `components/ui/SectionHeading.tsx`, `app/dev/components/page.tsx` | 28 to 36px heading, 14 to 16px description, optional right-aligned action |

## Phase 3: Public landing page

Added from the project owner's Phase 3 brief. Each numbered item is a separate task, with the same approval steps as Phase 2. Container and assembly tasks (3.4, 3.7, 3.13, 3.32, 3.33) only combine components that are already approved.

| # | Component | Status | Files | Roadmap brief |
|---|---|---|---|---|
| 3.1 | Brand logo (Logo.tsx) | Approved by project owner | `components/layout/Logo.tsx`, `app/dev/components/page.tsx` | Lowercase "dwadie." wordmark, #113F36, about 120px wide on desktop and 100px on mobile, links to the homepage |
| 3.2 | Desktop navigation links | Approved by project owner | `lib/navigation.ts`, `components/layout/DesktopNavLinks.tsx`, `app/dev/components/page.tsx` | Explore, Businesses, Categories, Pricing; 14px/500, #64756C, hover #113F36, active route green with optional 2px underline, 28 to 32px gap |
| 3.3 | Navbar authentication actions | Approved by project owner | `lib/navigation.ts`, `components/layout/AuthActions.tsx`, `app/dev/components/page.tsx` | Sign in (text or ghost) and Start selling (solid green), 44px tall, 12 to 16px gap, reuses Button |
| 3.4 | Desktop navbar container | Approved by project owner | `components/layout/DesktopNavbar.tsx`, `app/dev/components/page.tsx` | 76px tall, white, #E2E8E3 bottom border, 1280px max width, 32px padding; logo, links, actions; hidden below the desktop breakpoint. Combines approved parts only |
| 3.5 | Mobile menu button | Approved by project owner | `components/layout/MobileMenuButton.tsx`, `app/dev/components/MobileMenuButtonPreview.tsx`, `app/dev/components/page.tsx` | 44 × 44px, 24px green hamburger icon, neutral hover, open/close labels |
| 3.6 | Mobile navigation panel | Approved by project owner | `components/layout/MobileNavPanel.tsx`, `app/globals.css`, `app/dev/components/MobileNavPanelPreview.tsx`, `app/dev/components/page.tsx` | White, full width, below the mobile header, 48px rows, 16px padding, actions at the bottom, about 200ms transition |
| 3.7 | Mobile navbar container | Approved by project owner | `components/layout/MobileNavbar.tsx`, `app/dev/components/page.tsx` (preview section) | 64px tall, white, logo and menu button; no duplicate desktop navigation |
| 3.8 | Hero introduction badge | Approved by project owner | `components/landing/HeroBadge.tsx`, `app/globals.css`, `app/dev/components/page.tsx` | #E5EFE9 pill, #113F36 12px/600 text, 8px 12px padding: Built for growing businesses |
| 3.9 | Hero heading | Approved by project owner | `components/landing/HeroHeading.tsx`, `app/dev/components/page.tsx` | Plus Jakarta Sans 700, #113F36; 60px desktop, 44 to 48px tablet, 34 to 38px mobile; about 600px wide |
| 3.10 | Hero description | Approved by project owner | `components/landing/HeroDescription.tsx`, `app/dev/components/page.tsx` | 17 to 18px desktop, 15 to 16px mobile, line height 1.65, #64756C, 500px max; storefront and WhatsApp ordering value |
| 3.11 | Hero call-to-action group | Approved by project owner | `components/landing/HeroActions.tsx`, `lib/navigation.ts`, `app/dev/components/page.tsx` | Start selling and Explore businesses, 48px tall, 12px gap; row on desktop, stacked on mobile when needed |
| 3.12 | Hero visual | Approved by project owner | `components/landing/HeroVisual.tsx`, `public/placeholders/hero-photo.svg`, `app/dev/components/page.tsx` | Ghanaian small-business imagery with a storefront/product illustration, about 4:3, 20px radius, optimised, no overflow |
| 3.13 | Hero section container | Approved by project owner | `components/landing/HeroSection.tsx`, `app/dev/components/page.tsx` | #F7F8F2; two columns with 48px gap and 80 to 96px padding on desktop; stacked with 40px padding on mobile. Combines approved parts only |
| 3.14 | Category card | Approved by project owner | `components/landing/CategoryCard.tsx`, `public/placeholders/category-photo.svg`, `app/dev/components/page.tsx` | Square or circular image (110 to 140px desktop, 88 to 100px mobile), 14px semibold centred name, 10px gap, hover scale about 1.03, whole card links |
| 3.15 | Category list | Approved by project owner | `components/landing/CategoryList.tsx`, `lib/categories.ts`, `lib/types.ts`, `app/dev/components/page.tsx` | Six to eight across on desktop, horizontal scrolling on mobile, 16 to 24px gap, uses CategoryCard |
| 3.16 | Business card | Approved by project owner | `components/landing/BusinessCard.tsx`, `lib/businesses.ts`, `lib/types.ts`, `public/placeholders/business-cover.svg`, `app/dev/components/page.tsx` | 16:9 cover, white, 14px radius, 1px border, 44px avatar, 16px name, 13px category, 12 to 13px location, 40px store action, 16px padding, verification badge only with data |
| 3.17 | Featured business grid | Approved by project owner | `components/landing/FeaturedBusinessGrid.tsx`, `lib/businesses.ts`, `app/dev/components/page.tsx` | Four columns desktop, two or three on tablet, one column or scrolling on mobile, 20px gap, uses BusinessCard |
| 3.18 | Feature item | Approved by project owner | `components/landing/FeatureItem.tsx`, `app/dev/components/page.tsx` | 24px outline icon in a 44px soft-green box, 16px semibold heading, 14px muted description, icon beside text |
| 3.19 | Platform benefits section | Approved by project owner | `components/landing/PlatformBenefitsSection.tsx`, `public/placeholders/benefits-photo.svg`, `app/dev/components/page.tsx` | Two columns (business-owner image and feature items), 48px gap, white or cream, stacked on mobile |
| 3.20 | How-it-works step card | Approved by project owner | `components/landing/StepCard.tsx`, `app/dev/components/page.tsx` | 40px #D6F36B number circle with green number, 20px heading, 14 to 15px description, 24px padding, optional small image |
| 3.21 | How-it-works section | Approved by project owner | `components/landing/HowItWorksSection.tsx`, `app/dev/components/page.tsx` | Three step cards (register, publish products, WhatsApp orders); three columns desktop, vertical on mobile |
| 3.22 | Pricing card | Approved by project owner | `components/landing/PricingCard.tsx`, `lib/pricing.ts`, `lib/types.ts`, `app/dev/components/page.tsx` | White, 16px radius, 28px padding, 20px plan name, 40px bold price, 14px period and features, green checks, full-width button |
| 3.23 | Recommended plan badge | Approved by project owner | `components/landing/RecommendedPlanBadge.tsx`, `app/dev/components/page.tsx` | Lime pill, green 12px semibold text, at the top of the recommended plan without covering content |
| 3.24 | Pricing grid | Approved by project owner | `components/landing/PricingGrid.tsx`, `app/dev/components/page.tsx` | Three columns desktop, one on mobile, equal heights where practical, aligned features, mock pricing only |
| 3.25 | FAQ accordion item | Approved by project owner | `components/landing/FaqItem.tsx`, `lib/faqs.ts`, `lib/types.ts`, `app/dev/components/page.tsx` | White, bottom border, 16px semibold question, 20px chevron, 20px vertical padding, 14 to 15px answer, accessible expanded state |
| 3.26 | FAQ accordion group | Approved by project owner | `components/landing/FaqGroup.tsx`, `app/dev/components/page.tsx` | 800px max, centred, reuses FAQ items; explain where the open/closed state lives |
| 3.27 | Final call-to-action section | Approved by project owner | `components/landing/FinalCtaSection.tsx`, `app/dev/components/page.tsx` | #113F36, white 36 to 44px heading, lime button, 64px padding desktop / 32px mobile, centred, little text |
| 3.28 | Footer brand block | Approved by project owner | `components/layout/FooterBrand.tsx`, `app/dev/components/page.tsx` | White logo, muted light-green 14px description, 280px max |
| 3.29 | Footer link group | Approved by project owner | `components/layout/FooterLinkGroup.tsx`, `lib/footer.ts`, `lib/types.ts`, `app/dev/components/page.tsx` | 14px semibold heading, 14px links, 12px spacing, white underline on hover, data-driven |
| 3.30 | Footer social links | Approved by project owner | `components/layout/FooterSocialLinks.tsx`, `app/dev/components/page.tsx` | Outline icons, 40px targets, platform labels, no links to accounts that don't exist |
| 3.31 | Footer copyright section | Approved by project owner | `components/layout/FooterCopyright.tsx`, `app/dev/components/page.tsx` | Subtle top divider, 12 to 13px text, copyright and legal links, wraps on small screens |
| 3.32 | Footer container | Approved by project owner | `components/layout/Footer.tsx`, `app/dev/components/page.tsx` | Forest-green, four columns desktop, stacked mobile. Combines approved footer parts only |
| 3.33 | Landing page assembly | Approved by project owner | `app/page.tsx`, `app/layout.tsx`, `app/dev/components/page.tsx` | Arranges the approved components in order. No new components |

### Landing page redesign: fixes (3.34 to 3.44)

On 2026-12-13 the 3.33 homepage was replaced in the working copy by a new design: 9 components in `app/_components/`, 5 photos in `public/images/landing/`, and changes to `app/page.tsx`, `app/layout.tsx` and `app/globals.css`. The project owner chose to keep the new design. These tasks fix it without changing how it looks, except where a fix needs a visible change (contrast, touch targets, content that can't ship). The project owner approved the recommended options for R1 to R8 on 2026-12-13 (see Decisions). R9 (content claims) and R10 (photo source and licence) are still open.

| # | Task | Status | Files | Notes |
|---|---|---|---|---|
| 3.34 | Colours and global styles | Approved by project owner | `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, and colour classes only in 8 files in `app/_components/` (all but LandingNavbar) | Emerald and gold replaced by approved colours (R1; emerald failed contrast: 3.24:1 white on emerald, 3.00:1 emerald on its soft background); hard-coded hex colours to tokens; `data-scroll-behavior="smooth"` on `<html>` (Next.js 16); remove `suppressHydrationWarning` |
| 3.35 | Shared sample store data | Approved by project owner | `lib/sample-store.ts` (new), `lib/format-price.ts` (new), and the sample data only in `HeroProductMockup.tsx`, `TwoCorePillarsSection.tsx`, `CustomerJourneySection.tsx`, `TestimonialAndShareSection.tsx` | One source for the "Ama's Fashion" example: store details, products, GH₵ prices, the example order and its total, dashboard figures. Today Kente Tunic is GHC180 in one place and GHC310 in two, product names vary, and the dashboard address is `dwadie.com` in one place and `app.dwadie.co` in another |
| 3.36 | Landing navbar | Approved by project owner | `app/_components/LandingNavbar.tsx` (rewritten, stays homepage-only), `lib/navigation.ts`, `lib/types.ts`, `components/layout/DesktopNavbar.tsx`, `components/layout/MobileNavbar.tsx`, `components/layout/DesktopNavLinks.tsx`, `components/layout/MobileNavPanel.tsx` | Reuse the approved DesktopNavbar and MobileNavbar (and through them Logo, AuthActions, MobileMenuButton, MobileNavPanel) with an optional `links` prop; section links `/#features` etc. (R2, R3, R7) |
| 3.37 | Hero section | Approved by project owner | `app/_components/LandingHeroSection.tsx`, `app/_components/HeroProductMockup.tsx`, `app/_components/HeroDashboardMockup.tsx` (new), `app/_components/HeroPhoneMockup.tsx` (new), `app/_components/HeroOrderToast.tsx` (new) | Reuse the approved HeroActions; split the 371-line mockup into three drawings and an arrangement; repeated pieces become loops; grouped, commented styles. Shared sample data already done in 3.35 |
| 3.38 | Core pillars section | Approved by project owner | `app/_components/TwoCorePillarsSection.tsx`, `app/_components/PillarStorefrontMockup.tsx` (new), `app/_components/PillarDashboardMockup.tsx` (new) | Visible heading for pillar 2 (now a screen-reader-only `<span>`, not a heading); the two drawings in their own files; repeated pieces become loops; grouped, commented styles. Shared data and colours already done in 3.35 and 3.34 |
| 3.39 | Customer journey section | Approved by project owner | `app/_components/CustomerJourneySection.tsx`, `app/_components/JourneyBrowsePhone.tsx` (new), `app/_components/JourneyCartPhone.tsx` (new), `app/_components/JourneyChatPhone.tsx` (new) | Shared data, tokens, readability |
| 3.40 | Testimonial and share section | Approved by project owner | `app/_components/ShareLinkSection.tsx` (new, replaces `TestimonialAndShareSection.tsx`), `app/_components/CopyLinkButton.tsx` (new), `app/_components/ShareAppIcons.tsx` (new), `app/_components/SampleQrCode.tsx` (new), `app/page.tsx`; `public/images/landing/testimonial-abena.jpg` deleted | Invented testimonial (R4); "Copied" only on success and announced; share icons readable by screen readers |
| 3.41 | Pricing and FAQ section | Approved by project owner | `app/_components/PricingSection.tsx` (new), `app/_components/FaqSection.tsx` (new), `app/page.tsx`; `app/_components/PricingAndFaqSection.tsx` deleted; content read from `lib/pricing.ts` and `lib/faqs.ts` (unchanged) | Data from `lib/`, GH₵, mock-pricing note, contrast (R5) |
| 3.42 | Final call-to-action banner | Approved by project owner | `app/_components/LandingCtaBanner.tsx` | ButtonLink, approved colours |
| 3.43 | Landing footer | Approved by project owner | `app/_components/LandingFooter.tsx` (stays, FTT5); reads `lib/footer.ts` and `lib/navigation.ts` (unchanged) | No fake social links; legal links and `copyrightYear` from `lib/footer.ts` (R6) |
| 3.44 | Page assembly and clean-up | Approved by project owner | `app/page.tsx`, `app/_components/LandingHeroSection.tsx`, `app/dev/components/page.tsx`, `DEVELOPMENT_PROGRESS.md` | Background token, preview page, unused approved components (R8), open items |
| 3.45 | Homepage background gradient | Approved by project owner | `app/globals.css`, `app/page.tsx`, and comments in 11 files under `components/` | "Morning mint" gradient (cream, white, pale green, cream) on the homepage wrapper; grey text token darkened from #64756c to #5b6c63 so it passes AA on every gradient colour; comments that named the old grey and its ratios updated |
| 3.46 | Hero fixes | Approved by project owner | `app/_components/LandingHeroSection.tsx`, `app/_components/HeroProductMockup.tsx`, `app/_components/HeroDashboardMockup.tsx`, `app/_components/HeroOrderToast.tsx` | Simpler drawing on phones; text and drawing side by side only from 1280px, in equal halves, so the heading keeps its 3 lines; drawing titles without the dash and with a clearer notification |
| 3.47 | Hero badge icon | Approved by project owner | `app/_components/LandingHeroSection.tsx` | The badge star is replaced by a filled lightning bolt in a small lime circle; the pill keeps its 28px height, text, border and shadow |
| 3.48 | One page gradient | Approved by project owner | `app/globals.css`, `app/page.tsx`, `app/_components/LandingHeroSection.tsx`, `app/_components/TwoCorePillarsSection.tsx`, `app/_components/CustomerJourneySection.tsx`, `app/_components/PricingSection.tsx`, `app/_components/LandingFooter.tsx` | The whole homepage sits on one continuous blended background (cream, white, mint and soft lime glows); the hero, pillars and footer bands are gone; the pillar cards, the launch steps panel and the Growth card are white |
| 3.49 | Pillars section redesign | Approved by project owner | `app/_components/TwoCorePillarsSection.tsx`, `app/_components/PillarDashboardMockup.tsx` | Both cards share one layout (title, one line description, three ticked points, drawing on the bottom edge); side by side only from 1280px; the loose row of three points moved into the cards; the dashboard chart is hidden on phones |
| 3.50 | How it works fixes | Approved by project owner | `app/_components/CustomerJourneySection.tsx`, `app/_components/JourneyCartPhone.tsx`, `app/_components/JourneyChatPhone.tsx` | All three phones 260px tall so the step titles sit level; labels "For your customers" and "For you"; lime circles in the seller panel; phones at 85% and the panel as rows below 640px and 768px; even line breaks; subheading and quote marks |
| 3.51 | Share link section redesign | Approved by project owner | `app/_components/ShareLinkSection.tsx`, `app/_components/ShareAppIcons.tsx` | A proper section header with one sentence on where to share the link; a wider card; the QR code captioned as an example and hidden on phones so the whole link shows; "Works on" before the app icons |
| 3.52 | Pricing fixes | Approved by project owner | `app/_components/PricingSection.tsx`, `lib/pricing.ts` | A sentence under the heading; Starter reads "GH₵0 forever"; "Everything in..." first in Growth and Business; 20px card padding and even line breaks at tablet width |

## Phase 4: Customer marketplace

The marketplace has a different purpose from the public landing page: it should feel like a shopping app. Each numbered item is a separate task. The components live in `components/marketplace/` and are shown on `/dev/components` under "Phase 4: Marketplace"; the marketplace page itself is assembled in 4.27. Phase 4 work happens on the `phase-4-marketplace` branch; the project owner merges it.

| # | Component | Status | Files | Roadmap brief |
|---|---|---|---|---|
| 4.1 | LocationSelector | Approved by project owner | `components/marketplace/LocationSelector.tsx`, `lib/locations.ts`, `app/dev/components/page.tsx` | 20px location icon, 12px supporting label, 14px selected location, chevron and white selection panel |
| 4.2 | MarketplaceSearch | Approved by project owner | `components/marketplace/MarketplaceSearch.tsx`, `app/dev/components/MarketplaceSearchPreview.tsx`, `app/dev/components/page.tsx` | 48px height, muted background, 12px radius, 20px search icon, clear button and responsive width |
| 4.3 | SearchSuggestions | Approved by project owner | `components/marketplace/SearchSuggestions.tsx`, `components/marketplace/MarketplaceSearch.tsx` (changed, SG8), `lib/search-suggestions.ts`, `lib/types.ts`, `app/dev/components/SearchSuggestionsPreview.tsx`, `app/dev/components/page.tsx` | White dropdown, 12px radius, grouped product and business suggestions, 48px rows |
| 4.4 | CartIcon | Approved by project owner | `components/marketplace/CartIcon.tsx`, `app/dev/components/page.tsx` | 24px shopping bag icon, 44px touch target and 18px count indicator |
| 4.5 | CustomerAccountButton | Approved by project owner | `components/marketplace/CustomerAccountButton.tsx`, `components/ui/Dropdown.tsx` (changed, CA6), `app/dev/components/CustomerAccountButtonPreview.tsx`, `app/dev/components/page.tsx` | 40px avatar or user icon with account menu behaviour |
| 4.6 | MarketplaceHeader | Approved by project owner | `components/marketplace/MarketplaceHeader.tsx`, `components/marketplace/LocationSelector.tsx` (changed, MH6), `app/dev/components/page.tsx` | White background, responsive layout combining approved header components |
| 4.7 | CategoryPill | Approved by project owner | `components/marketplace/CategoryPill.tsx`, `app/dev/components/CategoryPillPreview.tsx`, `app/dev/components/page.tsx` | 36px height, pill-shaped border, 14px text and green selected background |
| 4.8 | MarketplaceCategories | Approved by project owner | `components/marketplace/MarketplaceCategories.tsx`, `app/dev/components/MarketplaceCategoriesPreview.tsx`, `app/dev/components/page.tsx` | Horizontally scrollable category pills with 8px gaps |
| 4.9 | PromotionalBanner | Approved by project owner | `components/marketplace/PromotionalBanner.tsx`, `app/dev/components/page.tsx` | 240px desktop height, 180px mobile height, green surface, realistic imagery and short promotional copy |
| 4.10 | ProductImage | Approved by project owner | `components/marketplace/ProductImage.tsx`, `app/dev/components/page.tsx` | Square image ratio, optimised loading, image fallback and consistent cropping |
| 4.11 | DiscountBadge | Approved by project owner | `components/marketplace/DiscountBadge.tsx`, `app/dev/components/page.tsx` | Compact pill, top-left image position, readable discount text and no fabricated discounts |
| 4.12 | ProductPrice | Approved by project owner | `components/marketplace/ProductPrice.tsx`, `app/dev/components/page.tsx` | 16 to 18px semibold current price, muted crossed-out original price when applicable |
| 4.13 | ProductAvailability | Approved by project owner | `components/marketplace/ProductAvailability.tsx`, `app/dev/components/page.tsx` | Compact 12px label using semantic availability colours |
| 4.14 | AddToCartButton | Approved by project owner | `components/marketplace/AddToCartButton.tsx`, `app/dev/components/AddToCartButtonPreview.tsx`, `app/dev/components/page.tsx` | 36 to 44px button, shopping bag or plus icon, green background and disabled state |
| 4.15 | ProductCard | Approved by project owner | `components/marketplace/ProductCard.tsx`, `components/marketplace/ProductAvailability.tsx`, `lib/types.ts`, `app/dev/components/page.tsx` | White card, 12px radius, subtle border, combines approved image, pricing and availability components |
| 4.16 | ProductGrid | Approved by project owner | `components/marketplace/ProductGrid.tsx`, `lib/sample-marketplace.ts`, `lib/types.ts`, `app/dev/components/page.tsx` | Four or five columns on desktop, three on tablet, two on mobile, consistent 16px gaps |
| 4.17 | FilterCheckbox | Approved by project owner | `components/marketplace/FilterCheckbox.tsx`, `app/dev/components/page.tsx` | 18px checkbox, 14px label, optional matching item count |
| 4.18 | PriceRangeFilter | Approved by project owner | `components/marketplace/PriceRangeFilter.tsx`, `lib/types.ts`, `app/dev/components/PriceRangeFilterPreview.tsx`, `app/dev/components/page.tsx` | Clearly labelled minimum and maximum inputs, GHS formatting and validation |
| 4.19 | FilterSection | Approved by project owner | `components/marketplace/FilterSection.tsx`, `app/dev/components/page.tsx` | 14px semibold heading, collapsible options, 16px vertical padding |
| 4.20 | FilterSidebar | Approved by project owner | `components/marketplace/FilterSidebar.tsx`, `lib/marketplace-filters.ts`, `app/dev/components/FilterSidebarPreview.tsx`, `app/dev/components/page.tsx` | 256px width, white surface, grouped approved filter controls |
| 4.21 | SortingControl | Approved by project owner | `components/marketplace/SortingControl.tsx`, `app/dev/components/SortingControlPreview.tsx`, `app/dev/components/page.tsx` | 44px height, outlined select, concise sorting options |
| 4.22 | MobileFilterButton | Approved by project owner | `components/marketplace/MobileFilterButton.tsx`, `app/dev/components/MobileFilterSheetPreview.tsx`, `app/dev/components/page.tsx` | 44px height, filter icon, optional active-filter count |
| 4.23 | MobileFilterSheet | Approved by project owner | `components/marketplace/MobileFilterSheet.tsx`, `app/dev/components/MobileFilterSheetPreview.tsx`, `app/dev/components/page.tsx` | White bottom sheet, rounded top corners, scrollable controls and fixed action footer |
| 4.24 | ResultsSummary | Approved by project owner | `components/marketplace/ResultsSummary.tsx`, `app/dev/components/page.tsx` | 14px text displaying the actual filtered results count |
| 4.25 | MobileNavigationItem | Approved by project owner | `components/marketplace/MobileNavigationItem.tsx`, `app/dev/components/page.tsx` | 22px icon, 11 to 12px label, green active state and 44px minimum touch target |
| 4.26 | MobileBottomNavigation | Approved by project owner | `components/marketplace/MobileBottomNavigation.tsx`, `app/dev/components/page.tsx` | White 68px navigation bar plus safe-area padding, approved navigation items |
| 4.27 | MarketplaceAssembly | Approved by project owner | `components/marketplace/MarketplaceView.tsx`, `app/marketplace/page.tsx`, `components/marketplace/MarketplaceHeader.tsx`, `lib/marketplace-filters.ts`, `lib/types.ts`, `lib/sample-marketplace.ts`, `app/dev/components/page.tsx` | Compose approved components without introducing new functionality |

## Phase 5: Authentication

Sign in, sign up, email verification, forgotten password and password reset for business owners. Each numbered item is a separate task. All form submission stays mocked: nothing is sent to a server. The components live in `components/auth/` and are shown on `/dev/components` under "Phase 5: Authentication". The brief's wireframe spells the brand "dwade."; it is written Dwadie (LG1). Phase 5 work happens on the `phase-5-authentication` branch; the project owner merges it.

| # | Component | Status | Files | Roadmap brief |
|---|---|---|---|---|
| 5.1 | AuthBrandPanel | Approved by project owner | `components/auth/AuthBrandPanel.tsx`, `app/dev/components/page.tsx` | Forest-green background, realistic business photography, white headline and lime highlights. Hidden on small mobile screens |
| 5.2 | AuthFormContainer | Approved by project owner | `components/auth/AuthFormContainer.tsx`, `app/dev/components/page.tsx` | White surface, maximum 420px width, 24 to 32px padding and centered content |
| 5.3 | AuthHeading | Approved by project owner | `components/auth/AuthHeading.tsx`, `app/dev/components/page.tsx` | 30 to 36px desktop heading, 28px mobile, 14px supporting text |
| 5.4 | EmailField | Approved by project owner | `components/auth/EmailField.tsx`, `lib/auth-validation.ts`, `app/dev/components/page.tsx` | Approved Input component, email label, appropriate input type and validation |
| 5.5 | PasswordField | Approved by project owner | `components/auth/PasswordField.tsx`, `components/ui/Input.tsx`, `app/dev/components/page.tsx` | 48px height, password label, masked value and trailing icon area |
| 5.6 | PasswordToggle | Approved by project owner | `components/auth/PasswordToggle.tsx`, `app/dev/components/page.tsx` | 20px eye icon and accessible visibility control |
| 5.7 | PasswordRequirements | Approved by project owner | `components/auth/PasswordRequirements.tsx`, `lib/auth-validation.ts`, `app/dev/components/page.tsx` | Compact 12 to 13px requirement list with neutral and valid states |
| 5.8 | TermsCheckbox | Approved by project owner | `components/auth/TermsCheckbox.tsx`, `app/dev/components/page.tsx` | Approved checkbox with readable terms and privacy links |
| 5.9 | FormErrorMessage | Approved by project owner | `components/auth/FormErrorMessage.tsx`, `app/dev/components/page.tsx` | Soft-red background, red text, 13px text and meaningful error message |
| 5.10 | AuthSubmitButton | Approved by project owner | `components/auth/AuthSubmitButton.tsx`, `app/dev/components/page.tsx` | Full-width 48px green button supporting disabled and loading states |
| 5.11 | LoginForm | Approved by project owner | `components/auth/LoginForm.tsx`, `components/auth/AuthTextLink.tsx`, `lib/mock-auth.ts`, `lib/form-focus.ts`, `app/(auth)/sign-in/page.tsx`, `app/dev/components/page.tsx` | Compose approved email, password, error and button components |
| 5.12 | RegistrationForm | Approved by project owner | `components/auth/RegistrationForm.tsx`, `app/(auth)/sign-up/page.tsx`, `app/dev/components/page.tsx` | Compose approved name, email, phone, password and agreement fields |
| 5.13 | VerificationPanel | Approved by project owner | `components/auth/VerificationPanel.tsx`, `app/(auth)/verify-email/page.tsx`, `app/dev/components/page.tsx` | Centered email icon, 28px heading, recipient information and resend button |
| 5.14 | ForgotPasswordForm | Approved by project owner | `components/auth/ForgotPasswordForm.tsx`, `app/(auth)/forgot-password/page.tsx`, `app/dev/components/page.tsx` | Email field, recovery instructions and full-width submission button |
| 5.15 | ResetPasswordForm | Approved by project owner | `components/auth/ResetPasswordForm.tsx`, `app/(auth)/reset-password/page.tsx`, `app/dev/components/page.tsx` | Password and confirmation inputs, password requirements and submit action |
| 5.16 | AuthenticationLayout | Approved by project owner | `components/auth/AuthenticationLayout.tsx`, `app/(auth)/layout.tsx`, `app/dev/components/page.tsx` | Combine brand panel and approved form container, responsive two-column design |

### Sign in and sign up redesign (RD1 to RD8)

Asked for by the project owner after 5.16: a more modern look for the sign in and sign up pages. The owner chose the "full-bleed split" style and the Sign in | Create account switch. It changes two approved files, `components/auth/AuthBrandPanel.tsx` (5.1) and `components/ui/Input.tsx` (Phase 2), and replaces some 5.2, 5.3 and 5.16 decisions, as each RD decision below says.

| # | Change | Status | Files |
|---|---|---|---|
| RD | Full photo brand panel, form on white, filled boxes, 36px heading, mode switch | Approved by project owner | `components/auth/AuthBrandPanel.tsx`, `components/auth/AuthFormContainer.tsx`, `components/auth/AuthenticationLayout.tsx`, `components/auth/AuthHeading.tsx`, `components/auth/AuthModeSwitch.tsx` (new), `components/ui/Input.tsx`, `components/auth/PasswordField.tsx`, `components/auth/LoginForm.tsx`, `components/auth/RegistrationForm.tsx`, `components/auth/ForgotPasswordForm.tsx`, `components/auth/ResetPasswordForm.tsx`, `app/dev/components/page.tsx` |

## Phase 6: Vendor onboarding

A new vendor sets up their store in four steps at `/onboarding`: Business, Contact, Branding and Review, then a "Your store is ready" panel. Each numbered item is a separate task. Creating the store stays mocked (`lib/mock-onboarding.ts`): nothing is sent to a server and no picture is uploaded. The components live in `components/onboarding/` and are shown on `/dev/components` under "Phase 6: Vendor onboarding". The brief spells the brand "Dwade"; it is written Dwadie (LG1). Phase 6 work happens on the `phase-6-vendor-onboarding` branch; the project owner merges it.

| # | Component | Status | Files | Roadmap brief |
|---|---|---|---|---|
| 6.1 | OnboardingHeader | Approved by project owner | `components/onboarding/OnboardingHeader.tsx`, `app/dev/components/page.tsx`, `app/dev/components/OnboardingPreviews.tsx` | White 64px header, Dwadie logo, exit action and subtle divider |
| 6.2 | StepIndicatorItem | Approved by project owner | `components/onboarding/StepIndicatorItem.tsx`, `app/dev/components/page.tsx`, `app/dev/components/OnboardingPreviews.tsx` | 32px numbered circle, 14px label, green active and completed states |
| 6.3 | StepProgress | Approved by project owner | `components/onboarding/StepProgress.tsx`, `app/dev/components/page.tsx`, `app/dev/components/OnboardingPreviews.tsx` | Horizontal desktop stepper, compact mobile progress indicator |
| 6.4 | BusinessNameField | Approved by project owner | `components/onboarding/BusinessNameField.tsx`, `app/dev/components/page.tsx`, `app/dev/components/OnboardingPreviews.tsx` | 48px input, descriptive label and business name guidance |
| 6.5 | BusinessCategoryField | Approved by project owner | `components/onboarding/BusinessCategoryField.tsx`, `lib/onboarding.ts`, `app/dev/components/page.tsx`, `app/dev/components/OnboardingPreviews.tsx` | Approved Select component with realistic business categories |
| 6.6 | BusinessDescriptionField | Approved by project owner | `components/onboarding/BusinessDescriptionField.tsx`, `app/dev/components/page.tsx`, `app/dev/components/OnboardingPreviews.tsx` | 140px textarea, character count and helper text |
| 6.7 | BusinessSlugField | Approved by project owner | `components/onboarding/BusinessSlugField.tsx`, `components/onboarding/FieldGroup.tsx`, `app/dev/components/page.tsx`, `app/dev/components/OnboardingPreviews.tsx` | URL prefix, editable slug, 13px storefront URL preview |
| 6.8 | CountryCodeSelector | Approved by project owner | `components/onboarding/CountryCodeSelector.tsx`, `app/dev/components/page.tsx`, `app/dev/components/OnboardingPreviews.tsx` | Compact country code control, Ghana +233 default |
| 6.9 | WhatsAppNumberField | Approved by project owner | `components/onboarding/WhatsAppNumberField.tsx`, `app/dev/components/page.tsx`, `app/dev/components/OnboardingPreviews.tsx` | Country code and phone input in one aligned field group |
| 6.10 | RegionSelector | Approved by project owner | `components/onboarding/RegionSelector.tsx`, `app/dev/components/page.tsx`, `app/dev/components/OnboardingPreviews.tsx` | Labeled Ghana region selection control |
| 6.11 | CityField | Approved by project owner | `components/onboarding/CityField.tsx`, `app/dev/components/page.tsx`, `app/dev/components/OnboardingPreviews.tsx` | 48px text input with city or town label |
| 6.12 | LogoUpload | Approved by project owner | `components/onboarding/LogoUpload.tsx`, `components/onboarding/ImageUpload.tsx`, `app/dev/components/page.tsx`, `app/dev/components/OnboardingPreviews.tsx` | 120px square upload area, dashed border, image preview and remove action |
| 6.13 | CoverUpload | Approved by project owner | `components/onboarding/CoverUpload.tsx`, `components/onboarding/ImageUpload.tsx`, `app/dev/components/page.tsx`, `app/dev/components/OnboardingPreviews.tsx` | Wide 3:1 upload area, neutral background and cover-image preview |
| 6.14 | OnboardingNavigation | Approved by project owner | `components/onboarding/OnboardingNavigation.tsx`, `app/dev/components/page.tsx`, `app/dev/components/OnboardingPreviews.tsx` | Back and Continue buttons, responsive alignment and disabled states |
| 6.15 | ReviewItem | Approved by project owner | `components/onboarding/ReviewItem.tsx`, `app/dev/components/page.tsx`, `app/dev/components/OnboardingPreviews.tsx` | Muted field label, readable value and optional edit action |
| 6.16 | BusinessReview | Approved by project owner | `components/onboarding/BusinessReview.tsx`, `app/dev/components/page.tsx`, `app/dev/components/OnboardingPreviews.tsx` | White card containing approved ReviewItem components |
| 6.17 | CompletionPanel | Approved by project owner | `components/onboarding/CompletionPanel.tsx`, `app/dev/components/page.tsx`, `app/dev/components/OnboardingPreviews.tsx` | Green success icon, congratulatory heading and dashboard action |
| 6.18 | OnboardingLayout | Approved by project owner | `components/onboarding/OnboardingLayout.tsx`, `app/onboarding/page.tsx`, `app/dev/components/page.tsx`, `app/dev/components/OnboardingPreviews.tsx` | Centered 680px content panel on cream background |
| 6.19 | OnboardingState | Approved by project owner | `components/onboarding/useOnboardingState.ts`, `components/onboarding/OnboardingFlow.tsx`, `components/onboarding/BusinessDetailsStep.tsx`, `components/onboarding/ContactStep.tsx`, `components/onboarding/BrandingStep.tsx`, `lib/onboarding.ts`, `lib/mock-onboarding.ts`, `app/dev/components/page.tsx`, `app/dev/components/OnboardingPreviews.tsx` | Manage the approved steps and temporary form values independently |

## Phase 7: Vendor dashboard

The vendor's dashboard at `/dashboard`: a 248px sidebar (a drawer below 1024px), a 68px header and the Overview page with four key figures, a storefront performance chart, quick actions, recent activity and the subscription. Each numbered item is a separate task. Every figure, date and activity is invented sample data (DA1), and the other dashboard pages don't exist yet (DA2). The components live in `components/dashboard/`, the data in `lib/dashboard.ts`, and they are shown on `/dev/components` under "Phase 7: Vendor dashboard". The brief spells the brand "Dwade"; it is written Dwadie (LG1). Phase 7 work happens on the `phase-7-vendor-dashboard` branch; the project owner merges it.

| # | Component | Status | Files | Roadmap brief |
|---|---|---|---|---|
| 7.1 | SidebarBrand | Approved by project owner | `components/dashboard/SidebarBrand.tsx`, `app/dev/components/page.tsx` | 120px wordmark, 24px surrounding spacing |
| 7.2 | BusinessWorkspace | Approved by project owner | `components/dashboard/BusinessWorkspace.tsx`, `app/dev/components/page.tsx` | 40px business avatar, 14px name, 12px category |
| 7.3 | SidebarNavigationItem | Approved by project owner | `components/dashboard/SidebarNavigationItem.tsx`, `app/dev/components/page.tsx` | 44px height, 20px icon, 14px label, 8px radius, green selected state |
| 7.4 | SidebarNavigationGroup | Approved by project owner | `components/dashboard/SidebarNavigationGroup.tsx`, `components/dashboard/SidebarContent.tsx`, `lib/dashboard.ts`, `app/dev/components/page.tsx` | Vertical items, 4px spacing, optional group label |
| 7.5 | SidebarFooter | Approved by project owner | `components/dashboard/SidebarFooter.tsx`, `app/dev/components/page.tsx` | Help, account and logout actions separated by a neutral border |
| 7.6 | DesktopSidebar | Approved by project owner | `components/dashboard/DesktopSidebar.tsx`, `components/dashboard/SidebarContent.tsx`, `app/dev/components/page.tsx` | Fixed 248px width, white background, right border |
| 7.7 | MobileSidebarDrawer | Approved by project owner | `components/dashboard/MobileSidebarDrawer.tsx`, `app/dev/components/page.tsx` | White 280px drawer, dark overlay, close control |
| 7.8 | DashboardPageTitle | Approved by project owner | `components/dashboard/DashboardPageTitle.tsx`, `app/dev/components/page.tsx` | 24 to 28px heading, optional 13px description |
| 7.9 | ViewStorefrontButton | Approved by project owner | `components/dashboard/ViewStorefrontButton.tsx`, `app/dev/components/page.tsx` | 40px outlined button with external-link icon |
| 7.10 | NotificationButton | Approved by project owner | `components/dashboard/NotificationButton.tsx`, `app/dev/components/page.tsx` | 44px touch area, 22px bell, unread indicator |
| 7.11 | ProfileDropdown | Approved by project owner | `components/dashboard/ProfileDropdown.tsx`, `app/dev/components/page.tsx` | 36px avatar, white menu with account actions |
| 7.12 | DashboardHeader | Approved by project owner | `components/dashboard/DashboardHeader.tsx`, `app/dev/components/page.tsx` | White 68px header with aligned approved controls |
| 7.13 | DashboardLayout | Approved by project owner | `components/dashboard/DashboardLayout.tsx`, `app/dashboard/page.tsx`, `app/dev/components/page.tsx` | 248px sidebar, responsive header, scrollable cream content area |
| 7.14 | MetricIcon | Approved by project owner | `components/dashboard/MetricIcon.tsx`, `app/dev/components/page.tsx` | 40px soft-green container, 20px outline icon |
| 7.15 | StatisticsCard | Approved by project owner | `components/dashboard/StatisticsCard.tsx`, `lib/dashboard.ts`, `app/dev/components/page.tsx` | White, 12px radius, 20px padding, 13px label, 30px metric |
| 7.16 | StatisticsGrid | Approved by project owner | `components/dashboard/StatisticsGrid.tsx`, `app/dev/components/page.tsx` | 4 desktop columns, 2 tablet, 1 or 2 mobile |
| 7.17 | DateRangeSelector | Approved by project owner | `components/dashboard/DateRangeSelector.tsx`, `app/dev/components/DashboardPreviews.tsx`, `app/dev/components/page.tsx` | 40px control with the selected period |
| 7.18 | ChartLegend | Approved by project owner | `components/dashboard/ChartLegend.tsx`, `app/dev/components/page.tsx` | Small colour marker, 12px series label, accessible contrast |
| 7.19 | PerformanceChart | Approved by project owner | `components/dashboard/PerformanceChart.tsx`, `components/dashboard/PerformancePlot.tsx`, `components/dashboard/PerformanceTable.tsx`, `lib/dashboard.ts`, `app/dev/components/page.tsx` | About 280px tall, green data line, subtle gridlines, meaningful labels |
| 7.20 | QuickActionItem | Approved by project owner | `components/dashboard/QuickActionItem.tsx`, `app/dev/components/page.tsx` | 44px icon container, short label, navigation arrow |
| 7.21 | QuickActionsPanel | Approved by project owner | `components/dashboard/QuickActionsPanel.tsx`, `app/dev/components/page.tsx` | White card of quick-action items |
| 7.22 | UsageProgressBar | Approved by project owner | `components/dashboard/UsageProgressBar.tsx`, `app/dev/components/page.tsx` | 8px track, green fill, warning state, visible usage numbers |
| 7.23 | SubscriptionStatusCard | Approved by project owner | `components/dashboard/SubscriptionStatusCard.tsx`, `app/dev/components/page.tsx` | Plan name, badge, expiration info, progress bar |
| 7.24 | ActivityItem | Approved by project owner | `components/dashboard/ActivityItem.tsx`, `app/dev/components/page.tsx` | 32px icon, description, 12px timestamp |
| 7.25 | RecentActivityPanel | Approved by project owner | `components/dashboard/RecentActivityPanel.tsx`, `app/dev/components/page.tsx` | White card of activity rows |
| 7.26 | DashboardOverviewAssembly | Approved by project owner | `components/dashboard/DashboardOverview.tsx`, `app/dashboard/page.tsx`, `app/dev/components/page.tsx` | Assemble existing dashboard components only |

### After Phase 7: new pages and review fixes (RV1 to RV19)

After Phase 7 was merged (`67220d1`), the project owner added four commits on the `phase-7-vendor-dashboard` branch (`cd99b11`, `9be033d`, `38a492f`, `90da931`; about 8,300 lines in 158 files). They were not planned as numbered tasks, so they have no rows above:

- Marketplace homepage at `/` (`app/_components/Marketplace*.tsx`, `lib/marketplace.ts`). The earlier landing page moved to `/start-selling`.
- Dashboard Overview redesign: the storefront status bar with the store link, the storefront checklist and top performing products (`components/dashboard/`).
- Product management: `/dashboard/products`, `/dashboard/products/new` and `/dashboard/products/[id]/edit` (`components/products/`, `lib/products.ts`).
- Category management: `/dashboard/categories` (`components/categories/`, `lib/vendor-categories.ts`).

A review of those commits on 2026-12-14 found the problems below. Each was fixed at the project owner's request, in its own commit, and checked with the type check, lint and a production build. Everything here was fast-forwarded into `master` at the owner's request on 2026-12-14 (master = `d883c84`).

| # | Fix | Status | Commit | Files |
|---|---|---|---|---|
| RV1 | Marketplace and category dialog: page title "Dwadie: Discover Ghanaian Shops & Products"; the bag drawer rebuilt on the browser's own dialog (focus kept inside, Esc, overlay tap), like the approved Modal; category bar and location options marked with aria-pressed; Esc closes the location menu and returns focus; the hero banner pauses on hover, focus and reduced motion; no footer social links to accounts that don't exist (as in 3.30); `copyrightYear` read from `lib/footer.ts`; "How it works" links to `/start-selling#how-it-works`; the brand written Dwadie; AddCategoryDialog clears the form when closed with X or Esc | Approved by project owner | `1b46350` | `app/page.tsx`, `app/_components/MarketplaceBagDrawer.tsx`, `MarketplaceCategoryBar.tsx`, `MarketplaceFooter.tsx`, `MarketplaceHeader.tsx`, `MarketplaceHeroBanner.tsx`, `MarketplaceSellerBanner.tsx`, `MarketplaceTrustStrip.tsx`, `components/categories/AddCategoryDialog.tsx`, `lib/footer.ts`, `lib/products.ts`, `app/dev/components/CategoryManagementPreviews.tsx`, `app/dev/components/ProductManagementPreviews.tsx` |
| RV2 | Comments and grouped, named style lists restored in 24 dashboard files and `lib/dashboard.ts`, and written for the three new dashboard parts. The rendered pages were compared before and after and are identical | Approved by project owner | `feae48b` | `components/dashboard/*.tsx`, `lib/dashboard.ts` |
| RV3 | The chart's View as table / View as chart switch is back (CH7). The table is 220px tall, the same as the chart | Approved by project owner | `2238471` | `components/dashboard/PerformanceChart.tsx`, `PerformancePlot.tsx`, `PerformanceTable.tsx` |
| RV4 | "Sample data for illustration." under the chart again (DA1) | Approved by project owner | `93126fa` | `components/dashboard/PerformanceChart.tsx` |
| RV5 | The chart's daily figures add up to the cards: 2,340 store views and 5,810 product views (DA1) | Approved by project owner | `cf84e51` | `lib/dashboard.ts` |
| RV6 | Top products: the out of stock badge is grey, the in stock badge green | Approved by project owner | `4a0f683` | `components/dashboard/TopPerformingProductsPanel.tsx`, `lib/dashboard.ts` |
| RV7 | Storefront checklist: each step says "Done:" or "Not done:" to screen readers | Approved by project owner | `83aae4d` | `components/dashboard/StorefrontChecklistCard.tsx` |
| RV8 | Storefront status bar: "Copied" shows only when copying worked; otherwise "Couldn't copy" with a warning icon | Approved by project owner | `5d578a8` | `components/dashboard/StorefrontStatusBar.tsx` |
| RV9 | The copy result is announced to screen readers ("Store link copied" or "Couldn't copy the store link") | Approved by project owner | `7ac0d10` | `components/dashboard/StorefrontStatusBar.tsx` |
| RV10 | Checklist links carry hidden context ("Update store logo"), so a list of links still makes sense | Approved by project owner | `aec3de7` | `components/dashboard/StorefrontChecklistCard.tsx`, `lib/dashboard.ts` |
| RV11 | The chart shows 30 days (13 November to 12 December). From 600px wide a date shows every 4 days, counted back from the last day | Approved by project owner | `4939090` | `components/dashboard/PerformancePlot.tsx`, `lib/dashboard.ts` |
| RV12 | Product forms: the save buttons decide the status, and the Status control is gone from the add and edit forms (FX1). An archived product shows a notice, and "Save changes" keeps it archived (FX2). `ProductPublishingControl.tsx` stays for the dev preview | Approved by project owner | `4b1972f` | `components/products/AddProductFormAssembly.tsx`, `EditProductFormAssembly.tsx`, `ProductFormActions.tsx` |
| RV13 | The products pages read their category names from the categories list, so the two pages always agree ("Kente Collection" in both) | Approved by project owner | `9310b99` | `lib/products.ts`, `lib/vendor-categories.ts` |
| RV14 | Category product counts come from the sample products (1, 1, 1, 1, 2, 1, every status counted) instead of typed numbers. The category names list moved into `lib/vendor-categories.ts`, so the two data files import one way only | Approved by project owner | `d4776dc` | `lib/vendor-categories.ts`, `lib/products.ts`, `components/products/ProductCategoryFilter.tsx`, `ProductCategorySelector.tsx` |
| RV15 | The dashboard greeting follows the vendor's clock: "Good morning" from 5am, "Good afternoon" from noon, "Good evening" from 5pm. The page built on the server says "Hello", because the vendor's time is unknown there | Approved by project owner | `7479e2b` | `components/dashboard/DashboardOverview.tsx`, `components/dashboard/useTimeOfDayGreeting.ts` (new) |
| RV16 | The bag groups items by shop. Each shop has its own subtotal and an "Order from (shop) on WhatsApp" button that sends only its items to its own number (FX3). Hood Hub gets its own slug, `hood-hub` | Approved by project owner | `827beb6` | `app/_components/MarketplaceBagDrawer.tsx`, `lib/marketplace.ts` |
| RV17 | The location picker shows on phones: one line, "Shopping in All of Ghana", under the search box below 640px. Unchanged from 640px | Approved by project owner | `89c11d2` | `app/_components/MarketplaceHeader.tsx` |
| RV18 | En dashes replaced with "to" in the dev preview, code comments and this file. `AGENTS.md` is left alone, because `next dev` writes it | Approved by project owner | `8fde3c1`, `768e67d` | `app/dev/components/page.tsx`, `app/dev/components/ModalPreview.tsx`, 6 files with comments, `DEVELOPMENT_PROGRESS.md` |
| RV19 | Adjoa Beauty merged into Abena's Naturals (FX4) | Approved by project owner | `d883c84` | `lib/marketplace.ts` |

## Phase 10: Public vendor storefront

A vendor's public store page, where shoppers browse one business's products and order on WhatsApp, and a product details page. Each numbered item is a separate task. The components live in `components/storefront/` and are shown on `/dev/components` under "Phase 10: Public storefront" (from `app/dev/components/StorefrontPreviews.tsx`, SFT7). The brief spells the brand "Dwade"; it is written Dwadie (LG1). Phase 10 work happens on the `phase-10-public-storefront` branch, created from `master` at `c597f7e`; the project owner merges it.

| # | Component | Status | Files | Roadmap brief |
|---|---|---|---|---|
| 10.1 | StoreLogo | Approved by project owner | `components/storefront/StoreLogo.tsx`, `public/placeholders/store-logo.svg`, `app/dev/components/StorefrontPreviews.tsx`, `app/dev/components/page.tsx` | Vendor-owned image, 40px navbar display, fallback initials |
| 10.2 | StoreNavigationLinks | Approved by project owner | `components/storefront/StoreNavigationLinks.tsx` | 14px product and business navigation links |
| 10.3 | StoreNavbar | Approved by project owner | `components/storefront/StoreNavbar.tsx`, `components/storefront/StoreCartDialog.tsx`, `components/storefront/StoreCartProvider.tsx` | White 68px desktop and 60px mobile header |
| 10.4 | StoreCover | Approved by project owner | `components/storefront/StoreCover.tsx` | 300px desktop height, 180px mobile height, vendor-provided image |
| 10.5 | StoreProfileAvatar | Approved by project owner | `components/storefront/StoreProfileAvatar.tsx`, `components/ui/Avatar.tsx` (new `profile` size) | 88px desktop, 64px mobile, white surrounding border |
| 10.6 | StoreName | Approved by project owner | `components/storefront/StoreName.tsx` | 28 to 32px desktop heading and 24px mobile heading |
| 10.7 | StoreVerificationBadge | Approved by project owner | `components/storefront/StoreVerificationBadge.tsx` | Compact verified icon only when supported by data |
| 10.8 | StoreLocation | Approved by project owner | `components/storefront/StoreLocation.tsx` | Small location icon and 13px location text |
| 10.9 | StoreDescription | Approved by project owner | `components/storefront/StoreDescription.tsx` | 14 to 16px supporting text, maximum readable width |
| 10.10 | StoreWhatsAppButton | Approved by project owner | `components/storefront/StoreWhatsAppButton.tsx`, `components/ui/SocialPlatformIcon.tsx` (new), `components/layout/FooterSocialLinks.tsx` | Green 44 to 48px button, dark readable text and WhatsApp icon |
| 10.11 | StoreProfileHeader | Approved by project owner | `components/storefront/StoreProfileHeader.tsx` | Combine approved profile elements with mobile stacking |
| 10.12 | StoreCategoryList | Approved by project owner | `components/storefront/StoreCategoryList.tsx` | Business-specific category pills with horizontal scrolling |
| 10.13 | StoreProductSearch | Approved by project owner | `components/storefront/StoreProductSearch.tsx` | 46px search input scoped to the current business |
| 10.14 | StoreProductsGrid | Approved by project owner | `components/storefront/StoreProductsGrid.tsx` | Reuse approved ProductCard and ProductGrid |
| 10.15 | ProductMainImage | Approved by project owner | `components/storefront/ProductMainImage.tsx` | Large square image, 16px radius and responsive sizing |
| 10.16 | ProductThumbnail | Approved by project owner | `components/storefront/ProductThumbnail.tsx` | 64 by 64px image, selected green border |
| 10.17 | ProductGallery | Approved by project owner | `components/storefront/ProductGallery.tsx` | Main image and approved thumbnails, mobile horizontal navigation |
| 10.18 | ProductDetailTitle | Approved by project owner | `components/storefront/ProductDetailTitle.tsx` | 30 to 36px desktop and 24 to 28px mobile |
| 10.19 | ProductDetailPrice | Approved by project owner | `components/storefront/ProductDetailPrice.tsx` | 28px green price, original price when relevant |
| 10.20 | ProductDetailDescription | Approved by project owner | `components/storefront/ProductDetailDescription.tsx` | 15px text with 1.7 line height |
| 10.21 | VariantOption | Approved by project owner | `components/storefront/VariantOption.tsx` | 40px selectable chip, green selected border and unavailable state |
| 10.22 | VariantSelector | Approved by project owner | `components/storefront/VariantSelector.tsx` | Grouped approved option controls with clear labels |
| 10.23 | QuantityControl | Approved by project owner | `components/storefront/QuantityControl.tsx` | 44px control, minus and plus buttons and centred quantity |
| 10.24 | ProductDetailActions | Approved by project owner | `components/storefront/ProductDetailActions.tsx` | Add to cart and WhatsApp order actions |
| 10.25 | RelatedProducts | Approved by project owner | `components/storefront/RelatedProducts.tsx` | Responsive grid using approved product cards from the same business |
| 10.26 | StoreSocialLink | Approved by project owner | `components/storefront/StoreSocialLink.tsx` | 40px icon target and accessible platform label |
| 10.27 | StoreFooter | Approved by project owner | `components/storefront/StoreFooter.tsx` | Neutral background, contact details and subtle Dwadie branding |
| 10.28 | StorefrontAssembly | Approved by project owner | `components/storefront/StorefrontAssembly.tsx`, `app/[storeSlug]/layout.tsx`, `app/[storeSlug]/page.tsx`, `lib/storefront.ts` (new), `lib/types.ts`, `lib/sample-store.ts`, `app/dev/components/StorefrontPreviews.tsx`, `app/dev/components/StorefrontInteractivePreviews.tsx` (new), `app/dev/components/storefront-preview-styles.ts` (new) | Compose approved storefront components |
| 10.29 | ProductDetailsAssembly | Approved by project owner | `components/storefront/ProductDetailsAssembly.tsx`, `app/[storeSlug]/products/[productSlug]/page.tsx` | Compose approved product details components |

## Phase 11: Cart and WhatsApp ordering

The shopper's cart for one business and sending the order to that business on WhatsApp. Each numbered item is a separate task. The WhatsApp utility functions (11.17, 11.18) are reviewed separately from the interface. Opening WhatsApp does not mean the customer has submitted or completed an order. Phase 11 work happens on the `phase-11-cart-whatsapp-ordering` branch, created from `master` at `e40b52e`; the project owner merges it.

| # | Component | Status | Files | Roadmap brief |
|---|---|---|---|---|
| 11.1 | CartTypes | Approved by project owner | `lib/types.ts` | Define cart item and business-specific cart types independently |
| 11.2 | CartState | Approved by project owner | `lib/cart.ts` (new), `lib/cart-store.ts` (new), `components/cart/useCart.ts` (new) | Implement approved state approach and explain every action |
| 11.3 | AddToCartBehavior | Approved by project owner | `lib/cart.ts` (`addItem`), `components/storefront/ProductDetailActions.tsx`, `components/storefront/StorefrontAssembly.tsx`, `components/storefront/ProductDetailsAssembly.tsx`, `lib/storefront.ts` | Add or increase quantity without mixing vendor carts |
| 11.4 | CartThumbnail | Approved by project owner | `components/cart/CartThumbnail.tsx` | 80px desktop and 64px mobile product image, 8px radius |
| 11.5 | CartItemInformation | Approved by project owner | `components/cart/CartItemInformation.tsx`, `lib/storefront.ts` (`cartOptionText`) | Product name, variant and unit price, compact text hierarchy |
| 11.6 | CartQuantityControl | Approved by project owner | `components/cart/CartQuantityControl.tsx` | Approved quantity control connected to cart state |
| 11.7 | CartRemoveButton | Approved by project owner | `components/cart/CartRemoveButton.tsx` | 36 to 44px icon target, muted default colour and red hover |
| 11.8 | CartItemSubtotal | Approved by project owner | `components/cart/CartItemSubtotal.tsx` | 16px semibold formatted amount |
| 11.9 | CartItem | Approved by project owner | `components/cart/CartItem.tsx` | White row combining approved cart components |
| 11.10 | CartItemList | Approved by project owner | `components/cart/CartItemList.tsx` | Vertical list with consistent spacing and business identification |
| 11.11 | CartSummaryRow | Approved by project owner | `components/cart/CartSummaryRow.tsx` | Left label, right-aligned amount and 14px typography |
| 11.12 | CartTotal | Approved by project owner | `components/cart/CartTotal.tsx` | 24px semibold total with top divider |
| 11.13 | CartSummary | Approved by project owner | `components/cart/CartSummary.tsx` | White bordered card, 24px padding, actual calculated values |
| 11.14 | CustomerNameField | Approved by project owner | `components/cart/CustomerNameField.tsx` | Optional labelled 48px input |
| 11.15 | DeliveryAreaField | Approved by project owner | `components/cart/DeliveryAreaField.tsx` | Optional 48px location input with clear guidance |
| 11.16 | CustomerNotes | Approved by project owner | `components/cart/CustomerNotes.tsx` | Optional 100px textarea |
| 11.17 | WhatsAppMessageBuilder | Approved by project owner | `lib/whatsapp.ts` (new, `buildOrderMessage`) | Independently implemented utility function with detailed string-formatting explanation |
| 11.18 | WhatsAppURLBuilder | Approved by project owner | `lib/whatsapp.ts` (`formatWhatsAppNumber`, `buildWhatsAppUrl`), `components/storefront/StoreProfileHeader.tsx`, `components/storefront/StoreFooter.tsx`, `components/storefront/StoreWhatsAppButton.tsx` | Independent phone formatting and message URL encoding function |
| 11.19 | WhatsAppCheckoutButton | Approved by project owner | `components/cart/WhatsAppCheckoutButton.tsx` | 52px green button, dark text and WhatsApp icon |
| 11.20 | CheckoutDisclaimer | Approved by project owner | `components/cart/CheckoutDisclaimer.tsx` | 13px muted explanation that payment and delivery are arranged with the vendor |
| 11.21 | CartPersistence | Approved by project owner | `lib/cart-storage.ts` (new), `lib/cart-store.ts`, `components/cart/useCart.ts` (`useCartRestored`) | Independently implement storage and hydration-safe restoration |
| 11.22 | EmptyCart | Approved by project owner | `components/cart/EmptyCart.tsx` | Shopping bag icon, 24px heading and Continue shopping action |
| 11.23 | CartPageAssembly | Approved by project owner | `components/cart/CartPageAssembly.tsx`, `app/[storeSlug]/cart/page.tsx` (new), `components/storefront/StoreNavbar.tsx`, removed: `components/storefront/StoreCartProvider.tsx`, `StoreCartDialog.tsx`, `app/[storeSlug]/layout.tsx`, `app/dev/components/CartPreviews.tsx` (new), `app/dev/components/page.tsx`, `app/dev/components/StorefrontPreviews.tsx`, `app/dev/components/StorefrontInteractivePreviews.tsx` | Combine approved components into responsive cart layout |

## Phase 12: Storefront settings

The vendor's settings in the dashboard: the store's details, branding, social links and contact, and their own account and password. Each numbered item is a separate task. Phase 12 work happens on the `phase-12-storefront-settings` branch, created from `master` at `3033ef2`; the project owner merges it.

| # | Component | Status | Files | Roadmap brief |
|---|---|---|---|---|
| 12.1 | SettingsHeader | Approved by project owner | `components/settings/SettingsHeader.tsx`, `components/settings/SettingsPageLayout.tsx`, `app/dashboard/settings/page.tsx`, `app/dashboard/settings/branding/page.tsx`, `app/dashboard/settings/social/page.tsx`, `app/dashboard/settings/account/page.tsx` (all new) | 28px page heading and 14px supporting text |
| 12.2 | SettingsTab | Approved by project owner | `components/settings/SettingsTab.tsx` | 44px tab with green active underline |
| 12.3 | SettingsNavigation | Approved by project owner | `components/settings/SettingsNavigation.tsx`, `lib/settings.ts` (new, `settingsTabs`) | Horizontal tabs with mobile scrolling |
| 12.4 | SettingsSection | Approved by project owner | `components/settings/SettingsSection.tsx` | White 12px radius panel, 24px padding and 18px heading |
| 12.5 | BusinessProfileEditor | Approved by project owner | `components/settings/BusinessProfileEditor.tsx`, `components/settings/BusinessSettingsForm.tsx`, `lib/settings.ts` (`checkBusinessSettings`) | Reuse approved business information fields |
| 12.6 | LogoEditor | Approved by project owner | `components/settings/LogoEditor.tsx`, `components/settings/UnsavedPictureNote.tsx`, `components/onboarding/ImageUpload.tsx` (Replace button) | Current logo, replace control and remove option |
| 12.7 | CoverEditor | Approved by project owner | `components/settings/CoverEditor.tsx`, `components/settings/BrandingSettingsForm.tsx` | Current cover image and replacement preview |
| 12.8 | ColorSwatch | Approved by project owner | `components/settings/ColorSwatch.tsx` | 36px square rounded swatch with selected border |
| 12.9 | AccentColorSelector | Approved by project owner | `components/settings/AccentColorSelector.tsx`, `lib/settings.ts` (`accentSwatches`, `checkAccentColor`) | Approved swatches and optional validated HEX input |
| 12.10 | StorePreview | Approved by project owner | `components/settings/StorePreview.tsx` | Read-only storefront preview in bordered container |
| 12.11 | SocialPlatformField | Approved by project owner | `components/settings/SocialPlatformField.tsx` | 48px URL input, platform icon and label |
| 12.12 | SocialLinksEditor | Approved by project owner | `components/settings/SocialLinksEditor.tsx`, `components/settings/SocialSettingsForm.tsx`, `lib/settings.ts` (`checkSocialUrl`, `tidySocialUrl`) | Approved individual social URL fields |
| 12.13 | BusinessContactEditor | Approved by project owner | `components/settings/BusinessContactEditor.tsx` | Approved WhatsApp, phone and location fields |
| 12.14 | AccountProfileEditor | Approved by project owner | `components/settings/AccountProfileEditor.tsx`, `components/settings/AccountSettingsForm.tsx`, `lib/settings.ts` (`checkAccountSettings`) | Name, email and approved personal-information inputs |
| 12.15 | ChangePasswordForm | Approved by project owner | `components/settings/ChangePasswordForm.tsx`, `lib/settings.ts` (`checkPasswordIsNew`) | Existing approved password fields and validation |
| 12.16 | SaveSettingsActions | Approved by project owner | `components/settings/SaveSettingsActions.tsx`, `components/settings/useSettingsForm.ts`, `lib/dashboard.ts` (links), `app/dev/components/SettingsPreviews.tsx` (new), `app/dev/components/page.tsx` | Right-aligned cancel and save controls, mobile full-width action |

## Phase 13: Subscriptions

The vendor's subscription in the dashboard: their current plan, what their store uses of it, the plans to compare and change to, and their past payments. Each numbered item is a separate task. Phase 13 work happens on the `phase-13-subscriptions` branch, created from `master` at `6c71206`; the project owner merges it.

| # | Component | Status | Files | Roadmap brief |
|---|---|---|---|---|
| 13.1 | CurrentPlanHeading | Approved by project owner | `components/subscription/CurrentPlanHeading.tsx` | Plan name, 24px heading and status badge |
| 13.2 | SubscriptionDateItem | Approved by project owner | `components/subscription/SubscriptionDateItem.tsx`, `lib/subscription.ts` (new, `formatLongDate`) | 13px label and 15px readable date |
| 13.3 | CurrentPlanCard | Approved by project owner | `components/subscription/CurrentPlanCard.tsx` | White panel with plan details, expiry and management action |
| 13.4 | UsageMetric | Approved by project owner | `components/subscription/UsageMetric.tsx` | Label, current usage, capacity and approved progress bar |
| 13.5 | SubscriptionUsagePanel | Approved by project owner | `components/subscription/SubscriptionUsagePanel.tsx`, `lib/subscription.ts` (`sampleUsage`) | Group approved usage metrics with clear limits |
| 13.6 | BillingPeriodToggle | Approved by project owner | `components/subscription/BillingPeriodToggle.tsx` | Compact segmented monthly and yearly selector, if offered |
| 13.7 | PlanFeatureItem | Approved by project owner | `components/subscription/PlanFeatureItem.tsx` | Green check icon and 14px feature label |
| 13.8 | PlanComparisonCard | Approved by project owner | `components/subscription/PlanComparisonCard.tsx`, `lib/subscription.ts` (`subscriptionPlans`, `planChange`) | Approved pricing card adapted for vendor subscription management |
| 13.9 | PlanComparisonGrid | Approved by project owner | `components/subscription/PlanComparisonGrid.tsx` | Responsive comparison layout |
| 13.10 | UpgradeDialog | Approved by project owner | `components/subscription/UpgradeDialog.tsx`, `components/subscription/SubscriptionPageAssembly.tsx`, `app/dashboard/subscription/page.tsx` (new) | Selected plan, price, billing period and mock confirmation |
| 13.11 | BillingHistoryRow | Approved by project owner | `components/subscription/BillingHistoryRow.tsx`, `lib/subscription.ts` (`sampleBillingHistory`) | Date, amount, transaction reference and status |
| 13.12 | BillingHistoryTable | Approved by project owner | `components/subscription/BillingHistoryTable.tsx`, `app/dev/components/SubscriptionPreviews.tsx` (new), `app/dev/components/page.tsx` | White bordered table with responsive presentation |

## Phase 14: Analytics

The vendor's analytics in the dashboard: storefront views, product views and WhatsApp checkout attempts over a chosen period, the most viewed products, where visitors came from, and what the WhatsApp figure means. Each numbered item is a separate task. Phase 14 work happens on the `phase-14-analytics` branch, created from `master` at `21fc4ee`; the project owner merges it.

| # | Component | Status | Files | Roadmap brief |
|---|---|---|---|---|
| 14.1 | AnalyticsHeading | Approved by project owner | `components/analytics/AnalyticsHeading.tsx` | 28px heading and concise analytics description |
| 14.2 | AnalyticsDateRange | Approved by project owner | `components/analytics/AnalyticsDateRange.tsx`, `lib/analytics.ts` (new, `rangeDatesText`) | 40px range selector with clearly labeled dates |
| 14.3 | StoreViewsMetric | Approved by project owner | `components/analytics/StoreViewsMetric.tsx` | Approved statistic card labeled Storefront views |
| 14.4 | ProductViewsMetric | Approved by project owner | `components/analytics/ProductViewsMetric.tsx` | Approved statistic card labeled Product views |
| 14.5 | WhatsAppClicksMetric | Approved by project owner | `components/analytics/WhatsAppClicksMetric.tsx` | Approved statistic card labeled WhatsApp checkout attempts |
| 14.6 | AnalyticsTrendChart | Approved by project owner | `components/analytics/AnalyticsTrendChart.tsx`, `components/analytics/AnalyticsTrendPlot.tsx`, `components/analytics/AnalyticsTrendTable.tsx`, `lib/analytics.ts` (`analyticsPoints`, `analyticsGreen`) | Editable date-series display, green line and visible axis labels |
| 14.7 | PopularProductRow | Approved by project owner | `components/analytics/PopularProductRow.tsx` | 40px thumbnail, product name, views and clicks |
| 14.8 | PopularProductsTable | Approved by project owner | `components/analytics/PopularProductsTable.tsx`, `lib/analytics.ts` (`popularProducts`) | Approved rows and consistent numeric alignment |
| 14.9 | TrafficSourceItem | Approved by project owner | `components/analytics/TrafficSourceItem.tsx` | Source label, percentage and proportional bar |
| 14.10 | TrafficSourcesPanel | Approved by project owner | `components/analytics/TrafficSourcesPanel.tsx`, `lib/analytics.ts` (`trafficSources`) | White card containing supported source information |
| 14.11 | AnalyticsDisclaimer | Approved by project owner | `components/analytics/AnalyticsDisclaimer.tsx` | Explanation distinguishing purchase intent from completed sales |
| 14.12 | AnalyticsAssembly | Approved by project owner | `components/analytics/AnalyticsAssembly.tsx`, `app/dashboard/analytics/page.tsx` (new), `app/dev/components/AnalyticsPreviews.tsx` (new), `app/dev/components/page.tsx` | Combine approved analytics components |

## Phase 15: Super admin

The platform administrators' workspace, designed apart from the vendor dashboard so it is recognisable at once: a forest green sidebar with white labels and a lighter green active row, a cream content background, white main cards, and red for administrative danger controls. Each numbered item is a separate task. No frontend-only role check stands in for real platform security. Phase 15 work happens on the `phase-15-super-admin` branch, created from `master` at `0959e0a`; the project owner merges it.

| # | Component | Status | Files | Roadmap brief |
|---|---|---|---|---|
| 15.1 | AdminBrand | Approved by project owner | `components/admin/AdminBrand.tsx`, `components/layout/Logo.tsx` (`href`, `linkLabel`) | White Dwadie wordmark and small Admin workspace label |
| 15.2 | AdminNavigationItem | Approved by project owner | `components/admin/AdminNavigationItem.tsx`, `app/globals.css` (`cream`, `primary-light`) | 44px navigation row, white icon and label, distinct active state |
| 15.3 | AdminSidebar | Approved by project owner | `components/admin/AdminSidebar.tsx`, `components/admin/AdminSidebarContent.tsx`, `lib/admin.ts` (new, `adminPages`) | 248px forest-green sidebar |
| 15.4 | AdminProfileMenu | Approved by project owner | `components/admin/AdminProfileMenu.tsx` | 40px avatar, administrator name and account actions |
| 15.5 | AdminHeader | Approved by project owner | `components/admin/AdminHeader.tsx` | White 68px header and approved profile controls |
| 15.6 | AdminLayout | Approved by project owner | `components/admin/AdminLayout.tsx`, `components/dashboard/MobileSidebarDrawer.tsx` (`label`, `tone`), `app/admin/layout.tsx` (new) | Separate responsive shell from vendor layout |
| 15.7 | PlatformMetricCard | Approved by project owner | `components/admin/PlatformMetricCard.tsx` | 30px metric value, 13px label, white surface and compact icon |
| 15.8 | PlatformMetricsGrid | Approved by project owner | `components/admin/PlatformMetricsGrid.tsx`, `lib/admin.ts` (`platformMetrics`), `app/admin/page.tsx` (new) | Registered businesses, active subscriptions and platform revenue metrics |
| 15.9 | AdminBusinessSearch | Approved by project owner | `components/admin/AdminBusinessSearch.tsx`, `components/admin/useAddressSearch.ts` | 44px search input and clear control |
| 15.10 | AdminBusinessFilters | Approved by project owner | `components/admin/AdminBusinessFilters.tsx` | Category, business status and subscription filters |
| 15.11 | AdminBusinessRow | Approved by project owner | `components/admin/AdminBusinessRow.tsx`, `components/admin/adminTableStyles.ts` | Business avatar, name, owner, subscription, status and date |
| 15.12 | AdminBusinessTable | Approved by project owner | `components/admin/AdminBusinessTable.tsx`, `components/admin/AdminTableFooter.tsx`, `components/admin/AdminBusinessDirectory.tsx`, `app/admin/businesses/page.tsx` (new) | White bordered table with pagination |
| 15.13 | BusinessDetailsHeader | Approved by project owner | `components/admin/BusinessDetailsHeader.tsx`, `lib/sample-store.ts` (`sampleDomain` exported) | Business identity, status and public storefront link |
| 15.14 | BusinessDetailsPanel | Approved by project owner | `components/admin/BusinessDetailsPanel.tsx`, `components/admin/adminPanelStyles.ts` | Grouped business profile information |
| 15.15 | BusinessSubscriptionPanel | Approved by project owner | `components/admin/BusinessSubscriptionPanel.tsx` | Plan, expiry date, usage and subscription status |
| 15.16 | AdminBusinessActions | Approved by project owner | `components/admin/AdminBusinessActions.tsx`, `components/admin/BusinessDetailsAssembly.tsx`, `app/admin/businesses/[id]/page.tsx` (new) | Approved view, suspend and restore actions |
| 15.17 | SuspendBusinessDialog | Approved by project owner | `components/admin/SuspendBusinessDialog.tsx` | Clear reason input, warning and destructive confirmation |
| 15.18 | UserTableRow | Approved by project owner | `components/admin/UserTableRow.tsx` | Avatar, name, email, associated business and status |
| 15.19 | UserManagementTable | Approved by project owner | `components/admin/UserManagementTable.tsx`, `app/admin/users/page.tsx` (new) | Searchable and paginated user interface |
| 15.20 | PlanManagementCard | Approved by project owner | `components/admin/PlanManagementCard.tsx`, `components/admin/PlanManagementAssembly.tsx`, `app/admin/plans/page.tsx` (new) | Plan name, price, feature limits and actions |
| 15.21 | PlanNameField | Approved by project owner | `components/admin/PlanNameField.tsx` | Labeled 48px input |
| 15.22 | PlanPriceField | Approved by project owner | `components/admin/PlanPriceField.tsx` | Currency input with validation |
| 15.23 | PlanDurationField | Approved by project owner | `components/admin/PlanDurationField.tsx`, `components/subscription/BillingPeriodToggle.tsx` (`showYearlyOffer`) | Approved billing-period selector |
| 15.24 | PlanLimitField | Approved by project owner | `components/admin/PlanLimitField.tsx` | Numeric feature-limit control |
| 15.25 | PlanFeatureToggle | Approved by project owner | `components/admin/PlanFeatureToggle.tsx` | Approved switch with explanatory label |
| 15.26 | CreatePlanForm | Approved by project owner | `components/admin/CreatePlanForm.tsx`, `components/admin/PlanFormDialog.tsx` | Combine approved subscription-plan fields |
| 15.27 | EditPlanForm | Approved by project owner | `components/admin/EditPlanForm.tsx` | Populate approved fields with existing mock data |
| 15.28 | AdminSubscriptionRow | Approved by project owner | `components/admin/AdminSubscriptionRow.tsx` | Business, plan, start date, expiry and status |
| 15.29 | AdminSubscriptionTable | Approved by project owner | `components/admin/AdminSubscriptionTable.tsx`, `app/admin/subscriptions/page.tsx` (new) | Responsive table with approved filters |
| 15.30 | PlatformSettingsPanel | Approved by project owner | `components/admin/PlatformSettingsPanel.tsx`, `app/admin/settings/page.tsx` (new), `app/dev/components/AdminPreviews.tsx` (new), `app/dev/components/page.tsx` | Grouped approved settings controls |

## Phase 16: Vendor websites

Each vendor's store page grows into a complete website of its own: a marketing homepage, a shop, category, search and wishlist pages, the existing product, cart and WhatsApp checkout, About, Contact, FAQ and policy pages, with the store's own header, footer and colours. Dwadie stays in the background. The existing marketplace is not rebuilt and unrelated pages are not redesigned. Each numbered item is a separate task: it is specified, approved, built, explained and reviewed before the next one starts. Phase 16 work happens on the `phase-16-vendor-websites` branch, created from `master` at `74aef6c`; the project owner merges it.

| # | Component | Status | Files | Roadmap brief |
|---|---|---|---|---|
| 16.1 | Store website content | Approved by project owner | `lib/store-website.ts` (new), `lib/types.ts` (`StoreWebsite` and its parts) | Tagline, announcement, homepage content, story, contact details, FAQ and policies as sample data |
| 16.2 | Address helpers | Approved by project owner | `lib/store-website.ts` (address helpers and `destinationHref`) | One place that turns a website page into its address |
| 16.3 | Business types and styles | Approved by project owner | `lib/store-business-types.ts` (new), `lib/types.ts` (`StoreBusinessType`, `StoreLayoutStyle`, `StoreWebsite.businessType`), `lib/store-website.ts` (`businessType`) | The nine business types and each one's hero, photo shape and column choices |
| 16.4 | Store colours and checks | Under code review | `lib/store-colours.ts` (new), `lib/types.ts` (`StoreBrandColours`, `StoreWebsite.brandColours`), `lib/settings.ts` (`relativeLuminance` exported), `lib/store-website.ts` (Ama's colours) | Primary and accent colours, their readability checks and the fallback to Dwadie's colours |
| 16.5 | Store theme tokens | Under code review | `app/globals.css` (store tokens, `on-whatsapp`), `components/store-website/StoreTheme.tsx` (new), `components/storefront/StoreWhatsAppButton.tsx`, `components/cart/WhatsAppCheckoutButton.tsx` | `store-primary` and `store-accent` tokens and a wrapper that sets them per store |
| 16.6 | Store layout and text styles | Under code review | `components/store-website/StoreContainer.tsx`, `components/store-website/storeWebsiteStyles.ts` (new) | 1320px container, section spacing and shared heading styles |
| 16.7 | Announcement bar | Under code review | `components/store-website/StoreAnnouncementBar.tsx` (new) | Thin bar above the header with the store's message |
| 16.8 | Main navigation | Under code review | `components/store-website/StoreMainNavigation.tsx` (new), `lib/store-website.ts` (menu links) | Links to Home, Shop, categories, About and Contact |
| 16.9 | Header icons | Under code review | `components/store-website/StoreHeaderIcons.tsx` (new) | Search, wishlist and cart, with counts |
| 16.10 | Phone menu | Under code review | `components/store-website/StorePhoneMenu.tsx` (new) | The navigation in a drawer on small screens |
| 16.11 | Site header | Under code review | `components/store-website/StoreSiteHeader.tsx` (new) | Store logo or name, navigation and icons |
| 16.12 | Site footer | Under code review | `components/store-website/StoreSiteFooter.tsx` (new), `lib/store-website.ts` (`dwadieMarketplaceLink`) | Store links, policies, contact, social links, a small marketplace link and "Powered by Dwadie" |
| 16.13 | Shared frame | Under code review | `app/[storeSlug]/layout.tsx` (new) | One layout giving every store page the header and footer |
| 16.14 | Hero | Under code review | `components/store-website/StoreHero.tsx` (new) | Large opening section with photo, heading and button |
| 16.15 | Promotion banner | Under code review | `components/store-website/StorePromotionBanner.tsx` (new) | One promotion with photo and button |
| 16.16 | Highlights strip | Under code review | `components/store-website/StoreHighlights.tsx` (new) | Short reasons to buy, each with an icon |
| 16.17 | Featured categories | Under code review | `components/store-website/StoreFeaturedCategories.tsx`, `StoreSectionHeader.tsx` (new), `lib/store-catalog.ts` (new) | Category tiles leading to category pages |
| 16.18 | Featured products | Under code review | `components/store-website/StoreFeaturedProducts.tsx`, `StoreProductGrid.tsx`, `StoreProductCard.tsx` (new) | A row of chosen products |
| 16.19 | Story preview | Under code review | `components/store-website/StoreStoryPreview.tsx` (new) | The first part of the store's story, leading to About |
| 16.20 | Homepage assembly | Under code review | `app/[storeSlug]/page.tsx` | Combine the homepage sections at `/<store>` |
| 16.21 | Shop toolbar | Under code review | `components/store-website/StoreShopToolbar.tsx`, `StoreProductListing.tsx` (new), `lib/store-listing.ts` (new) | Product count and sorting |
| 16.22 | Shop page | Under code review | `app/[storeSlug]/shop/page.tsx` (new), `components/store-website/StoreCategoryLinks.tsx` (new) | Every product at `/<store>/shop` |
| 16.23 | Category page | Under code review | `app/[storeSlug]/collections/[categorySlug]/page.tsx` (new) | One category at `/<store>/collections/<category>` |
| 16.24 | Search page | Under code review | `app/[storeSlug]/search/page.tsx` (new), `components/store-website/StoreSearchResults.tsx` (new) | Search the store's products at `/<store>/search` |
| 16.25 | Product breadcrumbs | Under code review | `app/[storeSlug]/products/[productSlug]/page.tsx`, `components/storefront/ProductDetailsAssembly.tsx` | Home, category and product trail on product pages |
| 16.26 | Wishlist state | Under code review | `lib/wishlist.ts`, `lib/wishlist-store.ts`, `components/store-website/useWishlist.ts` (all new) | Saved products per store in browser storage |
| 16.27 | Wishlist heart button | Under code review | `components/store-website/StoreWishlistButton.tsx` (new) | Save and unsave a product |
| 16.28 | Wishlist page | Under code review | `app/[storeSlug]/wishlist/page.tsx`, `components/store-website/StoreWishlistView.tsx` (new) | Saved products at `/<store>/wishlist` |
| 16.29 | Page title band | Under code review | `components/store-website/StorePageTitle.tsx` (new) | Shared heading area for information pages |
| 16.30 | About page | Under code review | `app/[storeSlug]/about/page.tsx` (new) | The store's story and values |
| 16.31 | Contact page | Under code review | `app/[storeSlug]/contact/page.tsx` (new) | Email, area, hours and a WhatsApp button |
| 16.32 | FAQ page | Under code review | `app/[storeSlug]/faq/page.tsx` (new) | The store's questions and answers |
| 16.33 | Policy pages | Under code review | `app/[storeSlug]/policies/[policyKey]/page.tsx` (new) | Delivery, returns, payment and privacy |
| 16.34 | Product and cart pages in the frame | Under code review | `components/storefront/ProductDetailsAssembly.tsx`, `components/cart/CartPageAssembly.tsx`, `app/[storeSlug]/cart/page.tsx` | The existing pages inside the new header and footer |
| 16.35 | Sample stores for every business | Under code review | `lib/sample-stores.ts` (new), `lib/storefront.ts` (`sampleStorefronts`, `storefrontCategoryDetails`), `lib/types.ts` (`VendorCategory.marketplaceCategory`) | The other marketplace businesses get store data and dashboard products |
| 16.36 | Default website content | Under code review | `lib/store-website.ts` (`websiteFor`, `defaultStoreWebsite`), `lib/store-business-types.ts` (`businessTypeForCategory`) | A website built from store data when a store has written none |
| 16.37 | Marketplace reads store data | Under code review | `lib/marketplace-listings.ts` (new), `lib/marketplace.ts`, `lib/types.ts` (`HomeProduct`, `HomeBusiness`), `app/page.tsx`, `app/_components/MarketplaceClient.tsx`, `app/marketplace/page.tsx` | Both marketplace pages, categories and search built from stores' published products |
| 16.38 | Business cards lead to websites | Under code review | `app/_components/MarketplaceBusinessCard.tsx` | Card, business name and "Visit store" open the vendor's website |
| 16.39 | Marketplace product page | Under code review | `app/marketplace/[storeSlug]/[productSlug]/page.tsx` (new), `components/marketplace/MarketplaceTopBar.tsx`, `MarketplaceSoldBy.tsx` (new) | Dwadie-branded product details at `/marketplace/<store>/<product>` with a "Sold by" panel |
| 16.40 | Product cards lead to it | Under code review | `app/_components/MarketplaceProductCard.tsx` | Product name and photo open the marketplace product page; the vendor's name opens its website |
| 16.41 | Dashboard "View storefront" | Under code review | `lib/dashboard.ts` (`storeUrl`), `components/dashboard/ViewStorefrontButton.tsx` (comment) | Opens the vendor's website in this app |
| 16.42 | Warm look and serif headings | Under code review | `app/globals.css` (heading font in a plain `@theme` block, `store-band`), `app/[storeSlug]/layout.tsx` (Fraunces), `components/store-website/StoreTheme.tsx`, `components/store-website/storeWebsiteStyles.ts`, `components/store-website/StorePageTitle.tsx`, `app/[storeSlug]/about/page.tsx` | Cream page, deeper cream bands, Fraunces for every heading inside a store website |
| 16.43 | Accent as a text colour | Under code review | `lib/store-colours.ts`, `app/globals.css`, `lib/store-website.ts` (Ama's ochre) | The accent becomes a text colour checked at 4.5 to 1 on white, cream and the band |
| 16.44 | Announcement bar | Under code review | `components/store-website/StoreAnnouncementBar.tsx`, `app/[storeSlug]/layout.tsx`, `lib/store-website.ts` (default announcement) | The store's colour, the message on the left and "Order on WhatsApp" on the right |
| 16.45 | Header | Under code review | `components/store-website/StoreWordmark.tsx` (new), `components/store-website/StoreSiteHeader.tsx` | Cream header with the store's name in the serif font |
| 16.46 | Hero | Under code review | `components/store-website/StoreHero.tsx`, `components/store-website/storeWebsiteStyles.ts` (white buttons), `lib/types.ts` (`secondaryAction`), `app/[storeSlug]/page.tsx` | The store's colour fading into the photo, two buttons |
| 16.47 | Highlights strip | Under code review | `components/store-website/StoreHighlights.tsx`, `lib/types.ts` (`StoreHighlight.text` removed), `lib/store-website.ts` | One slim strip of icons and short titles |
| 16.48 | Collections | Under code review | `components/store-website/StoreFeaturedCategories.tsx` | Wide photo tiles with the name on the photo |
| 16.49 | Product card | Under code review | `components/store-website/StoreProductCard.tsx`, `components/marketplace/ProductPrice.tsx` (`priceColour`), `components/marketplace/AddToCartButton.tsx` (`showIcon`) | Serif name, price in the accent, "Add to cart" without the icon |
| 16.50 | Promotion | Under code review | `components/store-website/StorePromotionBanner.tsx`, `lib/types.ts` (`StorePromotion.text` optional) | A full width photo with the words on the right |
| 16.51 | Story preview | Under code review | `components/store-website/StoreStoryPreview.tsx` | Photo left, serif heading, "Read our story" link |
| 16.52 | WhatsApp help bar | Under code review | `components/store-website/StoreWhatsAppHelp.tsx` (new), `app/[storeSlug]/page.tsx` | "Need help choosing something? Chat with us on WhatsApp" |
| 16.53 | Footer | Under code review | `components/store-website/StoreSiteFooter.tsx` | The store's colour with white text, "Powered by Dwadie" and the marketplace link |
| 16.54 | Tighter spacing | Under code review | `components/store-website/storeWebsiteStyles.ts` | Sections 48px apart on phones, 64px from 1024px |
| 16.55 | Bolga Weavers' website | Under code review | `lib/store-website.ts` (`bolgaWeaversWebsite`) | The mockup's store as written content |
| 16.56 | Product columns and the heart | Under code review | `components/store-website/StoreProductGrid.tsx`, `components/store-website/StoreFeaturedProducts.tsx`, `components/store-website/StoreProductCard.tsx`, `lib/store-business-types.ts`, `lib/types.ts` (`desktopColumns` removed), `lib/store-website.ts` | 2, 3, 4 and 5 columns; the heart back inside the photo |

## Phase 17: Finishing the frontend

Requested by the project owner (2026-12-26): fix the five bugs found in a full check of the site, then finish the frontend before the backend starts. Work happens on `claude/vigilant-darwin-tit0ik`.

| # | Task | Status | Files | Notes |
|---|---|---|---|---|
| 17.1 | Store link copying | Implemented | `components/dashboard/useCopyStoreLink.ts`, `ShareStoreLinkItem.tsx`, `quickActionStyles.ts` (new), `StorefrontStatusBar.tsx`, `QuickActionsPanel.tsx`, `QuickActionItem.tsx`, `lib/dashboard.ts` | "Copy link" copied an address that didn't exist. It now copies the store's page on the address the site is open at. "Share store link" copies too, instead of opening a missing page |
| 17.2 | One cart everywhere | Implemented | `components/cart/useCart.ts` (`useAllCarts`), `components/cart/AllCartsView.tsx`, `app/cart/page.tsx` (new), `app/_components/Marketplace*.tsx`, `components/marketplace/MarketplaceView.tsx`, `lib/storefront.ts`, `lib/marketplace-listings.ts`, `lib/marketplace.ts`, `lib/types.ts` | The homepage bag, `/marketplace` and the stores share the saved carts, still one per store with one order each. A product with options opens its page, so an order always names the size (as SV9). Replaces the separate bag (VSD15, CA6) and the count-only cart (MA8) |
| 17.3 | Store names that can't be used | Implemented | `lib/onboarding.ts` | Onboarding refuses every page of the site, names kept for later and every sample store |
| 17.4 | Missing pages and links | Implemented | `lib/site-pages.ts`, `components/layout/InformationPage.tsx`, `app/{about,contact,help,terms,privacy,cookies}/page.tsx` (new), `lib/footer.ts`, `MobileBottomNavigation.tsx`, `CustomerAccountButton.tsx` | Six information pages. Businesses leads to the homepage's shops; the account links lead to the one sign in and sign up |
| 17.5 | Categories page on phones | Implemented | `components/categories/CategoryTable.tsx` | The page was wider than the screen because of a hidden heading |
| 17.6 | Sign in opens the dashboard | Implemented | `components/auth/LoginForm.tsx` | It opened the marketplace |
| 17.7 | Commas in prices | Implemented | `lib/format-price.ts` | GH₵1,290 |
| 17.8 | Not found and error pages | Implemented | `app/not-found.tsx`, `app/error.tsx` (new) | In Dwadie's look, with ways back |
| 17.9 | Notifications list | Implemented | `components/dashboard/NotificationButton.tsx`, `NotificationList.tsx`, `activityIcons.tsx` (new), `ActivityItem.tsx`, `RecentActivityPanel.tsx` | The bell opens a panel and marks them as read until a reload. Sample data |
| 17.10 | Website editor and saving | Implemented | `lib/website-editor.ts`, `website-storage.ts`, `website-store.ts`, `website-picture.ts`, `components/website-editor/`, `components/store-website/useStoreWebsite.ts`, `StoreWebsiteFrame.tsx`, `Store{Home,About,Contact,Faq,Policy}View.tsx` (new), `useSettingsForm.ts`, `SaveSettingsActions.tsx`, the store pages | "Storefront" and "Customize storefront" now open `/dashboard/website` (replaces ST2). Edits are kept in this browser (`dwadie-websites`) and show on the store's pages, also in a tab already open. Until the backend exists nobody else sees them, and the editor says so. A saved website of the wrong shape is ignored |
| 17.11 | Homepage tab | Implemented | `HomepageForm.tsx`, `HeroEditor.tsx`, `HighlightsEditor.tsx`, `FeaturedPicker.tsx`, `PromotionEditor.tsx`, `app/dashboard/website/page.tsx` | Announcement, tagline, opening section, reasons to buy, featured collections and products, promotion. Buttons choose from the store's own pages |
| 17.12 | Our story tab | Implemented | `StoryForm.tsx`, `app/dashboard/website/story/page.tsx` | |
| 17.13 | Contact tab | Implemented | `ContactForm.tsx`, `app/dashboard/website/contact/page.tsx` | The WhatsApp number stays in Settings |
| 17.14 | Questions tab | Implemented | `QuestionsForm.tsx`, `app/dashboard/website/questions/page.tsx` | |
| 17.15 | Policies tab | Implemented | `PoliciesForm.tsx`, `app/dashboard/website/policies/page.tsx` | The four titles are fixed. A policy whose words change is dated the day it is saved |
| 17.16 | Website colours | Implemented | `BrandingSettingsForm.tsx`, `AccentColorSelector.tsx`, `StorePreview.tsx`, `lib/store-colours.ts`, `lib/settings.ts` | The Branding tab's one accent colour became the website's main and detail colours, and they show on the store (replaces ST3; joins VSD1). Checked with the website's stricter readability rule, so burnt orange is no longer offered |
| 17.17 | One list of plans | Implemented | `lib/pricing.ts`, `subscription.ts`, `dashboard.ts`, `admin.ts`, `types.ts`, `SubscriptionStatusCard.tsx` | The pricing page's plans are the only ones, as the project owner chose. The vendor's Subscription page, the overview's plan card and the admin pages read them, so a price is changed in one place. Nothing shown changed: the copies matched |
| 17.18 | Logo and cover shown | Implemented | `StoreAvatar.tsx`, `useStorePictures.ts`, `UnreadablePictureNote.tsx` (new), `BrandingSettingsForm.tsx`, `StorePreview.tsx`, `StoreWebsiteFrame.tsx`, `StoreSiteHeader.tsx`, `CartItemList.tsx`, `MarketplaceSoldBy.tsx`, `MarketplaceBusinessCard.tsx`, `BusinessWorkspace.tsx`, `StorefrontChecklistCard.tsx`, `lib/website-editor.ts`, `website-storage.ts` | A logo saved in Branding shows in the website's header, the marketplace, the carts and the dashboard sidebar. A saved cover shows on the marketplace card, and takes the old cover's place in the opening section and Our story; pictures chosen for those two are left alone. The overview checklist now follows the real pictures. The preview shows the website's header and the marketplace card, as the website has had no cover banner since Phase 16 |
| 17.19 | Automated tests | Implemented | `tests/logic/`, `tests/browser/`, `playwright.config.ts`, `.github/workflows/checks.yml` (new), `package.json`, `README.md`, `PROJECT_STRUCTURE.md` | `npm test` runs them all. The logic tests check the rules in `lib/` (cart, WhatsApp message and numbers, saved data, plans, forms, website editor, every store's data) in seconds. The browser tests shop, edit a website, change the branding, upgrade a plan, follow every link, and check main pages on a phone screen; any error a page reports fails its test. GitHub runs everything, with the type and lint checks, on every push. One new package, `@playwright/test`, used only for testing |
| 17.20 | Link previews, page descriptions and sitemap | Implemented | `PreviewCard.tsx`, three `preview-image/route.ts`, `lib/link-preview.ts`, `lib/draw-preview.tsx`, `lib/site-address.ts`, `app/sitemap.ts`, `app/robots.ts`, `app/dashboard/layout.tsx`, `assets/fonts/`, `tests/logic/link-preview.test.ts` (new), page metadata, `tests/browser/links.test.ts` | A shared link shows a picture, a title and a few words. Each store has its own picture (cover, name, tagline, main colour) and so does each product (photo, store, price); Dwadie's pages share one. They are drawn once, while the site is built, as JPEGs under 300 KB, because WhatsApp leaves out large ones. The sitemap lists every page search engines may show; the dashboard, onboarding and password pages ask not to be listed, and a marketplace product page names the store's own page as the main one. Replaces M4's wait for a domain: until `SITE_ADDRESS` is set, a copy on Vercel uses Vercel's address. `sharp`, already installed by Next.js, is now listed as a package |
| 17.21 | Phase 16 templates joined with Phase 17 | Implemented | `StoreWebsiteFrame.tsx`, `StoreHomeView.tsx`, `StoreProductListing.tsx`, `BrandingSettingsForm.tsx`, `app/_components/useMarketplaceBag.ts`, `Marketplace*.tsx`, `lib/store-colours.ts`, `website-editor.ts`, `website-storage.ts`, `components/store-website/useStoreTemplate.ts` (new), `tests/` | `master` merged into `phase-16-vendor-websites`. The five templates show what the website editor saves, and a template chosen in Branding is saved too. The redesigned marketplace uses the one saved cart (17.2); `/cart` stays. Website colours are checked against the chosen template's own backgrounds, and a store with no chosen colour follows its template. `MarketplaceSoldBy.tsx` was removed: the new product page has its own "Sold by" panel. The second line of a reason to buy can't be edited yet |
| 17.22 | Reasons to buy on Boutique stores | Implemented | `StoreHomeView.tsx`, `StoreHighlights.tsx` (`boutique` variant), `tests/browser/website-editor.test.ts` | Found after the 17.21 merge: the editor offered reasons to buy, but the Boutique design never showed them. It now shows the same strip as Artisan, in its own colours, between the opening section and the collections. At the project owner's request it sits on the ivory page colour with a thin line underneath, and the lines between the reasons are darker than on Artisan. Specification approved by the project owner (2026-12-26) |
| 17.23 | Marketplace homepage rebuilt to the owner's design image | Approved by project owner | `app/page.tsx`, `app/_components/`: `MarketplaceClient.tsx`, `MarketplaceHeader.tsx`, `MarketplaceCategoryBar.tsx`, `MarketplaceHeroBanner.tsx`, `MarketplaceTrustStrip.tsx`, `MarketplaceInterestGrid.tsx`, `MarketplaceSectionHeader.tsx`, `MarketplaceBusinessCard.tsx`, `MarketplaceProductCard.tsx`, `MarketplaceSellerBanner.tsx`, `MarketplaceFooter.tsx`, and new `HomeProductCard.tsx`, `MarketplacePromoBanners.tsx`, `DeliveryLocationPicker.tsx`, `WhatsAppIcon.tsx`, `categoryIcons.ts`; `app/favorites/` (new); `components/marketplace/` (`MarketplaceView.tsx`, `MarketplaceSearch.tsx`, `MarketplaceProductDetails.tsx`); `lib/` (`marketplace.ts`, `marketplace-listings.ts`, `sample-stores.ts`, `storefront.ts`, `onboarding.ts`, `types.ts`); `app/globals.css` (`forest`, `sand`); `public/images/marketplace/` (six AI generated photos and `electronics-desk.webp`, see the open items); `tests/browser/` (`shopping.test.ts`, `phone.test.ts`) | The homepage follows the image the project owner attached, without "All Categories" in the green bar. Continued from unfinished work by Codex, at the owner's choice. Real sample stores and products only: no ratings are shown, because there are none, so store cards show the town. The WhatsApp button on a homepage card opens a message to the store; the bag is filled from the marketplace, product pages and the new Favorites page. Four sample products got a higher "before" price so the deals row has six; what shoppers pay is unchanged. Discounts are rounded down everywhere, as in the catalog. At the project owner's request there is more space than in the image: 40px, 48px and 56px between sections (phones, tablets, computers), and more inside cards and banners. The five category tiles are all one size on phones, three and then two centred; Food & Drinks is not a tile until a vendor needs it. An old price sits above the current one on every card, so the two decimal prices (17.24) fit from 320px. Approved by the project owner (2026-12-26) |
| 17.24 | Two decimals on every price | Implemented | `lib/format-price.ts`, `ProductPreview.tsx`, `StorePreview.tsx`, `CartItem.tsx`, `tests/logic/`, `tests/browser/shopping.test.ts`, `phone.test.ts` | Asked for by the project owner (2026-12-26). `formatCedis` always writes two decimals: GH₵350.00, GH₵4,200.00. This replaces the "decimals only for pesewas" part of SST2, SST5 and PP3. It covers shops, the marketplace, carts, WhatsApp messages, link previews, plans and the dashboard. Not changed: sentences a vendor writes ("orders over GH₵300") and the rounded revenue figure in admin. In the cart, a total too long for a phone goes on its own line |

## Later components (not yet scheduled)

None at the moment. The Navbar stages that were listed here are now Phase 3 tasks 3.1 to 3.7.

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
| 2026-12-12 | F2: Apply the heading font to `h1` to `h6` automatically. The `font-heading` class stays available | Approved |
| 2026-12-12 | F3: Remove Geist Mono. `font-mono` uses the computer's own monospace font | Approved |
| 2026-12-12 | Fonts confirmed again: Inter for body text, Plus Jakarta Sans for headings | Approved |
| 2026-12-12 | The brand name is spelled "Dwadie" | Approved |
| 2026-12-12 | Follow the Phase 1 roadmap (tasks 1.1 to 1.9). Former stage 5 is split into 1.7 (starter cleanup) and 1.9 (metadata) | Approved |
| 2026-12-12 | S1: Write the folder conventions in `PROJECT_STRUCTURE.md` instead of creating empty folders | Approved |
| 2026-12-12 | S2: Components used by only one route go in a private `_components/` folder next to that route | Approved |
| 2026-12-12 | N1 to N6: PascalCase component files; kebab-case for other files and all folders; one component per file; named exports (except `page.tsx` and `layout.tsx`); `@/` imports between folders; no barrel `index.ts` files | Approved |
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
| 2026-12-12 | TA4: Textarea matches Input (IN1 to IN5) for border, focus, error, required, 16px text and disabled | Approved |
| 2026-12-12 | TAT1: Textarea is a Client Component (`"use client"`) so the counter updates live | Approved |
| 2026-12-12 | TAT2: Textarea copies Input's field classes with a "keep in step" comment; combining shared form styles can be a separate task after Select | Approved |
| 2026-12-12 | TAT3: The 320px maximum also caps dragging (drag works between 120px and 320px) | Approved |
| 2026-12-12 | TAT4: The counter works with `defaultValue` and `value`; the parent's `onChange` is still called | Approved |
| 2026-12-12 | TAT5: Counter linked with `aria-describedby` (visible "N/M" hidden, "N of M characters used" for screen readers); a live region always present when there is a counter | Approved |
| 2026-12-12 | SE1: Select is a native `<select>` with a branded closed field; the open list is drawn by the device | Approved |
| 2026-12-12 | SE2: Optional grey placeholder; disabled (can't be re-chosen) when the field is required, acts as "clear" when optional | Approved |
| 2026-12-12 | SE3: Static 20px lucide `ChevronDown` in `muted-foreground`, 44px right padding, hidden from screen readers | Approved |
| 2026-12-12 | SE4: Select matches Input (IN1 to IN5) for everything else | Approved |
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
| 2026-12-12 | BA5: Badge labels are short (1 to 3 words); text does not wrap and is not cut off | Approved |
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
| 2026-12-12 | DD3: Dropdown panel is white, 1px edge, 12px corners, soft shadow, 180 to 280px wide; 40px rows (44px on touch screens); grey hover; green focus outline inside the row | Approved |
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
| 2026-12-12 | LG1: The brand name is "Dwadie" (wordmark "dwadie."). "Dwade" in the Phase 3 brief is read as "Dwadie" | Approved |
| 2026-12-12 | LG2: The logo is a text wordmark in Plus Jakarta Sans, a placeholder until the official logo file is supplied | Approved |
| 2026-12-12 | LG3: Logo: lowercase "dwadie.", extra-bold, with the full stop; green #113F36 and white versions | Approved |
| 2026-12-12 | LG4: Logo about 100px wide below 1024px and 120px from 1024px, with an optional fixed size | Approved |
| 2026-12-12 | LG5: Logo is a 44px-tall link to "/" named "Dwadie home"; no hover change (focus outline colour changed by LGT4) | Approved |
| 2026-12-12 | LG6: Logo is a Server Component with no new dependencies. Out of scope: icon-only mark, favicon, current-page marker, animation | Approved |
| 2026-12-12 | LGT1: Logo lives in `components/layout/Logo.tsx` | Approved |
| 2026-12-12 | LGT2: Logo props are `colour` ("green" default / "white"), `size` ("responsive" default / "sm" / "md") and `className`; the types stay in the file | Approved |
| 2026-12-12 | LGT3: Logo is a `<Link href="/">` named "Dwadie home" with the placeholder text inside; later swapped for `<Image>` without changing the props | Approved |
| 2026-12-12 | LGT4: Logo sizes in rem; the white version uses the site's lime focus outline instead of white | Approved |
| 2026-12-12 | LGT5: Logo width measured from the font file's letter widths with a scratch script; sizes adjusted to 25px (99.5px wide) and 30px (119.4px wide) | Approved |
| 2026-12-12 | LGT6: Logo examples in a "Logo" section in `page.tsx` | Approved |
| 2026-12-12 | LGT7: Logo files and checks as in the technical specification | Approved |
| 2026-12-12 | NL1: Main links go to `/explore`, `/businesses`, `/categories` and `/pricing`; they show "page not found" until each page is built | Approved |
| 2026-12-12 | NL2: Desktop navigation links: 14px medium #64756C, hover #113F36, 32px gaps, 40px-tall links | Approved |
| 2026-12-12 | NL3: Current area: #113F36 + 2px underline 6px below, weight unchanged; current on its own page and pages inside it; none on the homepage | Approved |
| 2026-12-12 | NL4: The desktop links component is just the row; the navbar (3.4) hides it below the desktop width | Approved |
| 2026-12-12 | NL5: Desktop links: a navigation area named "Main", a list, the current link marked; the underline survives high contrast mode | Approved |
| 2026-12-12 | NL6: Out of scope for desktop links: dropdown sub-menus, icons beside links, "new" badges | Approved |
| 2026-12-12 | NLT1: DesktopNavLinks is a Client Component, because highlighting needs `usePathname()` | Approved |
| 2026-12-12 | NLT2: The four links and `isCurrentSection` live once in `lib/navigation.ts`; `NavLink` stays inside that file | Approved |
| 2026-12-12 | NLT3: DesktopNavLinks props: optional `currentPath` (preview only) and `className` | Approved |
| 2026-12-12 | NLT4: DesktopNavLinks: a `nav` named "Main" with a `ul`; `.map()` over the data with `href` as the key; a plain `if` picks the styles | Approved |
| 2026-12-12 | NLT5: DesktopNavLinks styles as named constants, with a real text underline for the current link | Approved |
| 2026-12-12 | NLT6: Two DesktopNavLinks examples in `page.tsx`; two "Main" areas on the dev page | Approved |
| 2026-12-12 | NLT7: DesktopNavLinks files and checks as in the technical specification | Approved |
| 2026-12-12 | NA1: Auth actions reuse the approved ButtonLink (they're links): Sign in = `ghost`, Start selling = `primary` | Approved |
| 2026-12-12 | NA2: Auth action addresses `/sign-in` and `/sign-up`, kept in `lib/navigation.ts`; "page not found" until built | Approved |
| 2026-12-12 | NA3: Auth actions keep the approved 48px height (option A), instead of the brief's 44px | Approved |
| 2026-12-12 | NA4: Sign in then Start selling, 12px apart; a row for desktop, stacked full-width with Start selling on top for the mobile menu | Approved |
| 2026-12-12 | NA5: Out of scope for auth actions: signed-in state / account menu, icons, plain-text Sign in | Approved |
| 2026-12-12 | NAT1: AuthActions is a Server Component in `components/layout/AuthActions.tsx`; approved components untouched | Approved |
| 2026-12-12 | NAT2: `authLinks` with named `signIn` and `startSelling` entries in `lib/navigation.ts` | Approved |
| 2026-12-12 | NAT3: AuthActions props `layout` ("row" default / "stacked") and `className`; the type stays in the file | Approved |
| 2026-12-12 | NAT4: Each AuthActions layout is written in its real order, so Tab order matches the screen | Approved |
| 2026-12-12 | NAT5: AuthActions styles: `flex items-center gap-3` (row), `flex flex-col gap-3` (stacked, full width by default) | Approved |
| 2026-12-12 | NAT6: Two AuthActions examples in `page.tsx` | Approved |
| 2026-12-12 | NAT7: AuthActions files and checks as in the technical specification | Approved |
| 2026-12-13 | DN1: Desktop navbar: 76px white bar, 1px #E2E8E3 bottom line, full-width background; content in the approved PageContainer (1280px max, 32px padding) | Approved |
| 2026-12-13 | DN2: Desktop navbar: logo left, links exactly centred, actions right; all vertically centred | Approved |
| 2026-12-13 | DN3: The desktop breakpoint is 1024px: the desktop navbar shows from 1024px and is hidden below | Approved |
| 2026-12-13 | DN4: The desktop navbar scrolls away with the page (not sticky) | Approved |
| 2026-12-13 | DN5: The desktop navbar is a `<header>` landmark, hidden from everyone below 1024px; a "Skip to content" link is left for a later task | Approved |
| 2026-12-13 | DN6: The desktop navbar only combines Logo, DesktopNavLinks, AuthActions and PageContainer; not placed on site pages in this task | Approved |
| 2026-12-13 | DNT1: DesktopNavbar is a Server Component in `components/layout/DesktopNavbar.tsx` | Approved |
| 2026-12-13 | DNT2: DesktopNavbar takes no props | Approved |
| 2026-12-13 | DNT3: DesktopNavbar markup: `<header>` → PageContainer → Logo (`size="md"`), links, actions, in that code order | Approved |
| 2026-12-13 | DNT4: DesktopNavbar styles: `hidden … lg:block`, `h-19`, a `1fr auto 1fr` grid for exact centring, `justify-self-start` / `-end` | Approved |
| 2026-12-13 | DNT5: One DesktopNavbar example in a "Desktop navbar" preview section | Approved |
| 2026-12-13 | DNT6: DesktopNavbar files and checks as in the technical specification | Approved |
| 2026-12-13 | MB1: The mobile menu button is its own small component, because the brief's 24px green icon differs from the approved IconButton (20px grey) | Approved |
| 2026-12-13 | MB2: Mobile menu button: 44 × 44px, 10px corners, 24px #113F36 icon (☰ closed, ✕ open), #EEF2ED background on hover and press | Approved |
| 2026-12-13 | MB3: Mobile menu button is a real button labelled "Open menu" / "Close menu", with the expanded state and the panel it controls; icons hidden from screen readers | Approved |
| 2026-12-13 | MB4: The mobile navbar (3.7) owns the menu's open/closed state; the button only shows it and reports taps | Approved |
| 2026-12-13 | MB5: The mobile menu button's visibility is handled by the mobile navbar (3.7) | Approved |
| 2026-12-13 | MB6: Out of scope for the menu button: an animated ☰-to-✕ morph, a notification dot | Approved |
| 2026-12-13 | MBT1: `components/layout/MobileMenuButton.tsx` has no `"use client"` and no state; it must be used inside a Client Component | Approved |
| 2026-12-13 | MBT2: MobileMenuButton props `open`, `onClick`, `controls` (panel id) and `className` | Approved |
| 2026-12-13 | MBT3: MobileMenuButton is a `<button type="button">` with `aria-label`, `aria-expanded`, `aria-controls`; plain `if`s pick the icon and label | Approved |
| 2026-12-13 | MBT4: MobileMenuButton styles as named constants (44px button, 24px icon, plain `hover:`) | Approved |
| 2026-12-13 | MBT5: A preview-only `MobileMenuButtonPreview.tsx` holds the state, with a placeholder panel | Approved |
| 2026-12-13 | MBT6: MobileMenuButton files and checks as in the technical specification | Approved |
| 2026-12-13 | MP1: The mobile menu panel fills the screen below the 64px header; the header stays visible; the page behind doesn't scroll; the panel scrolls on very short screens | Approved |
| 2026-12-13 | MP2: Mobile menu panel: white, 16px side padding; 48px rows, 16px medium #17221E; #EEF2ED on hover/press; current area #113F36 semibold on #EEF2ED; approved stacked AuthActions at the bottom with a #E2E8E3 line above | Approved |
| 2026-12-13 | MP3: Mobile menu panel opens with a 200ms fade + 8px slide down, reversed on close; instant with reduced motion | Approved |
| 2026-12-13 | MP4: The mobile menu closes on ✕, Esc, tapping a link, and Tabbing out past the last button | Approved |
| 2026-12-13 | MP5: When the mobile menu opens, focus stays on the ✕ button; it returns there on Esc/✕ | Approved |
| 2026-12-13 | MP6: When closed, the mobile menu panel is hidden from sight, Tab and screen readers, but kept in the page | Approved |
| 2026-12-13 | MP7: The mobile menu panel is a "Main" navigation area reusing `lib/navigation.ts` and AuthActions. Out of scope: sub-menus, a search box, account details | Approved |
| 2026-12-13 | MPT1: MobileNavPanel is a Client Component (`usePathname`, a page-wide Esc listener) with no state of its own | Approved |
| 2026-12-13 | MPT2: MobileNavPanel props `id`, `open`, `onClose`, `position` ("screen" default / "inline" for the preview), `currentPath` (preview only) | Approved |
| 2026-12-13 | MPT3: MobileNavPanel reuses `mainNavLinks`, `isCurrentSection` and `AuthActions`; a "Main" `nav` with a `ul` | Approved |
| 2026-12-13 | MPT4: MobileNavPanel always stays in the page; `hidden` ↔ `flex` with a 200ms `transition-discrete` fade and slide | Approved |
| 2026-12-13 | MPT5: Esc via a page-wide listener while open (focus returns to the controlling button); one click handler closes on any link tap; Tab on the last link closes | Approved |
| 2026-12-13 | MPT6: `html:has([data-mobile-nav-open]) { overflow: hidden; }` in `globals.css`, active only in screen mode | Approved |
| 2026-12-13 | MPT7: MobileNavPanel styles as named constants; pinned at `top-16`, which assumes the 64px mobile header is at the top of the screen (3.7) | Approved |
| 2026-12-13 | MPT8: A preview helper with a phone frame, mock header and the real menu button, plus an always-open example | Approved |
| 2026-12-13 | MPT9: MobileNavPanel files and checks as in the technical specification | Approved |
| 2026-12-13 | MN1: The mobile bar is 64px tall and white, with a 1px #E2E8E3 bottom line; content sits in the approved PageContainer (16px, 24px from 640px) | Approved |
| 2026-12-13 | MN2: Logo on the left (mobile size), menu button on the right, both vertically centred | Approved |
| 2026-12-13 | MN3: The mobile bar sticks to the top while scrolling (needed by the approved menu panel); the desktop bar stays as approved | Approved |
| 2026-12-13 | MN4: The mobile bar owns the menu's open/closed state; the menu also closes when the window becomes 1024px or wider | Approved |
| 2026-12-13 | MN5: The mobile bar is a `<header>` landmark, hidden from 1024px, and stays above the menu panel and the page | Approved |
| 2026-12-13 | MN6: The mobile bar only combines Logo, MobileMenuButton, MobileNavPanel and PageContainer; no desktop links; shown on the dev page only, not placed on real pages in this task | Approved |
| 2026-12-13 | MNT1: MobileNavbar is a Client Component in `components/layout/MobileNavbar.tsx` that owns the state; no props | Approved |
| 2026-12-13 | MNT2: MobileNavbar uses `useState` and `useId`, with `toggleMenu` and `closeMenu`; while open, a `matchMedia("(min-width: 64rem)")` listener closes the menu at desktop width | Approved |
| 2026-12-13 | MNT3: Markup is `<header>` → PageContainer (Logo `sm`, menu button), with the menu panel inside the header | Approved |
| 2026-12-13 | MNT4: Header `sticky top-0 z-50 border-b border-border bg-surface lg:hidden`; row `flex h-16 items-center justify-between` | Approved |
| 2026-12-13 | MNT5: A preview section with a tall placeholder block below the bar to show it sticking | Approved |
| 2026-12-13 | MNT6: MobileNavbar files and checks as in the technical specification | Approved |
| 2026-12-13 | HB1: The hero badge is a new component, HeroBadge; the approved Badge (2.9) stays unchanged | Approved |
| 2026-12-13 | HB2: HeroBadge lives in `components/landing/HeroBadge.tsx`, a new folder for Phase 3 page sections | Approved |
| 2026-12-13 | HB3: #E5EFE9 is a colour token, `primary-soft`, in `globals.css` | Approved |
| 2026-12-13 | HB4: The hero badge is a 32px pill: 12px/600 #113F36 text, 8px × 12px padding, one line, width fits the text, same at every width (wrapping changed by HB7) | Approved |
| 2026-12-13 | HB5: The hero badge is a non-interactive `<p>`, not a heading, with a transparent high-contrast outline | Approved |
| 2026-12-13 | HB6: The text "Built for growing businesses" is inside HeroBadge, marked as placeholder copy; only a `className` prop | Approved |
| 2026-12-13 | HBT1: HeroBadge is a Server Component with only a `className` prop | Approved |
| 2026-12-13 | HBT2: Token `--color-primary-soft: #e5efe9` in the Brand group of `globals.css` | Approved |
| 2026-12-13 | HBT3: HeroBadge styles as one named constant; a transparent outline (not a border) for high contrast, so the pill stays 32px tall | Approved |
| 2026-12-13 | HBT4: HeroBadge renders a `<p>` with the marked placeholder text | Approved |
| 2026-12-13 | HBT5: A "Hero badge" preview section after "Mobile navbar" | Approved |
| 2026-12-13 | HBT6: HeroBadge files and checks as in the technical specification | Approved |
| 2026-12-13 | HB7: The hero badge may wrap onto a second line only when it can't fit (e.g. very large text on a phone): `whitespace-nowrap` replaced by `max-w-full` | Approved |
| 2026-12-13 | HH1: The hero heading is a new component, HeroHeading, rendering the page's only `<h1>`; SectionHeading (2.18) stays unchanged | Approved |
| 2026-12-13 | HH2: Hero heading sizes are 36px on mobile, 48px from 768px and 60px from 1024px | Approved |
| 2026-12-13 | HH3: Hero heading line height is 1.12 at every size | Approved |
| 2026-12-13 | HH4: Hero heading letter spacing is −0.01em, matching SectionHeading | Approved |
| 2026-12-13 | HH5: Hero heading max width is 600px with balanced line breaks; desktop shows three lines (measured: "Your business deserves" is 683px at 60px) | Approved |
| 2026-12-13 | HH6: Hero heading words may break only when a single word can't fit (very large text) | Approved |
| 2026-12-13 | HH7: The text "Your business deserves to be discovered." is inside HeroHeading, marked as placeholder copy; only a `className` prop | Approved |
| 2026-12-13 | HHT1: HeroHeading is a Server Component in `components/landing/HeroHeading.tsx` with only a `className` prop | Approved |
| 2026-12-13 | HHT2: HeroHeading styles as one named constant, sizes in rem with an explicit 1.12 line height | Approved |
| 2026-12-13 | HHT3: HeroHeading renders an `<h1>` with the marked placeholder text and no forced line breaks | Approved |
| 2026-12-13 | HHT4: A "Hero heading" preview section after "Hero badge" (a second `<h1>` on the dev page only) | Approved |
| 2026-12-13 | HHT5: HeroHeading files and checks as in the technical specification | Approved |
| 2026-12-13 | HD1: The hero description is a new component, HeroDescription, rendering a `<p>`; only a `className` prop; the text is inside, marked as placeholder copy | Approved |
| 2026-12-13 | HD2: Hero description text: "Create your storefront and connect directly with customers. Share one link and receive orders straight on WhatsApp." | Approved |
| 2026-12-13 | HD3: Hero description is 16px on mobile and 18px from 768px; line height 1.65; #64756C (4.57 : 1 on #F7F8F2); Inter 400 | Approved |
| 2026-12-13 | HD4: Hero description max width is 500px, with "pretty" wrapping where supported | Approved |
| 2026-12-13 | HDT1: HeroDescription is a Server Component in `components/landing/HeroDescription.tsx` with only a `className` prop | Approved |
| 2026-12-13 | HDT2: HeroDescription styles as one named constant: `text-base md:text-lg leading-[1.65] text-muted-foreground max-w-125 text-pretty` | Approved |
| 2026-12-13 | HDT3: HeroDescription renders a `<p>` with the marked placeholder text | Approved |
| 2026-12-13 | HDT4: A "Hero description" preview section after "Hero heading" | Approved |
| 2026-12-13 | HDT5: HeroDescription files and checks as in the technical specification | Approved |
| 2026-12-13 | HC1: The hero actions are a new component, HeroActions, reusing the approved ButtonLink (48px) unchanged | Approved |
| 2026-12-13 | HC2: Start selling is primary (solid green); Explore businesses is outline (green border) | Approved |
| 2026-12-13 | HC3: Start selling goes to `/sign-up` and Explore businesses to `/businesses` (placeholders until the pages exist) | Approved |
| 2026-12-13 | HC4: Hero actions are stacked and full width below 640px, side by side from 640px, 12px gap, Start selling first | Approved |
| 2026-12-13 | HCT1: HeroActions is a Server Component in `components/landing/HeroActions.tsx` with only a `className` prop | Approved |
| 2026-12-13 | HCT2: Start selling reuses `authLinks.startSelling`; a new `exploreBusinessesLink` export in `lib/navigation.ts`, with no change to existing code | Approved |
| 2026-12-13 | HCT3: HeroActions wrapper styles `flex flex-col gap-3 sm:flex-row sm:items-center`; no extra classes on the buttons | Approved |
| 2026-12-13 | HCT4: HeroActions renders a `<div>` with two ButtonLinks: primary then outline | Approved |
| 2026-12-13 | HCT5: A "Hero actions" preview section after "Hero description" | Approved |
| 2026-12-13 | HCT6: HeroActions files and checks as in the technical specification | Approved |
| 2026-12-13 | HV1: Until a licensed photo is supplied, the hero uses a clearly marked placeholder SVG (`public/placeholders/hero-photo.svg`) through `next/image`; swapping in the photo changes only the file and the alt text | Approved |
| 2026-12-13 | HV2: Hero visual frame is 4:3 at every width, 20px corners, full column width, #E5EFE9 while loading, and clips its contents | Approved |
| 2026-12-13 | HV3: Hero image loads early (`loading="eager"` + `fetchPriority="high"`; Next.js 16 deprecated `priority`), with `sizes` matched to the planned hero columns and `fill` + `object-cover` | Approved |
| 2026-12-13 | HV4: A storefront card over the bottom-left of the hero photo, with marked sample data ("Ama's Kitchen", "Food · Kumasi", "New order on WhatsApp"), reusing Avatar | Approved |
| 2026-12-13 | HV5: Hero image alt text says it's a placeholder; the storefront card is hidden from screen readers | Approved |
| 2026-12-13 | HV6: Storefront card has a border only: no shadow, no gradients | Approved |
| 2026-12-13 | HVT1: HeroVisual is a Server Component in `components/landing/HeroVisual.tsx` with only a `className` prop; reuses Avatar unchanged | Approved |
| 2026-12-13 | HVT2: `heroPhoto` (src + alt, marked placeholder) and `heroImageSizes` are named constants in HeroVisual | Approved |
| 2026-12-13 | HVT3: HeroVisual is a frame `<div>` holding `<Image fill … loading="eager" fetchPriority="high">` and an `aria-hidden` storefront card | Approved |
| 2026-12-13 | HVT4: HeroVisual styles as named constants (frame, photo, card, row, name, details, order pill, icon) | Approved |
| 2026-12-13 | HVT5: A hand-written placeholder SVG at `public/placeholders/hero-photo.svg`, no scripts; no `next.config.ts` change (SVG is served as-is) | Approved |
| 2026-12-13 | HVT6: A "Hero visual" preview section after "Hero actions", in a box at most 584px wide | Approved |
| 2026-12-13 | HVT7: HeroVisual files and checks as in the technical specification | Approved |
| 2026-12-13 | HS1: A new `HeroSection` in `components/landing/HeroSection.tsx` only arranges the five approved hero parts inside PageContainer; nothing new, nothing changed in them | Approved |
| 2026-12-13 | HS2: Hero has a full-width #F7F8F2 background; from 1024px two equal columns with a 48px gap, centred vertically; below 1024px stacked, text above picture, 40px apart | Approved |
| 2026-12-13 | HS3: Hero padding top and bottom is 40px below 768px, 64px from 768px, 80px from 1024px | Approved |
| 2026-12-13 | HS4: Hero text column spacing: badge → heading 20px, heading → description 20px, description → buttons 32px, at every width | Approved |
| 2026-12-13 | HS5: Hero text is left-aligned at every width | Approved |
| 2026-12-13 | HS6: Hero is a `<section>`; the code order matches the screen order at every width (no CSS reordering) | Approved |
| 2026-12-13 | HS7: HeroSection is shown on the dev page only; putting it on the home page is 3.33 | Approved |
| 2026-12-13 | HST1: HeroSection is a Server Component in `components/landing/HeroSection.tsx` with only a `className` prop (no `children`); reuses the five hero parts and PageContainer unchanged | Approved |
| 2026-12-13 | HST2: HeroSection structure is `section` › PageContainer › grid › [text column, HeroVisual]; spacing goes through each part's existing `className` | Approved |
| 2026-12-13 | HST3: HeroSection styles as named constants (`sectionStyles`, `gridStyles`, `spaceAboveHeading`, `spaceAboveDescription`, `spaceAboveActions`) | Approved |
| 2026-12-13 | HST4: Hero uses a one-column grid below 1024px (not a plain stack), so no column can grow wider than the screen; `items-center` only from 1024px | Approved |
| 2026-12-13 | HST5: A "Hero section" preview after "Hero visual" in a bordered box, noting its columns are a little narrower than on the real page | Approved |
| 2026-12-13 | HST6: HeroSection files and checks as in the technical specification | Approved |
| 2026-12-13 | CC1: A new `CategoryCard` in `components/landing/CategoryCard.tsx`; the whole card (picture and name) is one link | Approved |
| 2026-12-13 | CC2: Category card picture is a circle | Approved |
| 2026-12-13 | CC3: Category picture is 96px below 1024px and 120px from 1024px; 10px gap; 14px/600 #17221E name, centred, wrapping onto two lines when needed | Approved |
| 2026-12-13 | CC4: One shared, marked placeholder picture (`public/placeholders/category-photo.svg`, a shopping-bag drawing, no text) until licensed category photos are supplied; each card takes its picture address as a prop | Approved |
| 2026-12-13 | CC5: The category link is named by the category name only; the photo is decorative (empty alt text) | Approved |
| 2026-12-13 | CC6: Category card hover: photo zooms 1.03× inside the circle over 200ms, switched off for reduced motion; no other hover change | Approved |
| 2026-12-13 | CC7: Dev page preview with Fashion, Beauty, Electronics, Groceries and one long name, linking to marked placeholder addresses such as `/categories/fashion` | Approved |
| 2026-12-13 | CL1: A new `CategoryList` in `components/landing/CategoryList.tsx` only lays out the approved CategoryCard; the "Discover by category" heading comes from SectionHeading in 3.33 | Approved |
| 2026-12-13 | CL2: Category list is one row at every width; it scrolls inside itself when the cards don't fit and is left-aligned when they do; the page never scrolls sideways | Approved |
| 2026-12-13 | CL3: Category list gap is 16px below 1280px and 24px from 1280px | Approved |
| 2026-12-13 | CL4: Category list scrolling: gentle snap to card edges, thin visible scrollbar on computers, focus outline never cut off, no arrow buttons | Approved |
| 2026-12-13 | CL5: Category list runs to the screen edges, with the first card lined up with the page text | Approved |
| 2026-12-13 | CL6: `lib/categories.ts` holds 8 marked sample categories (Fashion, Beauty, Food & Drinks, Groceries, Electronics, Home & Living, Health & Wellness, Arts & Crafts) with the shared placeholder picture and placeholder `/categories/…` addresses; CategoryList receives the categories as a prop | Approved |
| 2026-12-13 | CL7: Category list is a `<ul>` of cards; same reading and visual order; no name of its own (the heading in 3.33 names it) | Approved |
| 2026-12-13 | CL8: A "Category list" preview on the dev page; the 3.14 card preview stays | Approved |
| 2026-12-13 | CLT1: A shared `Category` type (`name`, `href`, `imageSrc`) added at the end of `lib/types.ts` (structure rule 7) | Approved |
| 2026-12-13 | CLT2: `lib/categories.ts` holds `categoryPlaceholderImage` and `sampleCategories` (8 marked samples) | Approved |
| 2026-12-13 | CLT3: CategoryList is a Server Component with props `categories` and optional `className` (no `children`) | Approved |
| 2026-12-13 | CLT4: CategoryList is a `<ul role="list">` mapping each category to `<li key={href}>` holding one CategoryCard | Approved |
| 2026-12-13 | CLT5: CategoryList styles as named constants (`rowStyles`, `scrollStyles`, `edgeToEdgeStyles`, `focusRoomStyles`, `itemStyles`) | Approved |
| 2026-12-13 | CLT6: CategoryList's edge-to-edge margins match PageContainer's padding, so it must be placed directly inside PageContainer | Approved |
| 2026-12-13 | CLT7: A "Category list" preview after "Category card" using `sampleCategories` | Approved |
| 2026-12-13 | CLT8: Tracker open items updated for category photos and the sample categories to confirm | Approved |
| 2026-12-13 | CLT9: CategoryList files and checks as in the technical specification | Approved |
| 2026-12-13 | BU1: The whole business card is one link to the store; "Visit store" is a button-looking part of it, not a second link | Approved |
| 2026-12-13 | BU2: Business card is white with a 1px #E2E8E3 border, 14px corners, no shadow, a 16:9 cover and 16px padding; "Visit store" is pinned to the bottom so buttons line up | Approved |
| 2026-12-13 | BU3: Business card uses the approved Avatar at 48px (`lg`), unchanged, instead of the brief's 44px | Approved |
| 2026-12-13 | BU4: "Visit store" is drawn inside the card at 40px, copying the outline button's look, because a real ButtonLink (48px) can't go inside a link | Approved |
| 2026-12-13 | BU5: Business name 16px/600 #17221E; category and location 13px #64756C (location with a pin icon); long text wraps, nothing cut off | Approved |
| 2026-12-13 | BU6: A "Verified" Badge (brand colours) in the cover's top-left corner, only when the data says so | Approved |
| 2026-12-13 | BU7: Marked placeholder cover `public/placeholders/business-cover.svg`; cover and avatar are decorative; Avatar shows initials until a logo is given | Approved |
| 2026-12-13 | BU8: Business card hover: "Visit store" gets the #EEF2ED fill and the cover zooms 1.03× (zoom off for reduced motion); focus outline around the whole card | Approved |
| 2026-12-13 | BU9: Dev page preview with three sample business cards at desktop card width, linking to marked placeholder addresses such as `/businesses/hood-hub` | Approved |
| 2026-12-13 | BUT1: A shared `Business` type (name, category, location, href, coverImageSrc, optional logoSrc and verified) at the end of `lib/types.ts` | Approved |
| 2026-12-13 | BUT2: `lib/businesses.ts` holds `businessCoverPlaceholder` and `sampleBusinesses` (3 marked samples) | Approved |
| 2026-12-13 | BUT3: BusinessCard is a Server Component with props `business` and optional `className` (no `children`); reuses Avatar, Badge and the MapPin icon unchanged | Approved |
| 2026-12-13 | BUT4: BusinessCard structure as in the technical specification; the badge shows only when `verified === true` | Approved |
| 2026-12-13 | BUT5: BusinessCard styles as named constants (card, cover frame, cover photo, badge position, body, details, identity row, name column, name, category, location, location icon, Visit store, cover sizes) | Approved |
| 2026-12-13 | BUT6: `businessCoverSizes` assumes 4 columns from 1024px and 2 on tablets; 3.17 checks it and names any change | Approved |
| 2026-12-13 | BUT7: A hand-written placeholder `public/placeholders/business-cover.svg` (awning shop front, label near the bottom, no scripts) | Approved |
| 2026-12-13 | BUT8: A "Business card" preview after "Category list" with the three samples at 288px | Approved |
| 2026-12-13 | BUT9: Tracker open items updated for the business card (placeholder, imagery, missing pages, `sizes` check in 3.17) | Approved |
| 2026-12-13 | BUT10: BusinessCard files and checks as in the technical specification | Approved |
| 2026-12-13 | FB1: A new `FeaturedBusinessGrid` in `components/landing/FeaturedBusinessGrid.tsx` only lays out the approved BusinessCard; the section heading comes from SectionHeading in 3.33 | Approved |
| 2026-12-13 | FB2: Featured business grid is 1 column below 640px, 2 from 640px, 4 from 1024px, with 20px gaps and equal-height rows; BusinessCard's `sizes` already match, so it doesn't change | Approved |
| 2026-12-13 | FB3: The grid shows whatever businesses it's given; the landing page plans 4. One marked sample, "Kojo's Gadgets", is added to `lib/businesses.ts` (the 3.16 preview then shows 4) | Approved |
| 2026-12-13 | FB4: Featured business grid is a `<ul role="list">` of cards; same reading and visual order; no name of its own | Approved |
| 2026-12-13 | FB5: A "Featured business grid" preview on the dev page with the 4 samples | Approved |
| 2026-12-13 | FBT1: FeaturedBusinessGrid is a Server Component with props `businesses` and optional `className` (no `children`) | Approved |
| 2026-12-13 | FBT2: FeaturedBusinessGrid is a `<ul role="list">` mapping each business to `<li key={href}>` holding one BusinessCard; the `<li>` has no classes | Approved |
| 2026-12-13 | FBT3: One named constant, `gridStyles = "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"`, with a comment tying it to `businessCoverSizes` | Approved |
| 2026-12-13 | FBT4: "Kojo's Gadgets" added at the end of `sampleBusinesses` | Approved |
| 2026-12-13 | FBT5: A "Featured business grid" preview after "Business card" | Approved |
| 2026-12-13 | FBT6: Tracker open items updated for the featured business grid (`sizes` check closed, businesses item says four) | Approved |
| 2026-12-13 | FBT7: FeaturedBusinessGrid files and checks as in the technical specification | Approved |
| 2026-12-13 | BATCH: The project owner approved tasks 3.18 to 3.33 in advance ("implement and code to 3.33"). Their design and technical choices below were made by Claude Code following the brief and the earlier decisions, and are recorded here for review; each task stayed "Under code review" until the owner reviewed the code, then approved all of them on 2026-12-13 | Approved |
| 2026-12-13 | 3.18: FeatureItem: lucide outline icon (24px) in a 44px #E5EFE9 box with #113F36 icon, beside an h3 (16px/600) and a 14px #64756C description; icon decorative; props `icon`, `title`, `description`, `className` | Approved |
| 2026-12-13 | 3.19: PlatformBenefitsSection: white section (64px, 96px from 1024px), photo left / text right from 1024px with 48px gap, stacked photo-first below; marked placeholder photo `benefits-photo.svg` (4:3, 20px corners, lazy, same `sizes` as the hero); SectionHeading + 4 FeatureItems with placeholder copy; section named by its heading | Approved |
| 2026-12-13 | 3.20: StepCard: white card, 1px border, 16px corners, 24px padding; 40px lime number circle (hidden from screen readers) and an h3 (20px/600) starting with hidden "Step N:"; 15px description; the optional image is left out (none exists) | Approved |
| 2026-12-13 | 3.21: HowItWorksSection: cream section with SectionHeading and an `<ol>` of 3 StepCards (register → add products → WhatsApp orders, placeholder copy); 3 columns from 1024px, stacked below; `id="how-it-works"` with scroll margin for the footer link | Approved |
| 2026-12-13 | 3.22: PricingCard: `<article>`, white, 16px corners, 28px padding; h3 plan name 20px, 40px bold price with 14px period, 14px features with 20px green checks, full-width ButtonLink (solid for the recommended plan, outline otherwise); recommended plan gets a green 2px outline (border + ring, no layout shift); its three parts are grid rows shared with neighbours through CSS subgrid | Approved |
| 2026-12-13 | 3.23: RecommendedPlanBadge: new pill (Badge 2.9 uses weight 500; the brief asks 600): 24px, lime #D6F36B, 12px/600 #113F36 "Recommended"; centred on the card's top edge, half above it, over the 28px padding so it covers no text | Approved |
| 2026-12-13 | 3.24: PricingGrid: 1 centred column (max 448px) below 1024px, 3 columns from 1024px, 24px gaps, 12px top room for the badge; cards share 3 grid rows (subgrid), so features start and buttons sit on the same lines; mock plans in `lib/pricing.ts` (Starter GH₵0, Growth GH₵49 recommended, Business GH₵129) | Approved |
| 2026-12-13 | 3.25: FaqItem: native `<details>`/`<summary>` (browser handles keys and expanded state, no JavaScript); white, bottom border (none on the last item), 16px/600 question with 20px padding, 20px chevron that turns over (instant with reduced motion), 15px answer | Approved |
| 2026-12-13 | 3.26: FaqGroup: white 800px-max centred box with 16px corners and 24px side padding holding FaqItems; state lives in each item (the browser's `<details>`), not the group, so several can be open; questions in `lib/faqs.ts` (placeholder copy) | Approved |
| 2026-12-13 | 3.27: FinalCtaSection: a rounded #113F36 panel on the cream page (so it doesn't merge with the green footer); 32px vertical padding, 64px from 1024px; centred white h2 36px/44px, one light-green sentence, lime "Start selling" ButtonLink with lime focus outline; placeholder copy | Approved |
| 2026-12-13 | 3.28: FooterBrand: white Logo (approved `colour="white"`) and a 14px description in #E5EFE9 at 80% (7.02 : 1), max 280px; placeholder copy | Approved |
| 2026-12-13 | 3.29: FooterLinkGroup: h2 14px/600 white title; 14px links 12px apart in muted light green, white and underlined on hover, lime focus outline; data from `lib/footer.ts` (Explore reuses the main navigation) | Approved |
| 2026-12-13 | 3.30: FooterSocialLinks: 40px round outline-icon links with labels such as "Dwadie on Instagram"; icons drawn in the file (lucide-react 1.x has no brand icons); renders nothing while `officialSocialLinks` is empty, which it is until official accounts exist | Approved |
| 2026-12-13 | 3.31: FooterCopyright: faint top line, 13px muted text, "© 2026 Dwadie. All rights reserved." and legal links; stacked below 640px, side by side from 640px; the year is a constant in `lib/footer.ts` | Approved |
| 2026-12-13 | 3.32: Footer: #113F36 full width, 48px/64px padding; brand (+ social links) and three link groups in 1, 2 (from 640px) and 4 (from 1024px) columns; copyright row 48px below; no props | Approved |
| 2026-12-13 | 3.33: Homepage order: navbars → hero → categories → featured businesses → benefits → how it works → pricing → FAQ → final call to action → footer. Sections alternate white and cream. The four sections without a container component are plain `<section>`s with a SectionHeading. No new components | Approved |
| 2026-12-13 | 3.33: `<main>` moved from the root layout into each page (`app/page.tsx` and the dev page), so the navbars and footer sit outside it as their own landmarks. The dev page's content is now wrapped in `<main>` (its inner lines were not re-indented, to keep the change small) | Approved |
| 2026-12-13 | R1: Landing page redesign colours: emerald becomes the approved primary green (#113F36) and gold the approved lime accent. No new interface colour tokens | Approved |
| 2026-12-13 | R2: The landing navbar links jump to sections of the homepage (Features, How it works, Pricing, FAQ) | Approved |
| 2026-12-13 | R3: The landing navbar reuses the approved MobileMenuButton and MobileNavPanel | Approved |
| 2026-12-13 | R4: The invented testimonial is removed until a real customer gives one | Approved |
| 2026-12-13 | R5: Pricing and FAQ keep the redesign's look, with their content read from `lib/pricing.ts` and `lib/faqs.ts` | Approved |
| 2026-12-13 | R6: The redesign's light footer stays, with its data from `lib/footer.ts` | Approved |
| 2026-12-13 | R7: The landing navbar and footer reuse the approved Logo, so the wordmark reads "dwadie." | Approved |
| 2026-12-13 | R8: Approved components no longer on the homepage (HeroSection, CategoryList, FeaturedBusinessGrid, PricingGrid, FaqGroup, Footer and others) are kept for later pages | Approved |
| 2026-12-13 | 3.34: Emerald and gold tokens removed. Emerald becomes `primary` (solid backgrounds, icons, borders, chart lines); status text (+24%, "Active", "Copied") becomes `success-strong`, with `success-soft` behind the pill. Gold becomes `accent` (button: `text-primary` on `bg-accent`; hero star: lime fill, green outline). Hard-coded hex colours mapped to existing tokens; SVG colours set with classes (`fill-*`, `stroke-*`) and gradient stops with `style={{ stopColor: "var(--color-primary)" }}` | Approved |
| 2026-12-13 | 3.34: New third-party tokens `whatsapp-bubble` (#daf7c9, CGT3) and `facebook` (#1877f2); Instagram's gradient as the `bg-instagram` utility in `globals.css` | Approved |
| 2026-12-13 | CGT1: The drawn browser windows' dots are neutral grey (`bg-muted-foreground/40`) instead of macOS red, yellow and green | Approved |
| 2026-12-13 | CGT2: Two shadow tokens, `shadow-mockup` and `shadow-phone`, built from colour tokens with `color-mix()`. The hero phone's darker shadow now uses `shadow-phone` | Approved |
| 2026-12-13 | 3.34: `suppressHydrationWarning` removed from `<html>` and `<body>` (CGT4); `data-scroll-behavior="smooth"` added to `<html>`, so Next.js 16 turns smooth scrolling off while changing pages | Approved |
| 2026-12-13 | SST1: 3.35 creates `lib/sample-store.ts` and `lib/format-price.ts` and switches the four sections that draw the example store (hero mockup, pillars, customer journey, share card) to read from them. Only the sample data changed in those sections | Approved |
| 2026-12-13 | SST2, SST5: Sample prices are numbers in cedis, shown with `formatCedis` ("GH₵248"; two decimals only for pesewas). The order total is calculated from the order lines | Approved |
| 2026-12-13 | SST3, SST4: One short name per product: Ankara Dress (GH₵248), Kente Top (GH₵158), Kente Tunic (GH₵310), Adinkra Earrings (GH₵160) | Approved |
| 2026-12-13 | 3.35: `sampleStoreStats` holds every figure already on the drawn dashboards, including the hero's "Orders 55". The pillars' avatar letter comes from `sampleStore.ownerFirstName` | Approved |
| 2026-12-13 | 3.34 fix: on the dark green dashboard sidebars, the "Overview" icons (hero and pillars) use `text-accent` and the pillars' avatar uses `bg-accent text-primary` (lime on green, 9.45:1). 3.34 had made them `primary`, the same green as the sidebar, so they couldn't be seen | Approved |
| 2026-12-13 | NBT1: The homepage navbar reuses the approved DesktopNavbar and MobileNavbar whole. They, DesktopNavLinks and MobileNavPanel get an optional `links` prop that defaults to `mainNavLinks`, so other pages are unchanged | Approved |
| 2026-12-13 | NBT2: A sticky wrapper in LandingNavbar pins the homepage navbar on desktop too; the approved DesktopNavbar is not sticky on other pages | Approved |
| 2026-12-13 | NBT3: Section links use "/#features" and so on (`landingSectionLinks` in `lib/navigation.ts`); they are never highlighted as the current page | Approved |
| 2026-12-13 | NBT4: LandingNavbar stays in `app/_components/` (homepage only, rule S2), replacing the roadmap's move to `components/layout/` | Approved |
| 2026-12-13 | NBT5: The homepage navbar has a solid white background; the redesign's see-through blur would break the full-height mobile menu's position | Approved |
| 2026-12-13 | 3.36: `NavLink` moved from `lib/navigation.ts` to `lib/types.ts` (rule 7), now that five files use it | Approved |
| 2026-12-13 | HRT1: The homepage hero uses the approved HeroActions unchanged: "Start selling" and "Explore businesses", 48px, stacked on phones and side by side from 640px. The redesign's "Start selling free →" and "Explore marketplace" are gone | Approved |
| 2026-12-13 | HRT2: The hero drawing is split into HeroDashboardMockup, HeroPhoneMockup and HeroOrderToast (their look), placed by HeroProductMockup (their position, passed as `className`), all in `app/_components/` | Approved |
| 2026-12-13 | HRT3: Repeated pieces of the dashboard drawing are drawn by loops over small local lists (sidebar rows, figure cards), and the two charts by a `MiniAreaChart` helper in the same file | Approved |
| 2026-12-13 | HRT4: The drawn sidebar wordmark reads "dwadie.", matching the logo (R7) | Approved |
| 2026-12-13 | 3.37: The hero badge is a `<p>` (like the approved HeroBadge), with the redesign's look and wording | Approved |
| 2026-12-13 | PLT1: Pillar 2 has a visible `<h3>` "2. Your All-in-One Seller Dashboard" above its window, styled like pillar 1's title (16px gap before the window). The screen-reader-only `<span>` is gone | Approved |
| 2026-12-13 | PLT2: The two pillar drawings are PillarStorefrontMockup (the phone, layout passed as `className`) and PillarDashboardMockup (the window), in `app/_components/`; both stay hidden from screen readers | Approved |
| 2026-12-13 | PLT3: The dashboard drawing's sidebar rows and figure cards are drawn by loops over small local lists; the chart's gradient id is `pillarPerformanceGradient` | Approved |
| 2026-12-13 | PLT4: The pillar dashboard's drawn wordmark reads "dwadie.", matching the logo (R7) | Approved |
| 2026-12-13 | PLT5: The pillars section's unbuilt features are placeholder copy, listed under R9 in Open items | Approved |
| 2026-12-13 | JRT1: The three How-it-works phone drawings are JourneyBrowsePhone, JourneyCartPhone and JourneyChatPhone, one per file in `app/_components/`, each with its own status bar; all stay hidden from screen readers | Approved |
| 2026-12-13 | JRT2: CustomerJourneySection draws each step with a local `JourneyStep` helper (phone, title, description) and the arrows with a local `JourneyArrow`; the steps stay plain blocks with numbered headings, not a list | Approved |
| 2026-12-13 | JRT3: The "Create & Launch in 3 Simple Steps" panel is an `<ol role="list">`; the number circles are hidden from screen readers, which hear a hidden "Step N:" instead (as in 3.20/3.21) | Approved |
| 2026-12-13 | JRT4: The launch panel's step descriptions use `text-foreground/70` (5.60:1 on the pale green) instead of `text-muted-foreground` (4.15:1) | Approved |
| 2026-12-13 | JRT5: Step 2's description says to tap "Order on WhatsApp", matching the drawn button | Approved |
| 2026-12-13 | JRT6: "Sign up in 60 seconds" and "Upload photos, prices & stock" are placeholder copy, listed under R9 in Open items | Approved |
| 2026-12-13 | BGT1: The homepage background is the "Morning mint" gradient, top to bottom: page background (cream) 0%, surface (white) 30%, primary-soft (pale green) 60%, page background 100%. Only existing colour tokens. It is the `bg-morning-mint` utility in `app/globals.css`, used once on the homepage wrapper in `app/page.tsx`; other pages keep the plain page background | Approved |
| 2026-12-13 | BGT2: `--color-muted-foreground` changes from #64756c to #5b6c63 across the site, so grey text passes AA on every gradient colour (5.57:1 on white, 5.22:1 on cream, 4.74:1 on pale green). This replaces the #64756C in earlier decisions (NL2, BC2, SH2, HD3, ES2, BU5, 3.18 and others), which stay as history | Approved |
| 2026-12-13 | BGT3: The hero and the pillars band keep their own backgrounds; the navbar and footer are unchanged. The gradient shows only where a section has no background of its own | Approved |
| 2026-12-13 | TST1: The invented testimonial is removed (R4). The share card sits alone, centred, at most 672px wide, with its inside layout unchanged | Approved |
| 2026-12-13 | TST2: `public/images/landing/testimonial-abena.jpg` is deleted; it was never committed. R10 now covers the 4 product photos only | Approved |
| 2026-12-13 | TST3: The share card heading is an h2 with the same look, and labels the section (the old section label is gone) | Approved |
| 2026-12-13 | TST4: CopyLinkButton (client): visible "Copy"; tick and "Copied" only when the copy worked; "Couldn't copy" when it failed; back to "Copy" after 2 seconds, timer restarted on each click and stopped on leaving; an always present hidden status area announces the result; at least 44px tall; no `title` tooltip. The section itself is server code | Approved |
| 2026-12-13 | TST5: The four app icons are hidden from screen readers, with a hidden sentence "Share it on WhatsApp, Instagram, TikTok and Facebook." instead; they live in ShareAppIcons | Approved |
| 2026-12-13 | TST6: The decorative QR drawing lives in SampleQrCode; its dark squares are listed once by a plain loop; the pattern is unchanged and does not scan | Approved |
| 2026-12-13 | TST7: The section file is `ShareLinkSection.tsx` (export `ShareLinkSection`), imported by `app/page.tsx` | Approved |
| 2026-12-13 | PFT1: Pricing and FAQ are two files, PricingSection and FaqSection in `app/_components/`; PricingAndFaqSection is deleted | Approved |
| 2026-12-13 | PFT2: The plans come from `samplePricingPlans` (GH₵0, GH₵49 recommended, GH₵129, approved features and labels, a description on every plan, buttons to /sign-up) and the questions from `sampleFaqs` (5 placeholder questions). The redesign's inline plans ("GHC") and its 4 FAQ answers with unconfirmed claims are gone | Approved |
| 2026-12-13 | PFT3: The recommended plan's pill says "Recommended" instead of "Most Popular", with the redesign's dark green look | Approved |
| 2026-12-13 | PFT4: The plan buttons are the approved ButtonLink, 48px tall: primary for the recommended plan, outline for the others | Approved |
| 2026-12-13 | PFT5: Each FAQ card's padding sits on its question row, so the whole top of the card opens it (at least 44px tall); `group-open:pb-3` keeps the 12px gap above the answer | Approved |
| 2026-12-13 | PFT6: Pricing card styles are named, chosen with a plain `if` in a local PlanCard helper; a note at the top of PricingSection marks the plans as mock pricing from `lib/pricing.ts` | Approved |
| 2026-12-13 | CTT1: The banner button is the approved ButtonLink, secondary (lime), 48px tall, with its arrow 8px from the text, a small shadow and a lime focus outline (as in FinalCtaSection, 3.27) | Approved |
| 2026-12-13 | CTT2: The banner button's label and address come from `authLinks.startSelling`: "Start selling", /sign-up ("now" dropped), like the hero | Approved |
| 2026-12-13 | CTT3: LandingCtaBanner's class lists are named, commented styles; the layout is unchanged | Approved |
| 2026-12-13 | CTT4: "No credit card required" and "Free forever starter plan" are placeholder copy, listed under R9 in Open items (with "5 minutes", already there) | Approved |
| 2026-12-13 | FTT1: The homepage footer's five social links (all to `#top`, no real accounts) are removed; it shows no social icons until official accounts exist | Approved |
| 2026-12-13 | FTT2: The homepage footer uses the approved Logo, green, `size="sm"`: "dwadie.", 25px, in a 44px link named "Dwadie home" (R7) | Approved |
| 2026-12-13 | FTT3: The homepage footer's section links are `landingSectionLinks` (`/#features` and so on), the navbar's list, as Next.js links | Approved |
| 2026-12-13 | FTT4: The homepage footer's right column shows `legalLinks` (Privacy policy, Terms of service) above "© {copyrightYear} Dwadie. All rights reserved." (R6) | Approved |
| 2026-12-13 | FTT5: LandingFooter stays in `app/_components/` (homepage only, rule S2, like NBT4), replacing the plan to move it to `components/layout/` | Approved |
| 2026-12-13 | FTT6: LandingFooter's class lists are named, commented styles; the tagline is marked as placeholder copy (R9). Small layout follow ups of the bigger logo: the middle and right columns start 12px down from 768px, level with the logo's middle; the tagline's 8px top margin is dropped, because the logo's 44px link already leaves that room | Approved |
| 2026-12-13 | ACT1: The hero description's dash is replaced by a comma ("...WhatsApp orders, with zero transaction fees."); the page's visible text has no dashes or emojis | Approved |
| 2026-12-13 | ACT2: The unused `id="top"` is removed from the homepage wrapper (its only users were the fake footer social links, removed in 3.43) | Approved |
| 2026-12-13 | ACT3: The `/dev/components` introduction says the homepage uses its own sections in `app/_components` and the landing components there are kept for later pages (R8) | Approved |
| 2026-12-13 | ACT4: Open items updated: what is left of the redesign (R9, R10, branch), the homepage's own navbar and footer, and the list of approved components not on the homepage (R8) | Approved |
| 2026-12-13 | ACT5: Final homepage check: typecheck, lint, build, heading order, section ids against links, no dashes or emojis in visible text, no GHC or #top, no unused files in `app/_components/`, LF in new files | Approved |
| 2026-12-13 | HFT1: Below 640px the hero drawing hides the dashboard and shows the phone with the WhatsApp notification over its lower right corner; the hero on a 390px phone shrinks from 1,628px to 1,094px tall. From 640px the drawing is unchanged | Approved |
| 2026-12-13 | HFT2: The hero text and drawing sit side by side only from 1280px, in two equal halves (588px each); below 1280px the drawing goes under the text. The heading keeps its 3 lines from 640px up (measured at 640, 820, 1024, 1280 and 1440px); on phones it wraps to 5 | Approved |
| 2026-12-13 | HFT3: The hero dashboard drawing's title is just "Overview", like the pillars drawing; the old title had the store name after a dash | Approved |
| 2026-12-13 | HFT4: The hero notification's title is "New order from your store" (was "New order from Dwadie!") | Approved |
| 2026-12-13 | HFT5: The hero's badge, heading words, description, buttons, colours and drawing looks are unchanged, and so is the desktop arrangement of the three drawings | Approved |
| 2026-12-13 | BGI1: The hero badge icon is a filled lightning bolt (12px, dark green) in a 20px lime circle, standing for speed to match "5 minutes"; dark green on lime is 9.45:1 | Approved |
| 2026-12-13 | BGI2: The badge icon is decorative and hidden from screen readers; the badge text, border and shadow are unchanged, and its padding is adjusted so the pill stays 28px tall | Approved |
| 2026-12-13 | BGI3: Named, commented styles for the circle and the bolt replace the old star style; only the hero section file changes | Approved |
| 2026-12-13 | PBG1: The homepage background is one continuous blend of brand colours (owner asked for blended colours, not a single colour): a base from cream through white and light mint to primary-soft, with soft glows on top (lime 35% top right behind the hero, pale green on the left around How it works, lime 30% on the right around Pricing). Glow sizes in pixels, positions in percent of the page. No new colour value; grey text is at least 4.62:1 everywhere | Approved |
| 2026-12-13 | PBG2: No homepage section has a background of its own: the hero's diagonal gradient and bottom line, the pillars' white band and bottom line, and the footer's grey are removed; the footer keeps its top line | Approved |
| 2026-12-13 | PBG3: The pillar cards (were cream), the launch steps panel and the Growth pricing card (were pale green) are white, so they stand out from the mint page | Approved |
| 2026-12-13 | PBG4: The navbar stays solid white (it is pinned while the page scrolls, NBT5); other pages keep their plain background; text, layout and spacing are unchanged | Approved |
| 2026-12-13 | PLR1: The pillar cards stack below 1280px and sit side by side from 1280px, like the hero, so at 1024px the title stays on one line and the dashboard drawing's labels stop wrapping; side by side they stretch to the same height | Approved |
| 2026-12-13 | PLR2: Both cards use one PillarCard helper with the same layout: title, one line description, three points, then the drawing pushed to the bottom edge (mt-auto); the phone drawing is centred, the dashboard drawing uses the full width; padding 24px, 32px from 640px | Approved |
| 2026-12-13 | PLR3: The separate row of three points under the cards is removed and its points moved into the cards. Storefront: "Brand your store with your logo & colors", "Custom link dwadie.co/amasfashion", "Easy Add to Cart and instant checkout" ("Branded mobile storefront with banner" and "Product catalog" dropped). Dashboard: "Manage products & inventory instantly from your phone or PC", "Receive automated order summaries on WhatsApp", "Track store views and WhatsApp clicks" (new) | Approved |
| 2026-12-13 | PLR4: Card descriptions: "A shop of your own that customers open from one link." and "Everything you need to run your store, in one place." | Approved |
| 2026-12-13 | PLR5: All six pillar points stay placeholder copy under R9; "Track store views and WhatsApp clicks" is added to R9 | Approved |
| 2026-12-13 | PLR6: The points are 14px with 16px dark green ticks like Pricing, hidden from screen readers; the lists keep role="list" for Safari; the descriptions are grey, 5.57:1 on the white card | Approved |
| 2026-12-13 | PLR7: The dashboard drawing's "Store performance" chart is hidden below 640px, where it was too small to read | Approved |
| 2026-12-13 | PLR8: The section heading and subheading, the drawings' look (apart from the chart on phones), the white cards, the page background and id="features" are unchanged | Approved |
| 2026-12-13 | HWR1: The cart and chat phones are 260px tall (were 252px), like the browsing phone, so the three step titles sit level | Approved |
| 2026-12-13 | HWR2: Two small labels say whose steps are whose: "For your customers" above the phones and "For you" above the panel heading; 12px semibold capitals with wider letter spacing, dark green, read by screen readers | Approved |
| 2026-12-13 | HWR3: The seller panel's number circles are lime with dark green numbers (9.45:1), so the two lists look different; the connecting line is unchanged | Approved |
| 2026-12-13 | HWR4: Below 640px the three phone drawings are shown at 85% with CSS zoom, which also shrinks the space they take up | Approved |
| 2026-12-13 | HWR5: Below 768px the panel's steps are rows (circle on the left, text beside it, left aligned, the group centred in the panel); from 768px they stay three centred columns joined by the line | Approved |
| 2026-12-13 | HWR6: The step titles and descriptions use text-balance so lines are even and no word is left alone; descriptions are up to 280px wide (were 250px) | Approved |
| 2026-12-13 | HWR7: The subheading is "How your customers order from you, step by step." (was "The Seamless Customer Journey"); step 2 quotes the button in curly double quotes like the chat drawing | Approved |
| 2026-12-13 | HWR8: The heading, the phone drawings' look, the arrows, the white panel, all step titles and subtitles, the R9 claims and id="how-it-works" are unchanged | Approved |
| 2026-12-13 | SLR1: "One link. Share it everywhere." is the section heading, centred, the same size as the other section headings, still the h2 that labels the section, with one centred grey sentence under it | Approved |
| 2026-12-13 | SLR2: The space above the section is 56px on phones and 72px from 640px (was 28px), like Pricing and FAQ | Approved |
| 2026-12-13 | SLR3: The card is centred, up to 768px wide (was 672px), 32px under the description, padding 24px and 32px from 640px; link pill and icons on the left, QR code and caption on the right; the QR side is hidden below 640px so the whole link shows on phones | Approved |
| 2026-12-13 | SLR4: The description reads "Put your store link in your WhatsApp status, Instagram bio and TikTok profile, or print the QR code for your shop counter." It is placeholder copy under R9 (it implies a printable QR code) | Approved |
| 2026-12-13 | SLR5: A small grey "Works on" sits before the app icons, inside the hidden row, so screen readers still hear only the sentence "Share it on WhatsApp, Instagram, TikTok and Facebook." | Approved |
| 2026-12-13 | SLR6: The QR drawing has the caption "Your store's QR code" (11px, grey); drawing and caption are hidden from screen readers together; the drawing still does not scan (TST6) | Approved |
| 2026-12-13 | SLR7: The copy button's behaviour and look, the app icons and the QR pattern are unchanged; the button still copies the example link | Approved |
| 2026-12-13 | PRF1: A grey sentence under "Transparent Pricing": "Start free and upgrade as your store grows. No transaction fees on any plan." The fees claim is placeholder copy under R9 | Approved |
| 2026-12-13 | PRF2: Starter's period is "forever" (was "/ month"), so it reads "GH₵0 forever", matching the final banner's "Free forever starter plan" | Approved |
| 2026-12-13 | PRF3: "Everything in Starter" and "Everything in Growth" come first in their plans' lists; no feature wording changes | Approved |
| 2026-12-13 | PRF4: From 768px to 1023px the cards have 20px padding (24px on phones, 28px from 640px to 767px and from 1024px); descriptions and features use text-balance so wraps are even. Measured: at 820px "Featured in category listings" cannot fit one line, so it wraps evenly instead | Approved |
| 2026-12-13 | PRF5: The heading, the cards' look, the pill, the Growth outline, the buttons and the mock prices (R5) are unchanged; /dev/components shows the same plan data and now also reads "GH₵0 forever" | Approved |
| 2026-12-13 | LCS1: LocationSelector's button shows a 20px dark green map pin, "Shopping in" (12px grey) over the chosen location (14px semibold), and a 16px chevron that turns over while the panel is open | Approved |
| 2026-12-13 | LCS2: The button is at least 44px tall with 8px corners, grey on hover, the global green outline on keyboard focus, at most 220px wide; a long location is cut short with an ellipsis | Approved |
| 2026-12-13 | LCS3: The panel is white with a 1px border, 12px corners and the Dropdown's shadow, 240px wide; it uses the Popover API and opens 4px below the button at its left edge with CSS anchor positioning, flipping above when there is no room; browsers without anchor positioning centre it | Approved |
| 2026-12-13 | LCS4: Each location is a 44px row in 14px text; the chosen row is semibold with a dark green tick; choosing a row updates the button and closes the panel | Approved |
| 2026-12-13 | LCS5: Disclosure pattern, not a menu: the rows are plain buttons reached with Tab; focus moves to the chosen row on opening; Esc, a click outside or tabbing out closes the panel and focus returns to the button. The button's name is "Shopping in [place], change location" (aria-label, starting with the visible words), with aria-expanded; the chosen row has aria-current="true"; the list is named "Locations" | Approved |
| 2026-12-13 | LCS6: The locations are in `lib/locations.ts`: "All of Ghana" (the default), Accra, Kumasi, Tamale, Takoradi, Cape Coast, Ho, Koforidua and Sunyani. Real cities only | Approved |
| 2026-12-13 | LCS7: Client Component that remembers the chosen location, with optional `defaultLocation` and `onLocationChange` props; for now the choice filters nothing | Approved |
| 2026-12-13 | LCS8: No approved component changes; the Dropdown is not reused because its trigger is a fixed Button or IconButton | Approved |
| 2026-12-13 | MS1: MarketplaceSearch is a 48px field with 12px corners, a muted background and no border at rest, 16px dark text (which also stops iPhones zooming in) and the placeholder "Search products or businesses" in grey (4.93:1 on the muted background) | Approved |
| 2026-12-13 | MS2: Hover shows the form fields' grey border; keyboard focus turns the field white with a dark green border and the global green outline on that border, as the approved Input does | Approved |
| 2026-12-13 | MS3: A 20px grey search icon sits 16px from the left. The field fills the space it is given; the header (4.6) sets its width at each screen size. A placeholder or text too long for the field ends with an ellipsis instead of being cut mid-word | Approved |
| 2026-12-13 | MS4: A form with role="search", so screen readers can jump to it. The field is named "Search products or businesses", the same words as the placeholder; icons are hidden from screen readers | Approved |
| 2026-12-13 | MS5: No separate Search button: Enter and the phone keyboard's search key (enterKeyHint) run the search, which keeps the header compact on phones | Approved |
| 2026-12-13 | MS6: The clear button is the approved 44px IconButton with a 20px X, named "Clear search", shown only while there is text; it empties the field and puts focus back in it. The X that Chrome and Safari add to search fields is hidden. Browser autofill is off, because 4.3 shows its own suggestions | Approved |
| 2026-12-13 | MS7: Client Component with optional defaultQuery, onSearch (called on Enter with the text trimmed, never for an empty search) and onQueryChange (every change, for 4.3). No results page or navigation yet; that choice waits for 4.27 | Approved |
| 2026-12-13 | MS8: The approved Input is not reused, because it is a white field with a visible label above it. No approved component changes. A small preview file shows the last search on the preview page | Approved |
| 2026-12-13 | SG1: SearchSuggestions is a white panel with a 1px border, 12px corners and the Dropdown's shadow, the full width of the search field and 4px below it, above the page content (z-30) and under the mobile navigation; it scrolls when taller than 60% of the screen | Approved |
| 2026-12-13 | SG2: "Products" and "Businesses" headings in 12px semibold grey. 48px rows with 8px corners: a 32px grey square with a 16px dark green icon (shopping bag or shop), the name in 14px and a 12px grey detail line ("Fashion" for a product, "Food & Drinks, Kumasi" for a business). Long names end with an ellipsis. Hover is grey; the arrow-key highlight is grey with a 2px dark green edge inside the row | Approved |
| 2026-12-13 | SG3: A name matches when it contains the typed text, whatever the capital letters; at most 4 products and 3 businesses, in the source's order; an empty group is left out; no matches shows "No suggestions for “…”". Only spaces shows no panel | Approved |
| 2026-12-13 | SG4: Combobox pattern: focus never leaves the field. Typing opens the panel; Down and Up move the highlight across both groups (stopping at the last row; Up from the first row returns to plain typing); Enter chooses the highlighted row, or searches when none is; Down on a closed panel opens it again; Esc, Tab, a click outside, choosing, the clear button and Enter close it. A press inside the panel keeps focus in the field | Approved |
| 2026-12-13 | SG5: The field gets role="combobox", aria-autocomplete="list", aria-expanded, aria-controls and aria-activedescendant; the panel is a listbox named "Search suggestions" with two groups named by their headings; each row is an option named "Name, detail". A hidden status line says "7 suggestions" or "No suggestions" | Approved |
| 2026-12-13 | SG6: Sample data in `lib/search-suggestions.ts`: 10 invented products (the 3 from the marketplace wireframe, the homepage example store's 4 reused by name, and Shea Butter Cream, Jollof Spice Mix and Woven Basket) and the homepage's 4 invented businesses, reused. No prices, photos or discounts, so nothing new needs confirming | Approved |
| 2026-12-13 | SG7: Choosing a suggestion puts its name in the field, closes the panel and calls the optional onSuggestionSelect with it. Nothing opens a page yet; 4.27 decides that. Icons instead of photos until photos are confirmed (R10); the typed text is not shown in bold; no suggestions on an empty field | Approved |
| 2026-12-13 | SG8: The approved MarketplaceSearch (4.2) was changed, with the owner's approval, to run the panel: new optional suggestionSource and onSuggestionSelect props. Without suggestionSource it works exactly as approved in 4.2 (checked: the 4.2 previews have no combobox labels) | Approved |
| 2026-12-13 | CI1: CartIcon is a 24px shopping bag in dark text colour, centred in a 44px tap area with 10px corners (the IconButton's shape), grey on hover and while pressed, with the global green outline on keyboard focus | Approved |
| 2026-12-13 | CI2: The count is an 18px dark green circle with white 11px semibold numbers and a 2px white ring, at the bag's top right corner, 2px in from the tap area's edges. Dark green rather than lime, because lime on the white header is about 1.2:1 and easy to miss | Approved |
| 2026-12-13 | CI3: Two digits stretch the circle into a short pill; above 99 it shows "99+". An empty cart (below 1) shows no count | Approved |
| 2026-12-13 | CI4: A link, not a button, to `/cart` by default (an `href` prop can change it); that page doesn't exist yet. Named "Cart, empty", "Cart, 1 item" or "Cart, 3 items", always with the real number; the bag and the count are hidden from screen readers | Approved |
| 2026-12-13 | CI5: Server Component with optional `count` (default 0), `href` and `className`; the count is passed in, keeping the cart comes later. The approved IconButton is not reused (a button with 20px icons and no room for a count); no approved component changes | Approved |
| 2026-12-13 | CA1: CustomerAccountButton is a 44px round button holding the approved 40px Avatar, 2px from its edge: the shopper's photo or initials when signed in, the grey person icon when signed out. Hover shows a 2px grey ring round the picture; the global green outline on keyboard focus | Approved |
| 2026-12-13 | CA2: It opens the approved Dropdown menu, lined up with the button's right edge, because the button sits at the right of the header | Approved |
| 2026-12-13 | CA3: Signed out, the menu has "Sign in" and "Create account"; signed in, "My orders", "Account settings", a separator and "Sign out" (an action calling the optional onSignOut). These rows are suggestions to confirm: orders happen on WhatsApp, so whether shoppers see orders on Dwadie is open. No "Saved items", because no wishlist is in any brief | Approved |
| 2026-12-13 | CA4: Placeholder shopper addresses, separate from the businesses' /sign-in and /sign-up: /account/sign-in, /account/sign-up, /account/orders and /account/settings. The pages don't exist yet | Approved |
| 2026-12-13 | CA5: The button is named "Account" when signed out and "Account, Ama Mensah" when signed in; the Dropdown adds "menu button" and whether it is open. The Avatar is decorative, so the name isn't read twice. No name inside the menu for now | Approved |
| 2026-12-13 | CA6: The approved Dropdown (2.13) was changed, with the owner's approval: a new optional triggerContent prop makes the trigger a round 44px button showing that content, named by label, aligned to the top of its line so a photo leaves no 4px gap below it. Without it every Dropdown looks and works as before. The preview's photo is the existing abstract placeholder (avatar-sample.svg), not a product photo | Approved |
| 2026-12-13 | MH1: MarketplaceHeader is white with a 1px light grey line along the bottom, inside PageContainer (the usual page width and side padding). It arranges the Logo, LocationSelector, MarketplaceSearch with suggestions, CartIcon and CustomerAccountButton | Approved |
| 2026-12-13 | MH2: From 768px, one 76px row: logo (120px from 1024px, 100px below), location, the search filling the middle up to 672px, then the cart and account 4px apart at the right edge, 16px between the parts. Below 768px, two rows (124px plus the line): row 1 is 64px with the logo on the left and the location on the right; row 2 is the search with the cart and account beside it, 8px apart, 12px above the line. The search is 228px wide at 360px | Approved |
| 2026-12-13 | MH3: The code order is the reading order at every width (logo, location, search, cart, account), so the Tab order matches the screen. Phones use two row boxes; from 768px md:contents removes them so the parts form one flex row. No hidden copies | Approved |
| 2026-12-13 | MH4: Not sticky for now: at 124px on phones it would take a lot of the screen, and the bottom navigation (4.26) may also take room. Decided in 4.27 with real page content. The cart and account stay in the header on phones; 4.27 can hide them there if the bottom navigation gets its own | Approved |
| 2026-12-13 | MH5: Server Component with plain data props only: cartCount, customer, suggestionSource, defaultLocation and className. No actions are connected yet; searching, choosing a suggestion, changing location and signing out do only what each part does on its own | Approved |
| 2026-12-13 | MH6: The approved LocationSelector (4.1) was changed, with the owner's approval: its panel can also flip sideways (position-try-fallbacks flip-block, flip-inline, both), so on phones, where the header puts the button at the right edge, the panel lines up with the button's right edge instead of running off the screen. Where there is room, as in the 4.1 preview, it opens exactly as before | Approved |
| 2026-12-13 | CP1: CategoryPill is 36px tall with fully round ends, 16px either side of the text, 14px medium text that never wraps; it keeps its width inside a scrolling row. Keyboard focus shows the global green outline 2px outside the pill | Approved |
| 2026-12-13 | CP2: Not selected: white, 1px light grey border (#e2e8e3), dark text; on hover a grey background and the form fields' darker grey border (#829189). Selected: dark green (#113f36) with white text (about 12:1), the darker green on hover, like the approved Button. Filled against outlined, so the state isn't shown by colour alone | Approved |
| 2026-12-13 | CP3: The pill looks 36px tall but taps and clicks count within 44px: an invisible layer reaches 4px above and below it | Approved |
| 2026-12-13 | CP4: A toggle button with aria-pressed ("Fashion, pressed"), not a link, because the pills filter the product list on the same page. Clicking, Enter or Space calls the optional onSelect | Approved |
| 2026-12-13 | CP5: No state of its own: selected is passed in, so 4.8 keeps only one category selected. Props: label, selected (default false), onSelect and className. No icons or counts. No "use client" needed, like the approved IconButton | Approved |
| 2026-12-13 | MC1: MarketplaceCategories lays out the approved CategoryPill, unchanged, "All" first and then each category, 8px apart, never squeezed or wrapped. When all fit they start at the left, in line with the page text | Approved |
| 2026-12-13 | MC2: Scrolling follows the approved homepage CategoryList (3.15): the row scrolls sideways inside itself, never the page; edge to edge on phones (negative margins matching PageContainer's padding, so it must sit directly inside PageContainer) with matching scroll padding, so Tab scrolls a partly hidden pill fully into view; a thin scrollbar for mouse users; 4px above and below, making the row 44px, so the pills' tap areas and focus outlines are not cut off | Approved |
| 2026-12-13 | MC3: No snapping (it feels jumpy on small pills), no fades or arrow buttons at the edges (a slice of the next pill and the thin scrollbar show there is more), and no automatic scroll to a starting category that is off-screen | Approved |
| 2026-12-13 | MC4: Client Component that remembers the selection: one at a time, "All" by default. The optional onCategoryChange gets the chosen name ("All" means no filter); nothing is filtered yet. Tab moves through every pill (no arrow keys, as in 4.1); the browser scrolls a focused pill into view | Approved |
| 2026-12-13 | MC5: By default it uses the category names from `lib/categories.ts`, the homepage's sample categories, still to be confirmed (CL6), so the two stay in step. An optional categories prop can pass another list. Props: categories, defaultCategory, onCategoryChange and className | Approved |
| 2026-12-13 | MC6: A list named "Categories" (role="list", so Safari keeps announcing it as a list); each pill says whether it is pressed | Approved |
| 2026-12-13 | PB1: PromotionalBanner is dark green (#113f36) with 16px corners, 240px tall from 768px and 180px on phones | Approved |
| 2026-12-13 | PB2: Text on the left (55% from 768px, 60% on phones; 40px or 20px side padding; centred top to bottom), the photo on the right (45% or 40%), full height, cropped to fill and never stretched. The green fades into the photo over its first 48px | Approved |
| 2026-12-13 | PB3: Copy from the wireframe: the heading "Discover something local." (30px bold white from 768px, 20px on phones, about 12:1) and the line "Shop Ghanaian businesses." (16px or 14px pale green #e5efe9, about 10:1). No discounts, dates or offers are claimed; both lines are props | Approved |
| 2026-12-13 | PB4: No button and not a link: the wireframe has none, a 48px button doesn't fit the 180px phone banner with a two-line heading, and there are no pages to go to yet | Approved |
| 2026-12-13 | PB5: Server Component. Props: title, description, imageSrc, imageAlt, preloadImage and className. The photo uses Next.js Image with fill and sizes, lazy by default; preloadImage sets Next.js 16's preload (which replaced priority) for when the banner is the biggest thing at the top; 4.27 decides | Approved |
| 2026-12-13 | PB6: The photo is decorative by default (alt ""), because the heading carries the message; the heading is a level 2 heading. The preview uses the homepage's Ankara Dress photo, already listed under R10, so nothing new needs confirming | Approved |
| 2026-12-13 | PI1: Square (aspect-square), as wide as its container; the card (4.15) and grid (4.16) decide the width. The photo fills the square, cropped to its centre (object-cover), never stretched, so every card looks even | Approved |
| 2026-12-13 | PI2: No corners of its own: the card clips the photo to its 12px corners in 4.15. The preview rounds it (rounded-xl) only so it looks finished | Approved |
| 2026-12-13 | PI3: While loading, a plain pale grey square (#eef2ed) with no pulsing, because a pulse on every card of a grid gets busy. With no photo, or when it fails, the same square shows a 32px image-off icon and "No photo" in 12px muted green grey (#5b6c63, about 4.9:1) | Approved |
| 2026-12-13 | PI4: Client Component, because it must notice in the browser when a photo fails (like the Avatar). It stores the failed address, so a new photo is tried automatically | Approved |
| 2026-12-13 | PI5: Props: src (optional), alt (required), sizes, preload, children and className. Next.js Image with fill, lazy by default. The default sizes match the planned grid: 50vw on phones, 33vw from 768px, 240px from 1024px; 4.16 can pass its own. preload is Next.js 16's replacement for priority, for the top row of products | Approved |
| 2026-12-13 | PI6: Screen readers hear the alt text for a photo (the card passes the product name) and "No photo" for the stand-in. When alt is "", both are hidden | Approved |
| 2026-12-13 | PI7: No zoom on hover, to keep the grid calm; 4.15 can add one later | Approved |
| 2026-12-13 | PI8: A children slot is laid over the photo, so the 4.11 discount badge can sit at the top left without the card wrapping the photo in another box. The preview uses the 4 homepage product photos, already listed under R10, so nothing new needs confirming | Approved |
| 2026-12-13 | DB1: DiscountBadge wraps the approved Badge (2.9), unchanged, in its "brand" colour: a 24px lime pill (#d6f36b) with 12px medium dark green text (#113f36, 9.45:1), matching the homepage's recommended plan badge | Approved |
| 2026-12-13 | DB2: No fabricated discounts. It never takes a percentage: it works it out from the original and current prices, in whole pesewas so decimals can't nudge it, and rounds down so it never claims more than the real saving. It shows nothing at all when the current price is the same or higher, the saving is under 1%, or a price is missing, zero or negative | Approved |
| 2026-12-13 | DB3: The words are "20% off" rather than a minus sign, because they are clearer and screen readers read them as written | Approved |
| 2026-12-13 | DB4: The badge positions itself 8px in from the top left of the photo (absolute top-2 left-2) and goes in ProductImage's children slot (PI8). A className replaces that position if a later layout needs another | Approved |
| 2026-12-13 | DB5: Server Component, no state. Props: originalPrice (optional), currentPrice and className. discountPercentage is exported, so the price (4.12) and card (4.15) can use the same sum | Approved |
| 2026-12-13 | DB6: The preview shows three badges (20% off, 9% off rounded down from 9.7%, and one on the No photo stand-in) and four cases that show nothing. Current prices come from the sample store; the original prices are sample numbers written only in the preview, not added to the sample store | Approved |
| 2026-12-13 | PP1: The current price is semibold near black (#17221e, 16.36:1 on white), 16px on phones and 18px from 768px. The original price is 14px regular muted green grey (#5b6c63, 5.57:1 on white), crossed out, 8px after it on the same baseline; on a very narrow card it drops to the next line instead of squeezing | Approved |
| 2026-12-13 | PP2: The original price shows by exactly the same rule as the DiscountBadge: ProductPrice calls the badge's discountPercentage and shows it at 1% or more, so the badge and the crossed-out price can never disagree. DiscountBadge is unchanged | Approved |
| 2026-12-13 | PP3: Prices use the approved formatCedis ("GH₵248", "GH₵24.50"), the same as the homepage. Near black rather than dark green, because green is used for buttons and selected states and could make the price look tappable | Approved |
| 2026-12-13 | PP4: Server Component, no state, one paragraph. Props: currentPrice, originalPrice (optional) and className. A current price that is not a real number, or is negative, shows nothing rather than "GH₵NaN"; zero shows "GH₵0" | Approved |
| 2026-12-13 | PP5: A line through text is not read out, so a hidden ", was " makes screen readers hear "GH₵248, was GH₵310" instead of two prices with no way to tell which is current | Approved |
| 2026-12-13 | PP6: The preview shows no discount, discounted, rounded down, pesewas and under 1% on a white surface, and two 156px boxes, the narrowest phone card: one where both prices fit on one line and one where the original drops to the next line. The original prices are the same preview-only sample numbers as 4.11 | Approved |
| 2026-12-13 | PA1: A 12px medium label on one line with a 6px dot 6px before the words; no pill, so it does not crowd the card next to the discount pill. Text uses the darker shades the approved Badge uses: in stock #166534 (7.13:1 on white), low stock #92400e (7.09:1), out of stock #b91c1c (6.47:1); the dots use the base colours #15803d, #b45309 and #dc2626 | Approved |
| 2026-12-13 | PA2: In stock at 6 or more, low stock at 1 to 5 ("Only 3 left", "Only 1 left"), out of stock at 0. The threshold is a constant in the component; making it a per-seller setting is a later choice. "In stock" is shown too, because shoppers ordering over WhatsApp are often unsure an item is really available. Red for out of stock, the semantic colour the brief asks for | Approved |
| 2026-12-13 | PA3: No fabricated scarcity. It never takes a state: it works it out from the real stock count, and low stock shows the real count. No count (stock not tracked) or a count that is not a whole number shows nothing rather than a guess; below zero (oversold) shows Out of stock | Approved |
| 2026-12-13 | PA4: Meaning is in the words, not only the colour; the dot is decoration and hidden from screen readers, which hear only the words | Approved |
| 2026-12-13 | PA5: Server Component, no state, one paragraph. Props: stockCount (optional) and className. Where it sits on the card is decided in 4.15 | Approved |
| 2026-12-13 | PA6: The preview shows 24, 6, 5, 1, 0 and -2 on a white surface, the two cases that show nothing (no count, 2.5), and the longest label on a 156px box, the narrowest phone card | Approved |
| 2026-12-13 | AC1: A new marketplace component rather than the approved Button, which is 48px tall with wider padding that can't be shrunk cleanly from outside; Button is unchanged. 40px tall, as wide as the card, 10px corners, a 16px shopping bag (the header cart icon's bag) and "Add to cart" in 14px semibold, 6px apart. An invisible layer reaches 44px for tapping. Dark green #113f36 with white words (11.74:1), #0b3029 on hover and press. Keyboard focus uses the standard dark green ring (11.74:1 on a white card): the spec said lime, but the ring sits 2px outside the button on the white card, where lime is only 1.24:1 | Approved |
| 2026-12-13 | AC2: Disabled (out of stock) is pale grey #eef2ed with muted words #5b6c63 (4.92:1), using the native disabled, so it can't be tapped or reached with Tab. The words stay "Add to cart"; the availability label (4.13) says Out of stock | Approved |
| 2026-12-13 | AC3: Screen readers hear "Add to cart, Ankara Dress" (the button's aria-label, so the name reads exactly): the visible words first, so voice control still works, then the product name, so a grid of buttons can be told apart. productName is required | Approved |
| 2026-12-13 | AC4: After a tap the button shows a check and "Added" for 2 seconds, and screen readers hear "Ankara Dress added to cart", so a tap never seems to do nothing. Each tap calls onAdd and restarts the 2 seconds | Approved |
| 2026-12-13 | AC5: Client Component. Props: productName, onAdd (optional), disabled and className. There is no real cart yet: 4.27 decides how it connects to the cart and to the header's cart count | Approved |
| 2026-12-13 | AC6: A client preview, AddToCartButtonPreview, shows a tap counter proving onAdd fires, the disabled state, and the button on a 156px box, the narrowest phone card | Approved |
| 2026-12-13 | PC1: A white card with 12px corners and a 1px #e2e8e3 border, as wide as its grid column. Top to bottom: ProductImage edge to edge, clipped to the corners, with the DiscountBadge at its top left; then, with 12px padding, the name (14px medium near black, at most 2 lines then an ellipsis), the business name (12px muted, one line, 2px below), ProductPrice 8px below and ProductAvailability 4px below | Approved |
| 2026-12-13 | PC2: The add to cart button is pinned to the bottom of the card, at least 12px below, and the card stretches to its grid row, so buttons line up across a row even when names take different numbers of lines | Approved |
| 2026-12-13 | PC3: The approved ProductAvailability (4.13) was changed, with the owner's approval: it now exports isOutOfStock(stockCount), the same rule its label uses. The card disables the button with it, so the label and the button can never disagree. The label looks and behaves as before | Approved |
| 2026-12-13 | PC4: Optional href: the link sits on the product name and its invisible layer stretches over the card, so a tap anywhere opens the product; the button sits above it (z-10) and adds on its own. With a link, the border darkens to #829189 on hover and the keyboard focus ring goes round the whole card. Product pages don't exist yet; 4.27 decides the addresses | Approved |
| 2026-12-13 | PC5: The name is a level 3 heading. The photo is skipped by screen readers (alt ""), because the name is read straight after it. The discount badge is hidden from screen readers in the card (a wrapper; DiscountBadge is unchanged), because it comes before the name and would sound like part of the previous card, and the price already says "GH₵248, was GH₵310"; the rest reads in order: business, price, availability, button | Approved |
| 2026-12-13 | PC6: Not a Client Component itself; the photo and button handle the browser side. Props: product (the new MarketplaceProduct type in lib/types.ts: name, businessName, imageSrc, price, originalPrice and stockCount), href, onAdd, preloadImage, imageSizes and className. Out-of-stock photos are not faded | Approved |
| 2026-12-13 | PC7: The preview shows four cards, 2 across on phones and 4 from 768px: Ankara Dress at 20% off, Kente Top with 3 left, Kente Tunic out of stock, and a basket with no photo, no stock count and a long name. They link to #product-card. Stock counts, the original price, the basket and "Bolga Weavers" are sample data for the preview only | Approved |
| 2026-12-13 | PG1: 2 columns on phones, 3 from 768px, 4 from 1024px and 5 from 1280px, with 16px gaps both ways. Every card in a row is the same height, so the buttons line up. Beside the 256px filter sidebar (4.20), desktop cards stay at least 156px wide, the phone card width already tested | Approved |
| 2026-12-13 | PG2: The grid gives each card's photo its shown width: 50vw on phones, 33vw from 768px, 25vw from 1024px and 240px from 1280px. All photos load lazily: the banner and categories sit above the grid, so preloading cards would slow what shoppers see first; 4.27 can revisit this | Approved |
| 2026-12-13 | PG3: With no products it shows the approved EmptyState: a bag icon, "No products found" and "Try another category or search.", with the wording and heading level as props, because 4.27 may only put approved parts together | Approved |
| 2026-12-13 | PG4: Server Component, a list (role="list") labelled "Products" by default. Props: products, label, onAddProduct (called with the product), emptyTitle, emptyDescription, emptyHeadingLevel and className. A function is passed to each card only when onAddProduct is given, so a server page can use the grid | Approved |
| 2026-12-13 | PG5: The approved MarketplaceProduct type (4.15) was changed, with the owner's approval: a required id, because two shops can sell products with the same name, and an optional href, the product's page, which the grid passes to its card. ProductCard is unchanged; the 4.15 preview cards got ids | Approved |
| 2026-12-13 | PG6: lib/sample-marketplace.ts holds 10 sample products for this preview and the marketplace page (4.27): Ama's Fashion's 4 products with the homepage photos (R10), and 6 without photos from the sample businesses plus Bolga Weavers. Prices, original prices and stock are mock numbers (R5); no product pages, so no addresses yet | Approved |
| 2026-12-13 | PG7: The preview shows the grid at full width, beside a 256px stand-in for the filter sidebar (32px gap, from 1024px), and the empty state | Approved |
| 2026-12-13 | FC1: A new marketplace component rather than the approved Checkbox (2.6), whose 20px box and 16px label are fixed; it draws the box the same way at the brief's sizes, and Checkbox is unchanged | Approved |
| 2026-12-13 | FC2: An 18px box with 4px corners and a 2px #829189 edge, white inside; checked is a #113f36 fill with a 12px white tick. A 14px near black label 10px after it, wrapping with the box on its first line. The count is 14px muted (#5b6c63, 5.57:1 on white), right-aligned, with equal-width digits and commas in large numbers ("1,250") | Approved |
| 2026-12-13 | FC3: The whole row is a label, so clicking anywhere ticks the box. 36px tall with a mouse, 44px on touch screens. Hover darkens the box edge, focus uses the standard dark green ring, disabled fades to 50%, as on the approved Checkbox | Approved |
| 2026-12-13 | FC4: Server-compatible, no state of its own: a real native checkbox, so keyboards, Space, forms and screen readers work as standard. Props: label, count (optional), every native checkbox setting (checked, defaultChecked, onChange, name, value, disabled) and className; 4.20 decides which options are ticked | Approved |
| 2026-12-13 | FC5: Options with 0 matches stay usable and show "0" rather than being hidden or disabled, so options don't jump around and a zero choice is easy to undo; the grid's "No products found" explains it. A count that is negative or not a whole number isn't shown | Approved |
| 2026-12-13 | FC6: Screen readers hear "Fashion, 24 items" ("1 item" for one): the checkbox carries that full name, and the bare number is hidden from them | Approved |
| 2026-12-13 | FC7: The preview shows a 256px white panel, the sidebar's width, with a Category group (the 8 sample categories: one ticked, counts up to 1,250, one at 0, one disabled, one with no count) and a Business group with a long wrapping name and a count of 1. Counts are sample numbers | Approved |
| 2026-12-13 | PR1: Two 44px boxes side by side, 8px apart, labelled Minimum and Maximum above, with a muted GH₵ inside each on the left. 16px text so iPhones don't zoom. Placeholders 0 and Any | Approved |
| 2026-12-13 | PR2: Accepts whole cedis or up to 2 decimals (50, 49.99). Commas, spaces and a typed GH₵ or ₵ are ignored. After checking, the box is tidied (1,000 becomes 1000) | Approved |
| 2026-12-13 | PR3: Two messages, in 14px red under the boxes, shown only after Enter or leaving a box, never while typing: "Enter prices in cedis, like 50 or 49.99." and "The minimum is more than the maximum." The boxes concerned get a red border, aria-invalid and aria-describedby | Approved |
| 2026-12-13 | PR4: Client Component. It keeps what is being typed and hands the range to the page only on Enter or leaving a box, and only when it is valid and changed, so the grid doesn't jump with every key. Clear all from outside resets the boxes | Approved |
| 2026-12-13 | PR5: Screen readers hear "Minimum price in cedis" and "Maximum price in cedis"; the GH₵ sign itself is hidden from them. Number keyboard on phones (inputMode decimal) | Approved |
| 2026-12-13 | FS1: One filter group: a 14px semibold heading row with 16px above and below, a 16px chevron that turns when open, the options with 16px under them, and a 1px line under each group except the last | Approved |
| 2026-12-13 | FS2: The options sit in a group named by the heading, so screen readers hear "Price, group" | Approved |
| 2026-12-13 | FS3: Every group starts open, so all filters are visible; defaultOpen can start one closed | Approved |
| 2026-12-13 | FS4: Server-compatible, built on the browser's details and summary like the approved FaqItem: clicks, Enter, Space and the expanded state work with no JavaScript | Approved |
| 2026-12-13 | FB1: The sidebar is a 256px white panel with 12px corners, a light border and 16px sides, with a "Filters" heading (16px semibold) | Approved |
| 2026-12-13 | FB2: Three groups: Price, Availability ("Hide out of stock") and Business. No category group: the category pills (4.8) already choose the category, and two places for one choice could disagree | Approved |
| 2026-12-13 | FB3: "Clear all" is a 14px dark green text button with a 44px tap area, shown only when a filter is on | Approved |
| 2026-12-13 | FB4: The three groups are exported on their own as FilterGroups, so the mobile sheet shows exactly the same controls | Approved |
| 2026-12-13 | FB5: Client Component. Filters apply as soon as they change (price on Enter or leaving the box). The page keeps the filters, so the sidebar and the sheet always agree. Each count says how many products that option would show given every other choice, and businesses at 0 stay in the list (lib/marketplace-filters.ts) | Approved |
| 2026-12-13 | SC1: A new component rather than the approved Select, which is 48px with its label above for forms: a 44px outlined select with "Sort by" beside it, 16px text on phones and 14px from 768px. Select is unchanged | Approved |
| 2026-12-13 | SC2: Three orders the data supports: Recommended (the list's own order), lowest price first and highest price first. No Newest or Best rated, as products have no dates or ratings yet. Equal prices keep their order | Approved |
| 2026-12-13 | SC3: Short labels, "Lowest price" and "Highest price": with "Price: high to low" the filter button, "Sort by" and the select made a 360px page 6px too wide | Approved |
| 2026-12-13 | SC4: Client Component; it reports the chosen order to the page | Approved |
| 2026-12-13 | MF1: A 44px outlined button, 10px corners, white, a 20px sliders icon and "Filters" in 14px medium | Approved |
| 2026-12-13 | MF2: When filters are on, a 20px dark green circle with the number of filters on (price range 1, hide out of stock 1, each business 1) | Approved |
| 2026-12-13 | MF3: Screen readers hear "Filters, 2 on"; the bare number is hidden from them. aria-haspopup dialog and aria-expanded tell them it opens the sheet | Approved |
| 2026-12-13 | MF4: Server-compatible: a real button; the page passes onClick. Shown below 1024px only | Approved |
| 2026-12-13 | MS1: A new component rather than the approved Modal, which is centred: a full width white sheet from the bottom, 16px top corners, at most 85% of the screen tall, with the "Filters" heading and a close button, scrolling controls, and a footer that stays put with "Clear all" and the main button. Built on the native dialog like Modal: the page behind can't be reached, Esc closes, focus starts on the close button and returns to the Filters button. Modal is unchanged | Approved |
| 2026-12-13 | MS2: Slides up over 200ms when opening and down when closing; instant with reduced motion | Approved |
| 2026-12-13 | MS3: Changes apply straight away, as in the sidebar; there is no Apply step to forget. The main button closes the sheet | Approved |
| 2026-12-13 | MS4: The main button says how many products show: "Show 8 products", "Show 1 product". "Clear all" is disabled when no filter is on | Approved |
| 2026-12-13 | RS1: The line under the products heading uses the real count of the shown list: "10 products", "4 of 10 products" when filters hide some, and 'for "kente"' with a search | Approved |
| 2026-12-13 | RS2: 14px muted text with the number in near black | Approved |
| 2026-12-13 | RS3: role=status, so screen readers announce the new count politely after each change | Approved |
| 2026-12-13 | RS4: Server-compatible, no state | Approved |
| 2026-12-13 | MN1: One bottom navigation link: fills its share of the bar, at least 44px tall and 64px wide, a 22px icon over an 11px label (semibold when current) | Approved |
| 2026-12-13 | MN2: The current page is dark green with a 56 by 28px pale green pill behind the icon and aria-current=page; the others are muted grey, near black on hover | Approved |
| 2026-12-13 | MN3: An optional count, an 18px dark green circle at the icon's top right like the header's cart; above 99 it shows 99+. Screen readers hear "Cart, 3 items" | Approved |
| 2026-12-13 | MN4: Server Component: a Next.js link with no state | Approved |
| 2026-12-13 | MB1: A white bar fixed to the bottom, 68px tall, a 1px line on top, items sharing the width (at most 512px wide), above the page but under the header's panels | Approved |
| 2026-12-13 | MB2: Four destinations: Home (/marketplace), Businesses, Cart and Account. The last three pages don't exist yet and show page not found until they are built | Approved |
| 2026-12-13 | MB3: Padding for the phone's home bar (safe area). The root layout doesn't draw edge to edge, so this is 0 for now and the bar is still safe | Approved |
| 2026-12-13 | MB4: Server Component. The page hides it from 1024px with className, where the header has the cart and account | Approved |
| 2026-12-13 | MA1: The page app/marketplace/page.tsx is a Server Component with the title "Marketplace | Dwadie". It passes the sample data to MarketplaceView, a Client Component that keeps the shopper's choices: category, location, search, filters, order, the sheet and the cart count | Approved |
| 2026-12-13 | MA2: Order on the page: header, category pills, banner (Discover something local, with the Ankara Dress photo, preloaded), then from 1024px the filter sidebar beside the products. Products need a category and a town to be filtered, so the approved MarketplaceProduct type gained optional category and town, and the 10 sample products got them (Bolga Weavers is in Bolgatanga, which isn't in the location list, so it shows only under All of Ghana) | Approved |
| 2026-12-13 | MA3: All the choosing rules live in lib/marketplace-filters.ts, plain functions with no React, so the grid, the sidebar, the sheet and their counts use the same rules. The search looks in the product name, business and category, ignoring capitals. Products whose stock isn't tracked count as available | Approved |
| 2026-12-13 | MA4: The approved MarketplaceHeader gained four optional props, passed straight through to the approved search and location parts: onSearch, onQueryChange, onSuggestionSelect and onLocationChange. Nothing about how it looks changed. Search applies on Enter; choosing a suggestion searches for its name; emptying the field brings the full list back | Approved |
| 2026-12-13 | MA5: Below 1024px the main area has bottom padding of the bar's 68px plus 40px, so the last products are never hidden behind the bottom navigation | Approved |
| 2026-12-13 | MA6: The header is not sticky (closes MH4): on phones the bottom navigation is always in reach, so the 124px header can scroll away | Approved |
| 2026-12-13 | MA7: The products heading names the category ("All products" or e.g. "Fashion"); the summary counts the products before and after the filters. The empty state reads "Try another category, search or filter." with an h3 under the h2 | Approved |
| 2026-12-13 | MA8: There is no cart yet: Add to cart only counts, and the count shows on the header's bag and the bottom navigation's Cart. Product cards have no links yet, as there are no product pages | Approved |
| 2026-12-13 | MA9: Sample data only for now; when products come from the database, the page file loads them and passes them in the same way | Approved |
| 2026-12-13 | BP1: Forest green (#113f36) panel filling its column's height, 48px padding (64px from 1280px), with the logo at the top, the text in the middle and the photo at the bottom | Approved |
| 2026-12-13 | BP2: The approved Logo in white, linking home, with the lime focus outline used on dark green. On wide screens it is the page's only logo; below 1024px the layout (5.16) puts the green logo above the form | Approved |
| 2026-12-13 | BP3: Headline "Your shop, one link away." in white semibold heading font, 36px at 1024px and 44px from 1280px. "one link" is lime (#d6f36b, about 9.4:1 on the green) and never splits across lines | Approved |
| 2026-12-13 | BP4: "Share your products, take orders and get paid, all in one place." in 16px white at 80% (about 8.5:1), 16px under the headline | Approved |
| 2026-12-13 | BP5: A 4:3 photo with 16px corners, cropped to fill, so the text never sits on the photo. The Ankara Dress photo for now (R10), until a licensed photo of a business owner is chosen; imageSrc swaps it | Approved |
| 2026-12-13 | BP6: Hidden below 1024px, built into the component: at 768px the 420px form would leave the panel about 300px. A hidden photo that loads lazily is never downloaded | Approved |
| 2026-12-13 | BP7: The headline is a paragraph, not a heading, so the form's heading (5.3) is the page's first heading. The photo is decorative (alt=""). Nothing in the panel is needed to sign in | Approved |
| 2026-12-13 | BP8: Server Component with no state. Props: title, highlight, titleEnd, description, imageSrc, imageAlt (default "") and className, all with the agreed defaults, so sign up can use different words. The components live in the new components/auth/ folder, shared by the four authentication pages | Approved |
| 2026-12-13 | VA1: All the checks and their wording live in lib/auth-validation.ts, plain functions with no React, so every form uses the same rules. Each check returns the message to show, or nothing | Approved |
| 2026-12-13 | VA2: Each form uses noValidate and shows its own messages, under the box concerned, only after the first press of the main button; from then on they update while typing, so a fixed mistake disappears at once | Approved |
| 2026-12-13 | VA3: When a form is sent with mistakes, the keyboard moves to the first box that needs fixing (lib/form-focus.ts) | Approved |
| 2026-12-13 | VA4: No red asterisks: every box on these forms is needed, so marking each one adds noise | Approved |
| 2026-12-13 | MK1: Sending is pretend (lib/mock-auth.ts): each action waits about a second and answers. When the real backend exists, only these functions change | Approved |
| 2026-12-13 | MK2: Sample outcomes: ama@example.com with Password123 signs in; any other pair is turned down; taken@example.com can't sign up again. Reset and resend always succeed | Approved |
| 2026-12-13 | AL1: One shared link style for links in the forms' text (AuthTextLink, a Next.js link): 14px dark green medium, underlined on hover. Standalone links such as Forgot password? are at least 24px tall | Approved |
| 2026-12-13 | AF1: The form card is white, full width up to 420px, centred, with 16px corners and a light border | Replaced by RD4 |
| 2026-12-13 | AF2: 24px padding on phones and 32px from 640px | Replaced by RD4 |
| 2026-12-13 | AF3: No shadow: the border is enough against the page background and keeps the page calm | Approved |
| 2026-12-13 | AF4: Server Component that only frames its children | Approved |
| 2026-12-13 | AH1: The page's one h1, in the heading font, semibold, 28px on phones and 32px from 1024px (the brief's 30 to 36px range on desktop) | Replaced by RD6 |
| 2026-12-13 | AH2: A 14px grey line under it, 8px below. It can hold bold text, such as the email address | Approved |
| 2026-12-13 | AH3: The heading can take focus by code only (tabIndex -1, no outline), so a form can move the keyboard to it when its content changes | Approved |
| 2026-12-13 | AH4: Server Component. Left-aligned on forms, centred on the verification panel | Approved |
| 2026-12-13 | EF1: The approved Input with type email, so phones show the @ keyboard | Approved |
| 2026-12-13 | EF2: Filled in by the browser and password managers (autocomplete email), with no automatic capitals or spelling fixes. Label "Email address", placeholder you@example.com | Approved |
| 2026-12-13 | EF3: The check is deliberately loose (something@something.something, no spaces); the real proof is the verification email. Messages: "Enter your email address." and "Enter an email address like name@example.com." | Approved |
| 2026-12-13 | EF4: Server-compatible: it only passes settings to Input | Approved |
| 2026-12-13 | PW1: A new component rather than the approved Input, which has no room for a button inside the box and can't point screen readers at the requirements list. To look exactly the same, Input now exports its three field style strings; Input's behaviour is unchanged | Approved |
| 2026-12-13 | PW2: 48px box, label above, the password hidden as dots at first, and 48px kept free on the right for the eye button | Approved |
| 2026-12-13 | PW3: autocomplete current-password to sign in and new-password to choose one, so password managers fill in or suggest correctly | Approved |
| 2026-12-13 | PW4: Client Component: it remembers whether the password is shown | Approved |
| 2026-12-13 | PT1: The approved IconButton (44px to tap, 20px icon) inside the box at the right. The icon shows what pressing will do: an eye to show, a crossed eye to hide | Approved |
| 2026-12-13 | PT2: One fixed name, "Show password", with aria-pressed, so screen readers hear whether it is on, and aria-controls pointing at the box | Approved |
| 2026-12-13 | PT3: Server-compatible: the password field keeps the state | Approved |
| 2026-12-13 | RQ1: A list of 13px rules, 4px apart, each with a 14px icon | Approved |
| 2026-12-13 | RQ2: Grey with an empty circle until met, then dark green (#166534, 7.13:1) with a tick | Approved |
| 2026-12-13 | RQ3: Each rule also says "met" or "not met yet" in words for screen readers, and the password box points at the list | Approved |
| 2026-12-13 | RQ4: Three rules, from lib/auth-validation.ts: at least 8 characters, a letter and a number. No forced symbols or capitals, which make passwords harder to remember without making them much safer | Approved |
| 2026-12-13 | TC1: The approved Checkbox with "I agree to Dwadie's Terms of service and Privacy policy.", the two links dark green and underlined | Approved |
| 2026-12-13 | TC2: The links use the footer's legal addresses (lib/footer.ts), so they stay in step | Approved |
| 2026-12-13 | TC3: The links open in a new tab, so the half-filled form isn't lost; screen readers hear "opens in a new tab" | Approved |
| 2026-12-13 | TC4: Server-compatible. Its message: "Agree to the terms and privacy policy to create an account." | Approved |
| 2026-12-13 | FE1: Soft red box (#fee2e2), 10px corners, 12px padding, a 16px warning circle beside the text | Approved |
| 2026-12-13 | FE2: 13px text in the darker red (#b91c1c, 5.30:1): the brand red (#dc2626) is only 3.95:1 on the soft red | Approved |
| 2026-12-13 | FE3: role=alert, so screen readers read it as soon as it appears. Used only when the whole form is turned down; mistakes in one box show under that box | Approved |
| 2026-12-13 | FE4: Server-compatible; the form decides when to show it | Approved |
| 2026-12-13 | SB1: The approved primary Button, full width, 48px | Approved |
| 2026-12-13 | SB2: While sending it keeps its colour and shows a white spinner and what is happening, e.g. "Signing in" | Approved |
| 2026-12-13 | SB3: While sending it is marked unavailable (aria-disabled) but not disabled, so the keyboard focus stays on it; the form ignores a second press or Enter | Approved |
| 2026-12-13 | SB4: Server-compatible; the form says when it is loading | Approved |
| 2026-12-13 | LF1: Heading "Welcome back" and "Sign in to manage your business.", email, password, Forgot password? right-aligned under the password as in the brief's drawing, Sign in, and "New to Dwadie? Create an account" | Approved |
| 2026-12-13 | LF2: Field messages follow VA2; the red message (5.9) appears above the boxes when the account turns the sign in down | Approved |
| 2026-12-13 | LF3: There is no business dashboard yet, so a successful sign in opens the marketplace for now | Approved |
| 2026-12-13 | LF4: The red message is the same whether the email or the password is wrong, so the form never reveals which emails have accounts | Approved |
| 2026-12-13 | LF5: Client Component | Approved |
| 2026-12-13 | RF1: Fields: full name, email, phone number, password with its requirements always shown, and the terms. Heading "Create your account" and "Start selling on Dwadie in a few minutes." | Approved |
| 2026-12-13 | RF2: The phone box shows the number keypad and a helper line, "A Ghana number, like 024 123 4567." It accepts 0 and 9 digits or +233 and 9 digits, ignoring spaces and dashes | Approved |
| 2026-12-13 | RF3: The requirements list sits under the password box and ticks off while typing | Approved |
| 2026-12-13 | RF4: taken@example.com shows the red message; any other email opens /verify-email with the address | Approved |
| 2026-12-13 | RF5: Client Component | Approved |
| 2026-12-13 | VP1: A 64px pale green circle with a 28px dark green envelope, centred above the heading | Approved |
| 2026-12-13 | VP2: Heading "Check your email" (the shared heading, 28px on phones and 32px from 1024px) and the address in bold, or "your email address" when it isn't known | Approved |
| 2026-12-13 | VP3: "Resend email" (outline button): shows "Sending", then waits 30 seconds with a countdown before it can be pressed again | Approved |
| 2026-12-13 | VP4: While waiting the button is marked unavailable but keeps the focus; "We sent a new link" is announced politely (role=status). A "Sign up again" link covers a wrong address | Approved |
| 2026-12-13 | VP5: Client Component. The page reads the address from the link (?email=) inside Suspense | Approved |
| 2026-12-13 | FP1: Heading "Forgot your password?", a line saying what happens, one email box, Send reset link, and "Remembered it? Back to sign in" | Approved |
| 2026-12-13 | FP2: Once sent, the form is replaced by "Check your email" and a Back to sign in button | Approved |
| 2026-12-13 | FP3: It always says "If an account uses this address, we sent it a link", so the page never reveals who has an account | Approved |
| 2026-12-13 | FP4: The keyboard moves to the new heading, so screen readers read the news straight away | Approved |
| 2026-12-13 | FP5: Client Component | Approved |
| 2026-12-13 | RP1: Heading "Set a new password", the new password with its requirements, "Confirm new password", and Change password | Approved |
| 2026-12-13 | RP2: Once saved, it shows "Password changed" and a full width Sign in button, with the keyboard moved to the heading | Approved |
| 2026-12-13 | RP3: Messages: the requirements message for a weak password, "Enter your new password again." and "The two passwords don't match." | Approved |
| 2026-12-13 | RP4: The real reset link will carry a code the backend checks; saving is pretend for now and the page accepts any visit | Approved |
| 2026-12-13 | RP5: Client Component | Approved |
| 2026-12-13 | AU1: The page is at least one screen tall; from 1024px it is two equal columns | Approved |
| 2026-12-13 | AU2: The brand panel stays in view while a long form scrolls (sticky, one screen tall); it fits a 1024 by 700 screen | Approved |
| 2026-12-13 | AU3: The form column centres the card both ways, with 16px side padding on phones (24px from 640px) and 40px above and below. Below 1024px the green logo sits 24px above the card | Replaced by RD5 |
| 2026-12-13 | AU4: A Server Component used by the (auth) route group's layout, so /sign-in, /sign-up, /verify-email, /forgot-password and /reset-password share it. The brand panel sits outside <main> | Approved |
| 2026-12-13 | AU5: /verify-email reads ?email= inside Suspense, as the project's cacheComponents setting requires; the rest of the page is prerendered and the address streams in | Approved |
| 2026-12-13 | AU6: The brand photo stays lazy. Next.js suggests eager loading on desktop, where it is the largest image, but that would also download it on phones, where the panel is hidden | Approved |
| 2026-12-13 | RD1: The brand panel (approved 5.1) is redesigned: the photo fills the whole panel under a dark green fade (80% green at the top, 30% in the middle, solid green from 85% down), with the white logo at the top and the headline and line of text at the bottom. Replaces the 4:3 photo frame of BP5 and the layout order of BP1; the copy (BP3, BP4), hiding below 1024px (BP6) and the decorative photo (BP7) stay | Approved |
| 2026-12-13 | RD2: A small frosted card above the headline: see-through white with a blur, a lime circle with a shopping bag, "New order" and "Ankara Dress, GH₵248" from the sample product. It is a drawing of what sellers get, so screen readers skip it | Approved |
| 2026-12-13 | RD3: The approved Input gets a `filled` option (off by default, so every other use is unchanged): a soft grey box (#f7f8f2) that turns white while typing. The border stays the approved #829189 (3.30:1), so the box edge is still clear. PasswordField takes the same option | Approved |
| 2026-12-13 | RD4: The form sits straight on the white page with no card: AuthFormContainer keeps only the 420px width and centring. Replaces the border, corners and padding of AF1 and AF2 | Approved |
| 2026-12-13 | RD5: The form column is white. Phones: 24px side padding (40px from 640px), 32px above and below, the green logo at the top left 40px above the form, and the form starting from the top. From 1024px: 64px side padding and the form centred from top to bottom. Replaces AU3 | Approved |
| 2026-12-13 | RD6: The heading is 36px from 1024px (28px on phones), the top of the brief's 30 to 36px range. Replaces the 32px of AH1 | Approved |
| 2026-12-13 | RD7: New AuthModeSwitch above the sign in and sign up headings: a rounded grey track with two 40px halves, "Sign in" and "Create account". The current page's half is white with a soft shadow and marked aria-current="page"; the other half is a link (grey text 4.9:1). It is a nav labelled "Account". The "New to Dwadie? Create an account" and "Already have an account? Sign in" lines stay | Approved |
| 2026-12-13 | RD8: Every box in the four auth forms uses the filled style, and the dev previews show the forms on a white strip, as on the real page | Approved |
| 2026-12-13 | OH1: The onboarding header is white, 64px tall, with a light line under it: the green logo on the left and Exit on the right, inside the approved PageContainer. No site menu, so nothing pulls the vendor away | Approved |
| 2026-12-13 | OH2: Exit is 14px grey text with an X, 44px tall. Screen readers hear "Exit store setup" | Approved |
| 2026-12-13 | OH3: Exit goes to the homepage. The values are lost (OS3); a "leave without saving?" question can come later | Approved |
| 2026-12-13 | OH4: A Server Component: two links, no state | Approved |
| 2026-12-13 | SI1: A step is a 32px circle with its number and a 14px label beside it | Approved |
| 2026-12-13 | SI2: Done: dark green with a white tick. Current: dark green with a white number and a pale green ring. Still to come: white with a grey edge and a grey number. Labels are dark for done and current (current bold), grey for still to come | Approved |
| 2026-12-13 | SI3: The circle is hidden from screen readers; they hear "Step 2: Contact, current step" | Approved |
| 2026-12-13 | SI4: A Server Component | Approved |
| 2026-12-13 | PS1: From 640px the step progress is a row of the four steps joined by 2px lines that turn green once the step before is done. An ordered list in a nav labelled "Setup progress", the current step marked aria-current="step" | Approved |
| 2026-12-13 | PS2: Below 640px it is "Step 2 of 4" in 13px grey, the step's name in 14px semibold, and a 6px bar that fills by a quarter per step (hidden from screen readers, since the text says the same) | Approved |
| 2026-12-13 | PS3: Steps in the progress can't be clicked. Going back is Back or an Edit on the review | Approved |
| 2026-12-13 | PS4: A Server Component | Approved |
| 2026-12-13 | BN1: The business name uses the approved Input, labelled "Business name", with the line "The name customers will see on your store." | Approved |
| 2026-12-13 | BN2: At most 60 characters. Continue asks for at least 2 | Approved |
| 2026-12-13 | BN3: autoComplete organization, placeholder "Ama's Kitchen" | Approved |
| 2026-12-13 | BN4: The onboarding fields take a value and report each change; they are used inside the onboarding's Client Component | Approved |
| 2026-12-13 | CG1: The category list is the marketplace's eight categories plus Other, so a store appears under the names customers browse | Approved |
| 2026-12-13 | CG2: The category and region lists have no red required star: this page marks the optional boxes "(optional)" instead, and Continue checks the choice | Approved |
| 2026-12-13 | CG3: Used inside the onboarding's Client Component (as BN4) | Approved |
| 2026-12-13 | BD1: The approved Textarea starts at 140px through its style prop (min-height 8.75rem), so the approved Textarea is unchanged | Approved |
| 2026-12-13 | BD2: At most 300 characters, with the approved count (amber from 270) | Approved |
| 2026-12-13 | BD3: The description is optional, labelled "Description (optional)" | Approved |
| 2026-12-13 | BD4: Used inside the onboarding's Client Component (as BN4) | Approved |
| 2026-12-13 | SL1: The store link box has "dwadie.co/" fixed at its start on pale grey and the store's own part typed after it, with a 13px line under it: "Your store: dwadie.co/amas-kitchen". dwadie.co is the same placeholder domain as the homepage (R9) | Approved |
| 2026-12-13 | SL2: The link fills in from the business name ("Ama's Kitchen & Bar" becomes amas-kitchen-and-bar) until the vendor types their own. Clearing the box hands it back to the name | Approved |
| 2026-12-13 | SL3: What is typed is tidied as it goes: lower case, spaces become hyphens, other characters are dropped, at most 40 characters | Approved |
| 2026-12-13 | SL4: Continue asks for a link of at least 3 characters that starts and ends with a letter or number and isn't taken. Taken for now: the site's own pages (admin, dashboard, marketplace, onboarding, sign-in, sign-up) and amasfashion, the homepage's example store | Approved |
| 2026-12-13 | SL5: Used inside the onboarding's Client Component (as BN4) | Approved |
| 2026-12-13 | FG1: New FieldGroup helper: a box holding two parts side by side (the link prefix, or the country code), with the approved Input's label, 48px height, corners, edge colours and message | Approved |
| 2026-12-13 | FG2: One focus ring round the whole box when anything inside it has keyboard focus, on its edge like the approved Input | Approved |
| 2026-12-13 | FG3: A Server Component: it only frames what it is given | Approved |
| 2026-12-13 | DC1: Ghana +233 is first and chosen by default | Approved |
| 2026-12-13 | DC2: Seven codes: GH +233, NG +234, CI +225, TG +228, BF +226, GB +44 and US +1, shown as "GH +233" to stay compact, with the country's full name on hover | Approved |
| 2026-12-13 | DC3: A native select (phones show their own picker) labelled "Country code" for screen readers. No edge of its own: it sits inside the WhatsApp number box | Approved |
| 2026-12-13 | DC4: Used inside the onboarding's Client Component (as BN4) | Approved |
| 2026-12-13 | WA1: The WhatsApp number box holds the country code and the number, split by a light line, with one focus ring round both | Approved |
| 2026-12-13 | WA2: A Ghana number needs 9 digits after its first 0 is dropped, so "024 123 4567" and "24 123 4567" both work; other countries need 6 to 12 digits. Spaces, hyphens and brackets are ignored. The review shows "+233 24 123 4567" | Approved |
| 2026-12-13 | WA3: The placeholder is "24 123 4567" after +233 and "Phone number" otherwise; the line under it says "Customers will send their orders to this number." | Approved |
| 2026-12-13 | WA4: Used inside the onboarding's Client Component (as BN4) | Approved |
| 2026-12-13 | RG1: The region list is Ghana's 16 regions in alphabetical order, starting on "Choose a region" | Approved |
| 2026-12-13 | RG2: From 640px the region and city sit side by side, region first, as in a Ghana address | Approved |
| 2026-12-13 | RG3: Used inside the onboarding's Client Component (as BN4) | Approved |
| 2026-12-13 | CF1: The city box is the approved Input, labelled "City or town", placeholder Kumasi, at most 60 characters, autoComplete address-level2 | Approved |
| 2026-12-13 | CF2: Continue asks for a city or town | Approved |
| 2026-12-13 | CF3: Used inside the onboarding's Client Component (as BN4) | Approved |
| 2026-12-13 | IU1: New shared ImageUpload for the logo and cover. The box is a label around a hidden file input, so a click anywhere opens the picker. Empty: a 2px dashed grey edge (green with a pale green fill on hover), an icon and "Upload logo". Chosen: the picture fills the box, its file name shows, and a red Remove clears it. Clicking the box again picks another | Approved |
| 2026-12-13 | IU2: The logo's details sit beside its box; the cover's sit under it | Approved |
| 2026-12-13 | IU3: PNG, JPG or WebP only, at most 2 MB for the logo and 5 MB for the cover. A wrong file shows a red message and is not kept | Approved |
| 2026-12-13 | IU4: The keyboard reaches the box with Tab and opens the picker with Enter or Space; the focus ring goes round the box. After Remove the keyboard goes back to the box | Approved |
| 2026-12-13 | IU5: A Client Component. The picture is shown from the device (an object URL), freed when replaced or removed; nothing is uploaded. No drag and drop yet | Approved |
| 2026-12-13 | LU1: The logo box is 120px square on white, up to 2 MB, "A square image works best." | Approved |
| 2026-12-13 | LU2: The logo is optional | Approved |
| 2026-12-13 | LU3: Used inside the onboarding's Client Component (as BN4) | Approved |
| 2026-12-13 | CU1: The cover box is full width at 3:1 on pale grey, up to 5 MB, "1500 by 500 pixels works best." | Approved |
| 2026-12-13 | CU2: The cover is optional | Approved |
| 2026-12-13 | CU3: Used inside the onboarding's Client Component (as BN4) | Approved |
| 2026-12-13 | ON1: Back and Continue sit under a light line. Phones: full width, one under the other, Continue on top. From 640px: Back (outline) on the left, Continue (primary, at least 160px) on the right, each with an arrow | Approved |
| 2026-12-13 | ON2: The first step has no Back, and Continue sits on the right | Approved |
| 2026-12-13 | ON3: While the store is being created, Continue shows a spinner and "Creating your store" and is marked aria-disabled (it keeps the keyboard focus, as SB3), and Back is disabled. An isContinueDisabled option turns Continue off fully | Approved |
| 2026-12-13 | ON4: Continue sends the step's form, so Enter in a box works too | Approved |
| 2026-12-13 | RI1: A review label is 13px grey | Approved |
| 2026-12-13 | RI2: The value is 16px dark and wraps if long. An empty optional detail shows a grey "Not added" | Approved |
| 2026-12-13 | RI3: The optional Edit is 14px green with a pencil, 44px tall. Screen readers hear "Edit business name" | Approved |
| 2026-12-13 | RI4: Each review item is a dt and dd, so the review is a description list | Approved |
| 2026-12-13 | BR1: The business review is a white card with a light edge, 16px corners and light lines between eight rows in step order: business name, store link, category, description, WhatsApp number, location ("Kumasi, Ashanti"), logo and cover image | Approved |
| 2026-12-13 | BR2: The logo shows as a 56px square and the cover at 3:1 up to 240px wide, named "Your logo" and "Your cover image" for screen readers | Approved |
| 2026-12-13 | BR3: Each Edit goes back to its step; Continue then walks forward to the review again | Approved |
| 2026-12-13 | BR4: The review works without Edit buttons when no onEdit is given | Approved |
| 2026-12-13 | CM1: The completion panel has a 64px pale green circle with a dark green tick, the same look as the email check (VP1) | Approved |
| 2026-12-13 | CM2: It says "Your store is ready", "Congratulations! Ama's Kitchen is live at dwadie.co/amas-kitchen. Add your first products so customers can start ordering." and has a "Go to your dashboard" button. The button goes to /dashboard, which shows page not found until the dashboard is built | Approved |
| 2026-12-13 | CM3: When it appears, the keyboard moves to its heading | Approved |
| 2026-12-13 | CM4: A Server Component that reuses the approved AuthHeading (5.3), centred | Approved |
| 2026-12-13 | OL1: The onboarding page is cream (#f7f8f2) and at least one screen tall | Approved |
| 2026-12-13 | OL2: Under the header: 16px side padding on phones (24px from 640px), 24px above and below on phones (48px from 640px) | Approved |
| 2026-12-13 | OL3: The content panel is white, at most 680px wide and centred, with a light edge, 16px corners and 20px padding on phones (40px from 640px) | Approved |
| 2026-12-13 | OL4: A Server Component. /onboarding is prerendered; the steps inside it run in the browser | Approved |
| 2026-12-13 | OS1: Four steps: Business (name, link, category, description), Contact (WhatsApp number, region, city), Branding (logo, cover) and Review, then the completion panel | Approved |
| 2026-12-13 | OS2: The steps, lists, starting values and checks live in lib/onboarding.ts, each fact once | Approved |
| 2026-12-13 | OS3: The values are kept only while the page is open. Leaving or reloading starts again. Nothing is sent until Create my store | Approved |
| 2026-12-13 | OS4: Continue checks the step. Messages show after the first press, then update as things are fixed, and the keyboard moves to the first box with a mistake. Uses the approved hasNoErrors and focusFirstFieldWithError from Phase 5 | Approved |
| 2026-12-13 | OS5: The useOnboardingState hook keeps the step and the values, apart from the screens; OnboardingFlow only decides what to show | Approved |
| 2026-12-13 | OS6: Each new step moves the keyboard to its heading (not on first load), so screen readers hear where they are. The step headings reuse the approved AuthHeading (5.3) | Approved |
| 2026-12-13 | OS7: OnboardingFlow is a Client Component. Creating the store is pretend: it waits 1.5 seconds and succeeds | Approved |
| 2026-12-13 | OS8: The onboarding boxes are white, not the soft-filled look of the sign in pages (RD3): the approved Select and Textarea have no filled option, and mixing the two would look uneven | Approved |
| 2026-12-13 | OS9: /onboarding isn't linked from the sign up pages yet. When accounts are real, confirming the email should lead here | Approved |
| 2026-12-13 | DA1: Every figure, date and activity on the dashboard is invented sample data in lib/dashboard.ts, each fact once. The views on the cards add up the 30-day chart, so they agree. The chart says "Sample data for illustration." under itself | Approved |
| 2026-12-13 | DA2: Only /dashboard exists. The other sidebar pages, the quick actions, Help and Account show "page not found" until they are built. Log out goes to /sign-in until real accounts exist | Approved |
| 2026-12-13 | DA3: The sample data ends on a fixed day (13 December 2026) and the activity times are fixed text, so the page can be built ahead of time and every visitor sees the same | Approved |
| 2026-12-13 | SN1: Sidebar pages in the wireframe's order, in two groups: Overview, Products, Categories, Storefront, Analytics; then Subscription and Settings under a small "Account" heading. One lucide icon per page | Approved |
| 2026-12-13 | SN2: SidebarBrand is the approved Logo at its fixed md size (about 120px) with 24px around it. It links to the homepage, like everywhere else | Approved |
| 2026-12-13 | SN3: The current page is soft green (#E5EFE9) with dark green bold text and icon (10:1), and is marked aria-current="page". Other links are grey and darken on a grey hover | Approved |
| 2026-12-13 | SN4: A group's heading is seen only; screen readers hear the same words once, as the list's name | Approved |
| 2026-12-13 | SN5: The footer's Help, Account and Log out are links drawn like the other sidebar links, under a 1px grey line, pushed to the bottom | Approved |
| 2026-12-13 | SN6: SidebarContent (logo, business, pages, footer) is drawn by both the desktop sidebar and the mobile drawer, so they always match. Only one is ever visible | Approved |
| 2026-12-13 | SN7: The desktop sidebar is fixed to the left from 1024px, 248px wide, white with a grey right line, and scrolls on its own if the window is short | Approved |
| 2026-12-13 | WS1: The business sits in a pale grey box with 12px padding, lined up with the links below. Long names end with dots | Approved |
| 2026-12-13 | WS2: The business picture is the approved Avatar at 40px (md), showing initials until a logo exists, hidden from screen readers because the name is printed beside it | Approved |
| 2026-12-13 | MD1: The drawer is the browser's own dialog opened with showModal(), the same way as the approved Modal (top layer, inert page, Esc, focus in and back). The approved MobileMenuButton opens it and the approved IconButton closes it | Approved |
| 2026-12-13 | MD2: The drawer is 280px wide from the left, but always leaves at least 48px of overlay showing on narrow phones. It slides in over 200ms; the reduced-motion safety net makes it instant | Approved |
| 2026-12-13 | MD3: The drawer closes on the close button, Esc, a tap on the overlay, and when a link inside is chosen | Approved |
| 2026-12-13 | DH1: Page titles are 24px on phones and 28px from 640px, with an optional 13px grey line | Approved |
| 2026-12-13 | DH2: View storefront has its own styles: the approved ButtonLink is 48px tall and the brief asks for 40px. It copies the outline button's colours | Approved |
| 2026-12-13 | DH3: View storefront opens the public store in a new tab (with a hidden "opens in a new tab" note). Below 640px only its icon shows, so the header fits. The address uses the placeholder dwadie.co domain (R9) | Approved |
| 2026-12-13 | DH4: The bell is its own 44px button, because the approved IconButton always draws icons at 20px and the brief asks for 22px. The notifications list isn't part of this phase, so pressing it does nothing yet | Approved |
| 2026-12-13 | DH5: Unread notifications show an 8px red dot with a white ring; the number is in the button's name ("Notifications, 3 unread") | Approved |
| 2026-12-13 | DH6: ProfileDropdown is the approved Avatar inside the approved Dropdown, like the marketplace account button. Every row is a link, so it needs no "use client" | Approved |
| 2026-12-13 | DH7: The profile menu: Account settings, Subscription, Help, a line, then Log out | Approved |
| 2026-12-13 | DH8: The profile picture is 40px, not the brief's 36px: Avatar's approved sizes are 32px and 40px, and 40px fills Dropdown's 44px round button as in the marketplace. Changing it means adding a size to the approved Avatar | Approved |
| 2026-12-13 | DH9: The header is 68px, white with a grey bottom line, and stays at the top while the page scrolls. Below 1024px it shows the menu button and the logo on the left | Approved |
| 2026-12-13 | DL1: Each dashboard page wraps itself in DashboardLayout and names itself (currentPage), so the sidebar knows which link to highlight. This avoids reading the address in the browser, and the whole page can be built ahead of time | Approved |
| 2026-12-13 | DL2: The content area is the cream background, with 16px, 24px and 32px side spacing on phones, tablets and laptops | Approved |
| 2026-12-13 | DL3: The content scrolls with the window under the sticky header, and stops growing at 1280px wide | Approved |
| 2026-12-13 | SM1: Four key figures from the wireframe: Products 48, Product views 5,810, Store views 2,340, WhatsApp clicks 186, each with an icon and a short grey note ("Last 30 days") | Approved |
| 2026-12-13 | SM2: MetricIcon is a 40px soft-green square with 8px corners and a 20px dark green icon, hidden from screen readers | Approved |
| 2026-12-13 | SM3: The figures are a description list: each label is a dt and its figure a dd, so screen readers hear them as pairs | Approved |
| 2026-12-13 | SM4: Statistics cards are white with 12px corners, a 1px grey edge and 20px padding; 13px label and 30px figure with equal-width digits | Approved |
| 2026-12-13 | SM5: The figures are 4 columns from 1024px, 2 on phones and tablets, and 1 below 352px | Approved |
| 2026-12-13 | CH1: The date range is the browser's own select, 40px tall, styled like the approved Select, with a label for screen readers only. It changes the chart only; it sits in the chart card's top row | Approved |
| 2026-12-13 | CH2: The legend text stays in the dark text colour; only a small bar beside it wears the line's colour | Approved |
| 2026-12-13 | CH3: The chart shows two lines, Store views (green #008A17) and Product views (blue #257DE0), on one scale. The brand green #113F36 failed the palette check (too dark next to text and grid). Both colours pass the dataviz palette validator on white, including the colour-blind check. WhatsApp clicks are left off: they are about 30 times smaller and would sit flat on the bottom | Approved |
| 2026-12-13 | CH4: Hovering shows a crosshair, dots and a tooltip with both figures. The tooltip is only a convenience: View as table shows every figure, and the chart has a spoken description | Approved |
| 2026-12-13 | CH5: The chart is 280px tall and measures its own width, so text is never stretched. Dates are spaced at least 72px apart and thinned out on narrow screens | Approved |
| 2026-12-13 | CH6: 2px lines with round ends, 1px solid grid lines in the border colour, 8px hover dots with a 2px white ring | Approved |
| 2026-12-13 | CH7: The table view is the same 280px tall and scrolls inside, with a sticky header row; the View as table / View as chart switch is a 44px text button | Approved |
| 2026-12-13 | QA1: Four quick actions: Add a product, Create a category, Edit your storefront, Share your store link | Approved |
| 2026-12-13 | QA2: Each quick action is one link: a 44px soft-green icon tile, the label and a grey arrow, grey on hover | Approved |
| 2026-12-13 | US1: The subscription card shows the Growth plan from the pricing section (up to 100 products), an Active badge, the renewal date and 48 of 100 products used | Approved |
| 2026-12-13 | US2: The usage bar is green below 80% of the limit. From 80% it turns amber and adds "You are close to your plan's limit." with a warning icon, so the warning isn't colour alone | Approved |
| 2026-12-13 | US3: The usage bar is a meter for screen readers ("Products, 48 of 100 products"); the numbers above it are seen only | Approved |
| 2026-12-13 | RA1: Five sample activities: a WhatsApp question, a product added, a visits milestone, a category created, a price changed. One icon per kind | Approved |
| 2026-12-13 | RA2: Activity rows have a 32px grey round icon, the sentence and a 12px time in a time element, with thin lines between rows | Approved |
| 2026-12-13 | DO1: The Overview (DashboardOverview) only places approved parts: the title, the figures, then the chart beside quick actions and recent activity beside the subscription (two thirds and one third from 1024px, one column below) | Approved |
| 2026-12-14 | FX1: A product's status is set by the button used to save it (Save draft, Publish product, Save & publish), not by a separate Status control (RV12) | Approved |
| 2026-12-14 | FX2: "Save changes" on an archived product keeps it archived; "Save & publish" publishes it (RV12) | Approved |
| 2026-12-14 | FX3: Until real shop data exists, every marketplace shop's WhatsApp number is one test number, `testWhatsAppNumber` in `lib/marketplace.ts`, so test orders never reach a stranger. While it is empty, each shop shows "hasn't added a WhatsApp number yet" in place of its order button (RV16) | Approved |
| 2026-12-14 | FX4: Adjoa Beauty's three products (Shea Butter, Brightening Face Cream, Shea Oil) belong to Abena's Naturals, the Accra natural skincare shop in the shop list (RV19) | Approved |
| 2026-12-14 | SF1: The store logo reuses the approved Avatar at 40px (md), unchanged: a circle with a 1px light ring, the vendor's image cropped to the centre and never stretched, as business logos appear on the business card (BU3) and in the dashboard workspace (WS2) | Approved |
| 2026-12-14 | SF2: No logo, or a logo that fails to load, shows the store's initials ("HH" for Hood Hub), dark green on pale grey (AV3); initials also show while the logo loads (AV5) | Approved |
| 2026-12-14 | SF3: The store's name sits beside the logo, 16px semibold heading font, dark green, 10px from the logo, like the "HOOD HUB" mark in the wireframe. A long name ends with dots after about 180px on phones | Approved |
| 2026-12-14 | SF4: The logo and the name are one link to the store's home page, like the sidebar logo (SN2), with the standard green focus outline. Screen readers hear the store's name once (AV6) | Approved |
| 2026-12-14 | SF5: The preview shows Hood Hub with initials, a store with a placeholder logo, a logo that fails to load, and a long name, under a new "Phase 10: Public storefront" heading | Approved |
| 2026-12-14 | SFT1: StoreLogo is a named export in `components/storefront/StoreLogo.tsx`; storefront parts get their own folder, like `components/dashboard/` | Approved |
| 2026-12-14 | SFT2: StoreLogo is a Server Component; the Avatar inside already runs in the browser to notice when the logo loads or fails (AVT1) | Approved |
| 2026-12-14 | SFT3: StoreLogo props are `name` (required), `logoSrc`, `href` (required) and `className` (outer spacing only), named like the `Business` type. A shared store data type waits for the page assembly (10.28) | Approved |
| 2026-12-14 | SFT4: One `next/link` holding the approved Avatar (`size="md"`, `decorative`, unchanged) and a span with the name, so the link's name is the printed store name | Approved |
| 2026-12-14 | SFT5: Grouped, named styles: the link is at least 44px tall with 10px between logo and name and small rounded corners for the focus outline, like the approved Logo; the name ends with dots past 180px on phones and past 320px from 640px | Approved |
| 2026-12-14 | SFT6: `public/placeholders/store-logo.svg` is a marked placeholder of plain shapes, not any real brand, used only on the preview page (AVT5) | Approved |
| 2026-12-14 | SFT7: The Phase 10 previews live in `app/dev/components/StorefrontPreviews.tsx`; `page.tsx` only gains one line. Preview links point back at their own section while the store's address is open | Approved |
| 2026-12-14 | SFT8: Checks: type check, lint, production build, and the preview on a development server (the owner's on port 3000 when it is running, left running) | Approved |
| 2026-12-14 | BATCH2: The project owner approved tasks 10.2 to 10.29 in advance ("approve 10.1 and start 10.2 StoreNavigationLinks code all the 10 section"). Their design and technical choices below (SV1 to SV19, SVT1 to SVT7) were made by Claude Code following the brief and the earlier decisions, and are recorded here for review; each task stayed "Under code review" until the owner reviewed the code, then approved all of them on 2026-12-14 | Approved |
| 2026-12-14 | SV1: The storefront shows Ama's Fashion, the dashboard's sample store, so the dashboard and the store page show the same shop. Shoppers see published products only (drafts and archived stay in the dashboard), and only active categories that have at least one visible product. The description is invented sample copy | Approved |
| 2026-12-14 | SV2: The store's address is `/amasfashion`, at the top level like the store link `dwadie.co/amasfashion`; a product is at `/amasfashion/products/ankara-dress`. Any other address shows the not found page | Approved |
| 2026-12-14 | SV3: The cover is 180px tall on phones, 240px from 640px and 300px from 1024px, cropped to fill. With no cover photo, a plain pale green band. Sample cover: the marketplace's Ama's Fashion photo | Approved |
| 2026-12-14 | SV4: The store navbar is white, 60px tall on phones and 68px from 1024px, and sticks to the top. It holds the store logo (10.1), the links Products, About and Contact (from 768px; they jump to those parts of the store page), a search link and the cart button with its count (capped at 99+) | Approved |
| 2026-12-14 | SV5: The profile header: the avatar (a new `profile` size on the approved Avatar: 64px on phones, 88px from 640px, in a white ring) is lifted over the cover's bottom edge; the name is the page's h1 (24px, 28px from 640px, 32px from 1024px); the location is 13px grey with a pin, after the store's kind of business; the description is 14px (16px from 640px), at most 65 characters wide | Approved |
| 2026-12-14 | SV6: The verified mark is a green check (named "Verified store" for screen readers) beside the name, shown only when the store's `verified` is true. The sample store is not verified, because there is no verification yet, so the mark is hidden on the real page | Approved |
| 2026-12-14 | SV7: The WhatsApp button is WhatsApp green (#25D366) with dark green text, 5.92 to 1 (white text would be 1.98 to 1 and fail). 48px tall, the WhatsApp outline icon, opens a chat in a new tab with a greeting typed, and says so to screen readers | Approved |
| 2026-12-14 | SV8: The category pills reuse the approved MarketplaceCategories ("All" first). The search box is 46px, filters this store's products as you type (matching a product's name, category or description), and has a clear button. A count under them says how many products show | Approved |
| 2026-12-14 | SV9: The product grid reuses the approved ProductCard and ProductGrid. A card's add to cart button puts a product with no options straight in the cart; a product with options (sizes) opens its page instead, so the shopper picks one | Approved |
| 2026-12-14 | SV10: The cart is kept per store in the browser (React context in the store's layout), so it survives moving between the store page and its product pages, but a reload empties it. One line per product and option; at most 10 of each | Approved |
| 2026-12-14 | SV11: The cart opens in the approved Modal: each item with its photo, name and option, price, a quantity control and a remove button; the total; "Clear cart" and "Send order on WhatsApp", which types the whole order ("2 x Ankara Dress (M): GH₵496" lines and a total) into a chat with the store | Approved |
| 2026-12-14 | SV12: The store footer is a light grey band with the store's name, a WhatsApp link (the phone number is not printed on the page), the location, the store's own social links when it has any (40px circles, none for the sample store, 3.30), and one small line "This store runs on Dwadie. Open your own store" | Approved |
| 2026-12-14 | SV13: The product gallery shows one large square photo with 16px corners; with more than one photo, previous and next buttons on the photo and a row of 64px thumbnails under it, the chosen one with a dark green border. The sample products have one photo each, so their pages show the photo alone | Approved |
| 2026-12-14 | SV14: Product text: the name is the page's h1 (24px, 28px from 640px, 32px from 1024px); the price is 28px extra bold dark green, the chosen option's price, or the discount price with the old price crossed out; the description is 15px with 1.7 line height, a blank line between paragraphs | Approved |
| 2026-12-14 | SV15: Options are 40px chips (real radio buttons) in a group per option with its name and choice ("Size: M"). The first option that can be bought is chosen at the start. An unavailable value is crossed out and can't be chosen | Approved |
| 2026-12-14 | SV16: Quantity is 1 to 10, in a 44px control whose end buttons grey out but keep keyboard focus. "Add to cart" and "Order on WhatsApp" (the item typed in). When it can't be bought, the reason shows ("Out of stock", or "This option is unavailable. Choose another."), Add to cart is off and WhatsApp becomes "Ask on WhatsApp" (when it is back) | Approved |
| 2026-12-14 | SV17: Related products: up to 4 other products from the same store, the same category first, on the approved cards, headed "More from (store)" | Approved |
| 2026-12-14 | SV18: StorefrontAssembly only places approved parts: navbar, cover, profile header, products (heading, search, categories, count, grid), footer | Approved |
| 2026-12-14 | SV19: ProductDetailsAssembly only places approved parts: navbar, breadcrumbs (store, then product), gallery beside the details from 1024px (category, title, price, stock, options, quantity, actions, description), related products, footer | Approved |
| 2026-12-14 | SVT1: Files: the parts in `components/storefront/`; store data and helpers (prices, options, cart lines, WhatsApp messages) in `lib/storefront.ts`; the types `StorefrontStore` and `StorefrontCartLine` in `lib/types.ts`; the pages in `app/[storeSlug]/` | Approved |
| 2026-12-14 | SVT2: The four social outline icons moved, unchanged, from FooterSocialLinks into a shared `components/ui/SocialPlatformIcon.tsx`, used by the footer, the store's WhatsApp button and its social links. The homepage footer looks the same | Approved |
| 2026-12-14 | SVT3: Parts with no state are Server Components. Parts that keep choices or react to taps (navbar, cart, search, gallery, thumbnails, options, quantity, actions, the two assemblies) run in the browser | Approved |
| 2026-12-14 | SVT4: The pages build the sample store and its 5 published products ahead of time (`generateStaticParams`, which Cache Components needs to return at least one). Other addresses are checked when asked for and call `notFound()`. Tab titles: "Ama's Fashion | Dwadie" and "Ankara Dress | Ama's Fashion | Dwadie". The product page gives the assembly a key per product, so a new product starts with its own options | Approved |
| 2026-12-14 | SVT5: Changes to approved code: Avatar gains the `profile` size (SV5); FooterSocialLinks uses the shared icons (SVT2); `sampleStoreSlug` in `lib/sample-store.ts` is exported, so the store's address comes from the same place as the dashboard's store link | Approved |
| 2026-12-14 | SVT6: Previews: the parts with no state in `StorefrontPreviews.tsx`, the rest in `StorefrontInteractivePreviews.tsx`, sharing one cart; shared preview styles in `storefront-preview-styles.ts`. Now that the address is decided, the new previews link to the real pages; the 10.1 cases still point back at their section. StoreFooter takes a `className` so the page sets the space above it | Approved |
| 2026-12-14 | SVT7: Checks: type check, lint and production build pass; the store page, every product page and unknown addresses were checked on a production server (port 3100, stopped afterwards); `/dev/components` on the owner's server on port 3000 (left running) | Approved |
| 2026-12-14 | BATCH3: The project owner approved tasks 11.1 to 11.23 in advance ("build all on this section 11"), after the 11.1 design proposal (CA1 to CA6, CT1 to CT7). Those and the choices below (CS, CW, CU, CUT) were made by Claude Code following the brief and the earlier decisions, and are recorded here for review; each task stayed "Under code review" until the owner reviewed the code, then approved all of them on 2026-12-14 | Approved |
| 2026-12-14 | CA1: One cart per business, never mixed: adding from one store never changes another store's cart, and checkout sends only that store's items to that store's number | Approved |
| 2026-12-14 | CA2: The cart page lives inside the store, `/amasfashion/cart`, with the store's navbar and footer. Not one `/cart` page for every store: that would need several totals and checkout buttons, and the existing `/cart` links belong to the marketplace | Approved |
| 2026-12-14 | CA3: The Phase 10 cart dialog is replaced by the cart page: the store navbar's cart opens the page, and the dialog and its provider are removed | Approved |
| 2026-12-14 | CA4: The Phase 10 WhatsApp helpers (`whatsAppLink`, `orderMessage`) are replaced by the new message and link builders in `lib/whatsapp.ts`, reviewed on their own; the Phase 10 parts use them | Approved |
| 2026-12-14 | CA5: Opening WhatsApp is not an order: the cart is not emptied when WhatsApp opens, nothing says "order placed", and the wording says the shopper sends their order to the vendor. The shopper empties the cart themselves | Approved |
| 2026-12-14 | CA6: The marketplace homepage bag (the drawer grouped by shop, RV16) is not part of Phase 11 and is unchanged | Approved |
| 2026-12-14 | CT1: A cart item holds an id made from the product and its option, the product's address part and name, the chosen option ("" for none), the price of one, the quantity, and the main photo when there is one | Approved |
| 2026-12-14 | CT2: A business cart holds the store's address name and its items in the order first added; not the store's name or WhatsApp number, which are looked up from the store's data, so a saved cart never sends to an old number and phone numbers stay out of browser storage | Approved |
| 2026-12-14 | CT3: All carts are kept together by store address name; a store with nothing in its cart has no entry at all | Approved |
| 2026-12-14 | CT4: An item's price is saved when it is added. Sample prices never change; with real prices the cart page should check them again before sending (open item) | Approved |
| 2026-12-14 | CT5: Quantities are whole numbers from 1 to 10 (SV16), kept there by the cart's actions; money stays in cedis as numbers and is only formatted for display | Approved |
| 2026-12-14 | CT6: The shopper's name, delivery area and notes are not part of the cart and are never saved; they have their own type, `CheckoutDetails` | Approved |
| 2026-12-14 | CT7: One cart item type, `CartItem`, replaces Phase 10's `StorefrontCartLine` (rename only) | Approved |
| 2026-12-14 | CS1: The cart state: one copy of all carts per browser tab, outside React (`lib/cart-store.ts`), read through `useCart(storeSlug)` with React's `useSyncExternalStore`. Every change is one of four actions (add, setQuantity, remove, clear) worked out by plain functions in `lib/cart.ts` that return new carts. Chosen over a React context (it needs a provider around every store page and can't follow other tabs) and over a library (no new dependency) | Approved |
| 2026-12-14 | CS2: Adding (11.3): an item with the same product and option adds to its quantity and keeps its place; a new one goes at the end; the quantity never passes 10. Only the named store's cart is touched | Approved |
| 2026-12-14 | CS3: Saving (11.21): the carts are saved in the browser's localStorage under `dwadie-carts` with a shape version (1). Only the carts are saved. Saved data is checked item by item and anything broken is dropped; if storage is blocked or full, the cart still works on the open page. Another tab's changes are picked up straight away | Approved |
| 2026-12-14 | CS4: Restoring without a mismatch (11.21): the server always shows no carts, the browser first shows the same, then the saved carts. The cart page shows a spinner until then, so a full cart never flashes up as empty | Approved |
| 2026-12-14 | CW1: The order message (11.17): a greeting naming the store, one "• 2 x Ankara Dress (M): GH₵496" line per item, "Total: GH₵636", the shopper's details (only those filled in, trimmed), and a closing line asking the vendor to confirm availability, payment and delivery. The total is before delivery | Approved |
| 2026-12-14 | CW2: Phone numbers (11.18): digits only; a leading 00 removed; a 10 digit number starting with 0 is Ghanaian and gets 233; the result must be 8 to 15 digits. A number that fails gives no link, and the WhatsApp buttons and links hide (the cart page shows a note instead) | Approved |
| 2026-12-14 | CW3: The link is `https://wa.me/<number>?text=<message>`, the message encoded with `encodeURIComponent` so spaces, line breaks, & and ₵ arrive as typed; an empty message opens the chat with nothing typed | Approved |
| 2026-12-14 | CU1: The cart page: store navbar, breadcrumbs (store, then Cart), the heading "Your cart", then the items beside a 384px summary from 1024px (the summary stays in view while scrolling), stacked below; "Continue shopping" and "Clear cart" under the items; the store footer. Search engines are asked not to list it | Approved |
| 2026-12-14 | CU2: An item row: the 64px photo (80px from 640px, 8px corners), the name (15px semibold, a link to the product), the option in words ("Size: M") and "GH₵248 each" in 13px grey; the approved quantity control; a 44px bin button, grey, red on a pale red square on hover; the item total in 16px semibold. The list starts with the store's logo, name and item count | Approved |
| 2026-12-14 | CU3: The summary card (24px inside): "Subtotal (3 items)", "Delivery: Not included" and the 24px total under a line, then "Your details" (optional), the 52px WhatsApp button and the 13px note | Approved |
| 2026-12-14 | CU4: The notes use the approved Textarea with its 120px smallest height (TA1), not the brief's 100px, so every text box matches. Name up to 60 characters, area 80, notes 300 with the approved counter | Approved |
| 2026-12-14 | CU5: The empty cart is its own small part rather than the approved EmptyState, because the brief asks for a 24px heading (EmptyState's is 18px): a bag in an 80px circle, "Your cart is empty", one sentence and "Continue shopping" | Approved |
| 2026-12-14 | CU6: The checkout button says "Send order on WhatsApp" and opens WhatsApp in a new tab (dark text on WhatsApp green, 5.92 to 1). The note under it says the order is placed once the vendor replies, and payment and delivery are arranged with them; Dwadie doesn't take payments | Approved |
| 2026-12-14 | CU7: After an item is removed or the cart is cleared, the keyboard focus moves to the "Your cart" heading (the button is gone) and screen readers hear what happened | Approved |
| 2026-12-14 | CUT1: Files: the cart's parts in `components/cart/`; the rules in `lib/cart.ts`, the state in `lib/cart-store.ts`, saving in `lib/cart-storage.ts`, the WhatsApp builders in `lib/whatsapp.ts`; the page in `app/[storeSlug]/cart/page.tsx` | Approved |
| 2026-12-14 | CUT2: Changes to approved Phase 10 code: `StoreCartProvider.tsx`, `StoreCartDialog.tsx` and `app/[storeSlug]/layout.tsx` removed (CA3, CS1); the navbar's cart is a link to the cart page and the product page's "View cart" is a link; the cart and WhatsApp helpers moved out of `lib/storefront.ts` (CA4), `singleItemLine` is now `singleCartItem`, and `storefrontCartHref` and `cartOptionText` were added; the store header, footer and product actions hide their WhatsApp link when the number can't be used | Approved |
| 2026-12-14 | CUT3: Previews: `app/dev/components/CartPreviews.tsx` under a new "Phase 11" heading, using preview stores of their own so they never change Ama's Fashion's cart; it shows the built message and the number examples (invented numbers, as text only), and its WhatsApp button uses the test number. The Phase 10 interactive previews now add to Ama's Fashion's real saved cart | Approved |
| 2026-12-14 | CUT4: Checks: type check, lint and production build pass; the cart rules, message, number and link builders and saved-data reading were run on sample and broken inputs; the full flow ran in a headless Edge browser on a production server (port 3100, stopped afterwards): adding from a product page and a card, the count across pages, the cart page, typing details, plus, remove, reload and clear, with no console errors; `/dev/components` on the owner's server on port 3000 (left running) | Approved |
| 2026-12-14 | BATCH4: The project owner approved tasks 12.1 to 12.16 in advance ("code all the step for this section. make sure it follows the instruction"), after the 12.1 design proposal (ST1 to ST9, and SGH1 to SGH4, proposed as SH1 to SH4 but renamed because SH is already used by SectionHeading). Those and the choices below (SGD, SGT) were made by Claude Code following the brief and the earlier decisions, and are recorded here for review; each task stayed "Under code review" until the owner reviewed the code, then approved all of them on 2026-12-14 | Approved |
| 2026-12-14 | ST1: One settings area with four tabs, each with its own address: Business (`/dashboard/settings`: 12.5 and 12.13), Branding (`/dashboard/settings/branding`: 12.6, 12.7 and 12.9, with 12.10 beside them), Social links (`/dashboard/settings/social`: 12.12) and Account (`/dashboard/settings/account`: 12.14 and 12.15). "Account settings" opens the Account tab | Approved |
| 2026-12-14 | ST2: The sidebar's "Storefront" and the overview's "Customize storefront" (both led to `/dashboard/storefront`, which doesn't exist) open the Branding tab, as do the checklist's logo and cover actions. A change to approved Phase 7 data in `lib/dashboard.ts` | Approved |
| 2026-12-14 | ST3: The accent colour is chosen, saved with the tab and shown in the store preview only. The live store pages don't use it yet (open item) | Approved |
| 2026-12-14 | ST4: Every suggested colour keeps white text at 4.5 to 1 or better. A typed HEX colour must be a real HEX colour and also reach 4.5 to 1, or it is refused with a message saying what to change | Approved |
| 2026-12-14 | ST5: No backend: "Save changes" checks the tab, keeps the values while the page is open and says "Changes saved."; a reload starts again from the sample values; "Cancel" puts back the last saved values. Both stay off until something changes | Approved |
| 2026-12-14 | ST6: The approved fields are reused: from onboarding BusinessNameField, BusinessCategoryField, BusinessDescriptionField, WhatsAppNumberField (with CountryCodeSelector), RegionSelector, CityField, LogoUpload and CoverUpload; from sign in EmailField, PasswordField and PasswordRequirements; and the sign up form's Input fields for full name and phone, with the same checks | Approved |
| 2026-12-14 | ST7: The store link (`dwadie.co/amasfashion`) is shown but can't be changed, so links already shared keep working | Approved |
| 2026-12-14 | ST8: The settings start from Ama's Fashion's sample details. The WhatsApp and phone numbers are invented examples in the fields' format; the owner's test number is never printed | Approved |
| 2026-12-14 | ST9: Each tab has its own Cancel and Save at the bottom. The password change is a separate form with its own "Update password" button | Approved |
| 2026-12-14 | SGH1: The heading "Settings": 24px on phones, 28px from 640px, bold, in the heading font; under it one 14px grey line: "Manage your store's details, branding, social links and account." | Approved |
| 2026-12-14 | SGH2: It is the page's only main heading (h1), the same on every tab | Approved |
| 2026-12-14 | SGH3: No buttons in the header; the tabs sit 24px below it, and the tab's content 24px below the tabs | Approved |
| 2026-12-14 | SGH4: The header, tabs, panels and editors are Server Components; only the tab forms, the colour picker and the password form run in the browser | Approved |
| 2026-12-14 | SGD1: Tabs (12.2, 12.3): 44px tall, 14px semibold, 16px either side; the open tab has a 2px green line and green words and is marked as the current page; the others are grey, darker on hover. The row sits on a 1px line and scrolls sideways on narrow phones. Tab titles: "Settings", "Branding settings", "Social links settings", "Account settings". The Branding tab highlights "Storefront" in the sidebar, the others "Settings" | Approved |
| 2026-12-14 | SGD2: Panels (12.4): white, a 1px light edge, 12px corners, 24px inside; an 18px heading that names the panel for screen readers, an optional 14px grey line, the content 24px below. Panels sit 24px apart; fields stay under 560px or 640px wide | Approved |
| 2026-12-14 | SGD3: Business tab (12.5, 12.13): "Business profile" (name, the store link in a grey box with a note, category, description) and "Contact and location" (WhatsApp number with its country code, an optional "Phone number for calls", then region and town side by side from 640px) | Approved |
| 2026-12-14 | SGD4: Logo and cover (12.6, 12.7): the approved upload boxes, now with "Replace" beside "Remove" (SGT2). While a change isn't saved, a dark amber note says so ("New logo not saved yet..." or "Your cover will be removed...", 7.09 to 1). Replacing a cover shows the saved one small (160px) above the new one as "Current cover" | Approved |
| 2026-12-14 | SGD5: Colour swatches (12.8): 36px squares with 8px corners and a faint inner edge; the chosen one has a 2px dark ring with a gap and a white tick. They are radio buttons underneath, so arrow keys move between them and screen readers hear each colour's name | Approved |
| 2026-12-14 | SGD6: Accent colours (12.9): Forest green #113F36 (11.74 to 1, the default, Dwadie's own green), Teal #0F766E (5.47), Royal blue #1D4ED8 (6.70), Purple #6D28D9 (7.10), Wine #9F1239 (8.02), Burnt orange #B45309 (5.02) and Charcoal #1F2937 (14.68). The optional HEX box takes 3 or 6 digits with or without #, is written as #RRGGBB, is used as soon as it passes, and shows its message after leaving the box or trying to save. A line shows the chosen colour and its contrast with white | Approved |
| 2026-12-14 | SGD7: Store preview (12.10): a framed picture of the store page with a "Preview" bar: the 96px cover, the 48px logo (or initials), name and details, and two sample product cards whose price and button use the accent colour. Nothing in it can be clicked or tabbed to; screen readers hear one sentence about it. From 1024px it sits in a 320px column beside the panels and stays in view; on smaller screens it comes after them. A note under it says the store page will use the colour in a later update | Approved |
| 2026-12-14 | SGD8: Social links (12.11, 12.12): four optional fields (WhatsApp, Instagram, Facebook, TikTok), each 48px with the platform's icon and name as its label and an example address inside. A link must be on the platform's own site (wa.me, whatsapp.com, instagram.com, facebook.com, fb.com, tiktok.com) and point to a page there; "https://" is added when saving. Message: "Enter your Instagram link, like https://instagram.com/yourstore." | Approved |
| 2026-12-14 | SGD9: Account tab (12.14, 12.15): "Personal information" (full name, email address, phone number) with its own Cancel and Save, then "Password": current password, new password with its requirements, and the new one again. The new one must also differ from the current one. "Update password" checks them, empties the boxes and says "Password updated." | Approved |
| 2026-12-14 | SGD10: Save actions (12.16): a 14px green message on the left ("Changes saved." or "Changes undone."), then Cancel (outline) and Save changes on the right from 640px; on phones both are full width with Save on top. After either is pressed the keyboard moves to the message, as both buttons turn off | Approved |
| 2026-12-14 | SGT1: Files: the parts in `components/settings/`; tabs, starting values, checks, social sites and colours in `lib/settings.ts`; the four pages in `app/dashboard/settings/` | Approved |
| 2026-12-14 | SGT2: Change to approved code: the shared ImageUpload (6.12, 6.13) gains a visible "Replace" button beside "Remove", once a picture is chosen, which opens the same file chooser (the box itself already did). Onboarding shows it too | Approved |
| 2026-12-14 | SGT3: Every tab form shares `useSettingsForm`: the values on screen and the last saved ones, Save and Cancel on only while they differ, messages only after the first try, the keyboard to the first box to fix, and the status message. It reuses `hasNoErrors` and `focusFirstFieldWithError` | Approved |
| 2026-12-14 | SGT4: Chosen pictures are previewed on the device (`URL.createObjectURL`, as onboarding does). A preview that was never saved is let go when it is replaced, removed or cancelled | Approved |
| 2026-12-14 | SGT5: Changes to approved Phase 7 code: in `lib/dashboard.ts`, the sidebar's Storefront, "Customize storefront", and the checklist's logo and cover actions lead to the Branding tab (ST2), and "Account settings" to the Account tab (ST1). "Share store link" still leads to `/dashboard/storefront` (open item). The preview page's sample sidebar link changed to match | Approved |
| 2026-12-14 | SGT6: Previews: `app/dev/components/SettingsPreviews.tsx` under a new "Phase 12" heading: every part with its cases (messages on and off, pictures to replace and remove, colours, preview variants), the password form, and links to the four real tabs | Approved |
| 2026-12-14 | SGT7: Checks: type check, lint and production build pass (the four pages are built ahead of time); the colour, HEX, social link and password checks were run on sample inputs; every tab was used in a headless Edge browser on a production server (port 3100, stopped afterwards): saving with mistakes, saving, cancelling, swatches, a refused HEX colour, removing the cover, the social links tidied on saving, the password form, the dashboard links, and phone and laptop sizes, with no console errors; `/dev/components` on the owner's server on port 3000 (left running) has every Phase 12 section and no repeated ids | Approved |
| 2026-12-14 | BATCH5: The project owner approved tasks 13.1 to 13.12 in advance ("code every step and make sure the code you test to see no error"). The choices below (SUB, SUD, SUT) were made by Claude Code following the brief and the earlier decisions, and are recorded here for review; each task stayed "Under code review" until the owner reviewed the code, then approved all of them on 2026-12-14 | Approved |
| 2026-12-14 | SUB1: One page, `/dashboard/subscription`, where the sidebar's "Subscription", the profile menu and the overview's "Manage subscription" already lead: the heading, the current plan beside the usage, "Compare plans" with the billing period switch, and the billing history | Approved |
| 2026-12-14 | SUB2: The plans are the landing page's three (3.24): their names, descriptions and features come from `samplePricingPlans` unchanged, and the monthly prices are the same (GH₵0, GH₵49, GH₵129). Mock pricing, as on the landing page | Approved |
| 2026-12-14 | SUB3: Yearly billing is offered (13.6 says "if offered"): a year costs ten months (GH₵490 and GH₵1290), shown as "2 months free" and "Save GH₵98 a year". Invented, like the rest of the pricing; the owner confirms or removes it | Approved |
| 2026-12-14 | SUB4: No payments (no backend): confirming a change updates the plan, the usage limits and the billing history on the page until it is reloaded, and says nothing was charged. The new plan starts today and is paid in full (no part-period credit); the free plan adds no payment | Approved |
| 2026-12-14 | SUB5: Ama's Fashion is on Growth, paid monthly since 12 September 2026, renewing on 12 January 2027 with 48 products, as on the overview's Subscription card (7.23). Its billing history has five invented payments, one failed and paid the next day | Approved |
| 2026-12-14 | SUB6: A plan with room for fewer products than the store has can't be chosen: the dialog says how many products to archive (with a link to Products) and its confirm button is off. With 48 products, Starter (10) is blocked | Approved |
| 2026-12-14 | SUD1: The page heading reuses SettingsHeader (12.1) with the words "Subscription" and "Your plan, what your store uses of it, and your payments.", so dashboard pages share one heading style | Approved |
| 2026-12-14 | SUD2: The current plan card (13.1 to 13.3): a white panel like the settings panels; "Current plan" in 13px grey, the plan's name as a 24px heading with a green Active badge; the price in 18px with "Billed monthly · Up to 100 products"; "Started on" and "Renews on" (13px label, 15px date written in full) over a light line; and an outline "Change plan" that jumps to the plans. A free plan has no renewal date. After a change, a green message sits beside the button | Approved |
| 2026-12-14 | SUD3: Usage (13.4, 13.5): products against the plan's limit with the approved usage bar (7.22, amber from 80%) and "52 products left on your plan"; categories, which no plan limits, as a count with "No limit on your plan" and no bar. On Business, products have no bar either | Approved |
| 2026-12-14 | SUD4: The billing period switch (13.6): a 40px grey track holding two 32px parts, the chosen one white with a soft shadow; "Yearly" carries a lime "2 months free" tag. Two hidden radio buttons, so arrow keys work and screen readers hear "Billing period". It sits beside the "Compare plans" heading from 640px, under it on phones | Approved |
| 2026-12-14 | SUD5: Plan cards (13.7 to 13.9): the pricing card's shape, lined-up rows and grid (3.22, 3.24), with the feature checks as a part of their own. The price is 36px (40px on the landing page) with the yearly saving under it in green. The current plan has the green outline and a lime "Your plan" tag where the pricing card shows "Recommended", and its button says "Your current plan" and is off. Other buttons say what happens: "Upgrade to Business" (solid), "Switch to Starter" or "Switch to yearly billing" (outline) | Approved |
| 2026-12-14 | SUD6: The confirmation (13.10), in the approved Modal: the action as the title, then plan, billing period, price, start and renewal dates between light lines, "Pay today" in bold, the product warning if any, and a grey note that nothing is charged. Cancel and "Confirm upgrade" or "Confirm change". Confirming turns it into "You're on Business" with the dates and the payment reference, and "Done" | Approved |
| 2026-12-14 | SUD7: Billing history (13.11, 13.12): a white bordered panel with an 18px heading; from 640px a table with a pale grey heading row (Date, Amount, Reference, Status), the amount semibold with what it paid for under it, the reference in a monospaced font, and the status in the approved Badge (Paid green, Failed red, Refunded grey). On phones each payment is a small two column card with its own labels, so nothing scrolls sideways. No payments: one grey line | Approved |
| 2026-12-14 | SUT1: Files: the parts and the page's assembly in `components/subscription/`; plans, prices, dates, usage and payments in `lib/subscription.ts`; the page in `app/dashboard/subscription/page.tsx` | Approved |
| 2026-12-14 | SUT2: Dates are kept as YYYY-MM-DD and written out with `Intl` in UTC, so the server and the browser always show the same day. Today's date is read only when a plan is chosen, never while the page is drawn. A month after 31 January is the last day of February | Approved |
| 2026-12-14 | SUT3: The parts are Server Components except UpgradeDialog (it moves the keyboard to "Done") and the page's assembly, which keeps the subscription, the payments, the period shown and the plan being confirmed. After a confirmed change the keyboard moves to the message on the plan card, as the button that opened the dialog is then off | Approved |
| 2026-12-14 | SUT4: The billing table keeps its table roles on every part, because some browsers stop treating a table as one when its display changes for phones; on phones the column headings are hidden visually but still read | Approved |
| 2026-12-14 | SUT5: No approved code was changed. The page reuses Badge, Button, ButtonLink, Modal, UsageProgressBar, SettingsHeader, `formatCedis` and the sample subscription and categories | Approved |
| 2026-12-14 | SUT6: Previews: `app/dev/components/SubscriptionPreviews.tsx` under a new "Phase 13" heading: every part with its cases (free and paid plans, usage near and at the limit and with no limit, the switch driving the cards, the three dialog cases, each payment status, an empty history), and a link to the real page | Approved |
| 2026-12-14 | SUT7: Checks: type check, lint and production build pass; the plan, price, date and reference helpers were run on sample inputs (prices match the landing page, month ends, leap years); the page was used in a headless Edge browser on a production server (port 3100, stopped afterwards): the yearly switch, the blocked Starter dialog, a full upgrade to Business (plan, usage, history and focus updated), the "Change plan" jump, phone and laptop layouts and the overview's links, with no console errors; `/dev/components` on the owner's server on port 3000 (left running) has every Phase 13 section and no repeated ids | Approved |
| 2026-12-14 | BATCH6: The project owner approved tasks 14.1 to 14.12 in advance ("code everything here"). The choices below (AN, AND, ANT) were made by Claude Code following the brief and the earlier decisions, and are recorded here for review; each task stayed "Under code review" until the owner reviewed the code, then approved all of them on 2026-12-14 | Approved |
| 2026-12-14 | AN1: One page, `/dashboard/analytics`, where the sidebar's "Analytics" already leads: the heading with the date range, the three figure cards, the figure over time, popular products beside traffic sources, and the note about WhatsApp attempts | Approved |
| 2026-12-14 | AN2: Sample data, like the overview's chart (DA1): the storefront and product views per day and per week are the overview's own, so the 30 day cards match the overview (2,340 and 5,810). WhatsApp attempts add up to the overview's 186. Product and source figures are invented and stay below each period's totals | Approved |
| 2026-12-14 | AN3: One date range for the whole page (Last 7, 30 or 90 days, as on the overview), so the cards, chart, products and sources always cover the same days. It starts on Last 30 days. The 90 day view is 13 whole weeks, shown per week, as on the overview | Approved |
| 2026-12-14 | AN4: The WhatsApp figure is called "WhatsApp checkout attempts" everywhere on the page ("WhatsApp attempts" as a table heading): a shopper pressing "Send order on WhatsApp". It is never called an order or a sale (CA5) | Approved |
| 2026-12-14 | AN5: Traffic sources are the places Dwadie can recognise from the page a visitor came from: WhatsApp, the Dwadie marketplace, Instagram, Facebook and search engines; everything else is "Direct and other", and a note says some apps hide where a link was opened. Shown as whole percentages adding up to 100, in a fixed order, so a source keeps its place when the period changes | Approved |
| 2026-12-14 | AN6: The chart's line and the source bars use a mid green, #1A7F5A (4.97 to 1 on white), not Dwadie's dark green #113F36, which the chart colour checks flag as too dark and grey for a thin line. Checked with the data visualisation palette validator: all checks pass | Approved |
| 2026-12-14 | AND1: Heading (14.1): reuses SettingsHeader (12.1): "Analytics" at 28px (24px on phones) and "How shoppers find your store, what they look at, and how often they start an order." The date range sits on its right from 1024px | Approved |
| 2026-12-14 | AND2: Date range (14.2): a visible "Date range" label, a 40px picker like the overview's (7.17), and the exact dates under it in 13px grey ("13 Nov 2026 to 12 Dec 2026", day first), which screen readers hear after the choice | Approved |
| 2026-12-14 | AND3: Figure cards (14.3 to 14.5): the approved statistic card (7.15), one per figure with the shop, eye and chat icons, the period as its note; three across from 640px, stacked on phones | Approved |
| 2026-12-14 | AND4: Trend chart (14.6): a white card headed with the figure's name ("Storefront views over time") and "Per day, last 30 days." ("Per week" for 90 days); a switch of three choices to pick the figure (the "editable" part); a 240px chart with one 2px green line, faint 1px grid lines, numbers up the side and dates underneath (as on the overview), an 8px dot on the newest point, and a crosshair and tooltip on hover. One line, so no legend. "View as table" shows the same figures in a 240px scrolling table, newest first. "Sample data for illustration." under it | Approved |
| 2026-12-14 | AND5: Popular products (14.7, 14.8): a white card with "Popular products", "Most viewed, last 30 days." and "All products"; rows with a 40px square photo (8px corners) and the name (cut with ... when long), then Views and WhatsApp attempts, the numbers and their headings right aligned with equal width digits. On narrow phones the table scrolls inside the card | Approved |
| 2026-12-14 | AND6: Traffic sources (14.9, 14.10): a white card with "Traffic sources" and one line per source: its name on the left, the percentage in semibold on the right, and an 8px bar under them as long as the share, all in the one green. The bar is hidden from screen readers, as the percentage says it | Approved |
| 2026-12-14 | AND7: The note (14.11): a pale blue box with an information icon (5.49 to 1): "Checkout attempts are not sales", that an attempt shows a shopper wants to buy, that payment and delivery are agreed in WhatsApp so Dwadie can't see completed orders, and that the figures are samples for now | Approved |
| 2026-12-14 | AND8: Layout (14.12): blocks 24px apart; products and sources stacked, then side by side from 1024px (products a little wider) | Approved |
| 2026-12-14 | ANT1: Files: the parts and the assembly in `components/analytics/`; figures, ranges, products, sources and the chart colour in `lib/analytics.ts`; the page in `app/dashboard/analytics/page.tsx` | Approved |
| 2026-12-14 | ANT2: The trend drawing is a new part built the same way as the overview's (PerformancePlot): hand drawn SVG, measured width, round side numbers, dates counted back from the newest. PerformancePlot draws its two fixed lines, so it was not changed | Approved |
| 2026-12-14 | ANT3: The parts are Server Components except the trend chart (it remembers the table switch), its drawing (it measures its width and follows the pointer) and the assembly, which keeps the date range and the figure shown | Approved |
| 2026-12-14 | ANT4: No approved code was changed. The page reuses StatisticsCard, SettingsHeader, the overview's date options, points, products and number format | Approved |
| 2026-12-14 | ANT5: Previews: `app/dev/components/AnalyticsPreviews.tsx` under a new "Phase 14" heading: every part with its cases, all following one date range picker, and a link to the real page | Approved |
| 2026-12-14 | ANT6: Checks: type check, lint and production build pass; the totals, product figures, source shares and colours were checked with Node (30 day totals match the overview; shares add up to 100); the page was used in a headless Edge browser on a production server (port 3100, stopped afterwards): the date range and its dates, the cards, the chart's axes and tooltip, the figure switch, the table view, the 90 day view, the products' alignment and 40px photos, the sources, and a 375px phone, with no console errors. A phone overflow (the products table widening the page) was found and fixed. `/dev/components` on the owner's server on port 3000 (left running) has every Phase 14 section and no repeated ids | Approved |
| 2026-12-14 | BATCH7: The project owner approved tasks 15.1 to 15.30 in advance ("code every step by step under this section."). The choices below (ADM, ADB, ADD, ADT) were made by Claude Code following the brief and the earlier decisions, and are recorded here for review; each task stayed "Under code review" until the owner reviewed the code, then approved all of them on 2026-12-14 | Approved |
| 2026-12-14 | ADM1: A separate `/admin` area: `/admin` (overview and figures), `/admin/businesses` (search, filters, table), `/admin/businesses/<id>` (details, subscription, suspend and restore), `/admin/users`, `/admin/plans`, `/admin/subscriptions` and `/admin/settings`. The sidebar lists Overview, Businesses, Users, Plans, Subscriptions and Settings | Approved |
| 2026-12-14 | ADM2: Colours: sidebar forest green #113F36 with white labels (11.7 to 1); the current page a lighter green #1E5A4D (white on it 8.0 to 1); a cream content background #FAF6EC (new token); white cards; danger controls in the approved red (Button's destructive variant) | Approved |
| 2026-12-14 | ADM3: A new AdminLayout in `components/admin/`, separate from DashboardLayout, with the same 248px sidebar and 68px header sizes. Below 1024px the sidebar opens as a drawer from the header's menu button, like the vendor dashboard's | Approved |
| 2026-12-14 | ADM4: No pretend sign in or role check, and nothing claims the area is protected: the sidebar says access isn't checked yet. Admin pages ask search engines not to list them (`noindex, nofollow`), which hides nothing. Real access control must be checked on the server for every admin page and action (open item) | Approved |
| 2026-12-14 | ADM5: Sample data in `lib/admin.ts`: 24 businesses (the first eight are the marketplace's sample shops; Ama's Fashion keeps the vendor dashboard's owner, plan and dates), 28 accounts (the 24 owners and 4 people with no business yet), each business's subscription, and the three Phase 13 plans. Emails use example.com | Approved |
| 2026-12-14 | ADM6: Every admin action is pretend: suspend, restore, create plan, edit plan and save settings change only what the page shows until it is reloaded, and each says "Sample only: nothing was saved" | Approved |
| 2026-12-14 | ADM7: The lists keep their search, filters and page in the address (`?q=&category=&status=&plan=&page=`), so a filtered list can be shared, reloaded or returned to with Back, and the approved link based Pagination works. 10 rows per page | Approved |
| 2026-12-14 | ADM8: Platform revenue is the monthly value of paid subscriptions that haven't expired, at businesses that aren't suspended; a yearly plan counts as a twelfth of its price. Shown to the nearest cedi with thousands commas (GH₵870). Active subscriptions counts the same plans (12) | Approved |
| 2026-12-14 | ADM9: Statuses in the approved Badge. Business: Active (green), Pending review (amber), Suspended (red). Subscription: Active (green), Expiring soon (amber, within 14 days), Expired (grey; red is kept for things an administrator did). User: Active, Email not verified, Suspended (a suspended business's owner) | Approved |
| 2026-12-14 | ADM10: Plan fields: the billing period reuses BillingPeriodToggle (13.6); features use the approved Switch; the product limit is a number with an Unlimited checkbox; the price is required, 0 or more, at most 2 decimals and at most GH₵100,000; the name is required, at most 40 characters, and not another plan's | Approved |
| 2026-12-14 | ADM11: The administrator is "Kwame Boateng, Platform administrator", invented, with an example.com email | Approved |
| 2026-12-14 | ADM12: The profile menu has Admin settings, Back to marketplace and Log out (to `/sign-in`, like the vendor dashboard's) | Approved |
| 2026-12-14 | ADB1: AdminBrand uses the approved Logo in white at its 120px size. "Dwade" in the brief means Dwadie | Approved |
| 2026-12-14 | ADB2: Under it, "Admin workspace" in 12px semibold white at 70% (6.6 to 1 on forest green; the proposal's 8 to 1 was a miscount) | Approved |
| 2026-12-14 | ADB3: The brand area is 68px tall to line up with the header, 20px padding, with a faint white line under it. The wordmark leads to `/admin`, named "Dwadie admin overview" for screen readers | Approved |
| 2026-12-14 | ADB4: AdminBrand is a Server Component in `components/admin/AdminBrand.tsx` | Approved |
| 2026-12-14 | ADD1: The current page's row is the lighter green, bold, with a 3px lime bar on its left. The two greens are only 1.5 to 1 apart, so the bar and the bold text carry the difference. Other rows: white text, a faint white hover; keyboard focus is the lime outline used on dark green | Approved |
| 2026-12-14 | ADD2: Header: on phones and tablets the menu button, the logo (to `/admin`) and a lime "Admin" badge; from 1024px an "Admin / page" trail. On the right the administrator's name and role (from 640px) beside the 40px Avatar that opens the menu | Approved |
| 2026-12-14 | ADD3: The overview shows the three figures (each with a short note) and the five newest businesses in the businesses table, with "See all businesses" | Approved |
| 2026-12-14 | ADD4: Tables are white bordered panels: a table from 768px, and on phones each row becomes a small card with its own labels (as the approved billing history, 13.12). Under each: "Showing 11 to 20 of 24 businesses" and the pages. The number found is announced after each change; no matches shows the approved EmptyState with a Clear button | Approved |
| 2026-12-14 | ADD5: Business page: a back link, a 64px Avatar, the name as the heading, the status badge and the storefront address. Only the sample shop has a storefront page, so only its address is a link (new tab); the others show the address as text. Actions on the right from 1024px. A suspended business shows a red notice with the reason. Profile and subscription panels side by side (3 to 2) from 1024px; the subscription shows days left or since expiry and the product usage bar (one line for unlimited plans) | Approved |
| 2026-12-14 | ADD6: Suspend dialog: an amber warning about what suspending does, a required reason (10 to 500 characters, with the counter), Cancel and a red "Suspend business"; clicks outside don't close it. After suspending or restoring, the keyboard moves to the result message, as the pressed button is gone. Restoring makes a business Active, also one that was Pending review | Approved |
| 2026-12-14 | ADD7: Plans page: a card per plan (name, price, product limit, each feature ticked or dashed, Edit) and "Create plan". Create and edit use the same form in the approved Modal (480px). The features are the pricing section's: Featured in category listings, Store visit insights, Verified business badge and Priority support. The price box shows GH₵ fixed at its start. The billing period toggle hides its "2 months free" tag here. Plans are shown at their monthly prices | Approved |
| 2026-12-14 | ADD8: Platform settings: General (platform name, support email), New businesses (allow sign ups, review before going live) and Subscriptions (reminder 1 to 30 days before expiry, grace period 0 to 14 days), with the vendor settings' Cancel and Save behaviour (12.16) | Approved |
| 2026-12-14 | ADT1: `lib/admin.ts` holds the data and plain helpers (filters, pages, figures, checks). Statuses are measured from a fixed date, 2026-12-14, so the pages built ahead of time always agree with the browser | Approved |
| 2026-12-14 | ADT2: The lists read the address with `useSearchParams` inside Suspense (the unfiltered first page shows until then), and write it with `window.history.replaceState`, which Next.js passes on to `useSearchParams` (its linking and navigating guide). The typed words are kept in state so typing never lags, and are read again when Back or Forward changes the address. Known limit: pressing the sidebar's own Businesses link while searching keeps the typed words | Approved |
| 2026-12-14 | ADT3: New theme tokens in `app/globals.css`: `cream` (#FAF6EC) and `primary-light` (#1E5A4D). A change to approved code | Approved |
| 2026-12-14 | ADT4: Changes to approved code, each with defaults that keep the old behaviour: Logo gains `href` and `linkLabel`; MobileSidebarDrawer gains `label` and `tone` ("forest" makes it green with a white close button); BillingPeriodToggle gains `showYearlyOffer`; `lib/sample-store.ts` exports `sampleDomain`. The vendor drawer was checked: still white and named "Dashboard menu" | Approved |
| 2026-12-14 | ADT5: `app/admin/layout.tsx` sets the tab title ("Businesses | Dwadie admin") and the `noindex` request and draws nothing; each page wraps itself in AdminLayout. The 24 business pages are built ahead of time; an unknown id shows the not found page with a 404 status | Approved |
| 2026-12-14 | ADT6: The create and edit forms share PlanFormDialog. Each opening gets a fresh form, and the edit form stays in place after closing, so the keyboard goes back to the Edit button pressed | Approved |
| 2026-12-14 | ADT7: Checks: type check, lint and production build pass; `lib/admin.ts` was tested with Node (18 groups: the data, dates, statuses, figures, reading and writing the address, filters, pages, every form check and plan conversions); every admin page was used in a headless Edge browser on a production server (port 3100, stopped afterwards): search, filters, pages and Back, suspend and restore with focus, plan create and edit with mistakes, settings, and a 375px phone (no sideways scrolling on any admin page; the forest drawer opens, closes and follows links), with no console errors. `/dev/components` on the owner's server on port 3000 (left running) has every Phase 15 section and no repeated ids; its only console messages are the two known older ones | Approved |
| 2026-12-14 | VS1: Every page of a store's website sits under the store's address: `/amasfashion` (homepage), `/shop`, `/collections/<category>` (as the dashboard's `buildCategoryPublicUrl` already uses), `/search?q=`, `/wishlist`, `/about`, `/contact`, `/faq` and `/policies/<policy>` (delivery, returns, payment, privacy). `/products/<product>` and `/cart` stay where they are | Approved |
| 2026-12-14 | VS2: `/amasfashion` becomes the store's marketing homepage and today's product list moves to `/shop`. This changes approved 10.28 | Approved |
| 2026-12-14 | VS3: One shared frame (a layout) for every store page, with the store's own header and footer. The browser tab shows only the business name, without "\| Dwadie" | Approved |
| 2026-12-14 | VS4: The vendor's accent colour styles their website only when it passes the existing readability check (`readableWithWhite` in `lib/settings.ts`) | Replaced by VS8 |
| 2026-12-14 | VS5: Dwadie stays in the background: its only mention is a small "Website by Dwadie" line in the footer | Replaced by VS9 |
| 2026-12-14 | VS6: The wishlist is kept per store in the browser's storage, like the cart | Approved |
| 2026-12-14 | VS7: Website content is sample data in a new `lib/store-website.ts`; editing it in the dashboard comes in a later phase | Approved |
| 2026-12-14 | VS8: Each website has a primary colour and an accent colour, and each is used only when it passes the existing readability check (`readableWithWhite`). Both are kept in the website content for now, as the dashboard's branding settings hold only an accent colour; editing them in the dashboard comes later | Approved |
| 2026-12-14 | VS9: Dwadie stays in the background on a vendor's website: the footer has only a small "Browse the Dwadie marketplace" link and a subtle "Powered by Dwadie" line. The marketplace keeps Dwadie's own branding | Approved |
| 2026-12-14 | VS10: The marketplace stays the main place to discover shops. Every marketplace business gets a sample store and a website (16.32, 16.33), so its card, name and "Visit store" open the vendor's website | Approved |
| 2026-12-14 | VS11: One source for products: a product is added once in the dashboard and appears on the store's website and, when published, in the marketplace, its categories and search. Both marketplace pages (`/` and `/marketplace`) read the stores' data (16.34), so price, description, photo and stock changes show everywhere | Approved |
| 2026-12-14 | VS12: A marketplace product opens a Dwadie-branded product page at `/marketplace/<store>/<product>` showing the full details and the vendor selling it, with a "Visit store" link to the vendor's website. `/marketplace` is Dwadie's own address, so it cannot clash with a store's name | Approved |
| 2026-12-14 | VS13: The roadmap grows to 38 tasks: 16.32 and 16.33 are replaced by the marketplace connection block (16.32 to 16.37), and the dashboard's "View storefront" becomes 16.38. 16.3 covers both colours and 16.9 the two Dwadie lines | Approved |
| 2026-12-14 | VS14: Store websites default to the existing Dwadie colour tokens (primary #113F36, accent #D6F36B, background #FFFFFF and #F7F8F2, text #17221E and #5B6C63, borders #E2E8E3, and the existing success, warning and error colours). The brief's table differs only slightly; the existing secondary text is the more readable one (5.2 to 1 against 4.6 to 1) | Approved |
| 2026-12-14 | VS15: A vendor's primary and accent colours control primary buttons, links, active navigation, selected product options, interactive elements, the promotion banner and small highlights. Page backgrounds and text stay neutral. The primary colour must carry white text at 4.5 to 1 or more (so it also reads as link text on white); the accent must carry the dark text colour at 4.5 to 1 or more. A colour that fails falls back to Dwadie's default. Hover shades are worked out from the vendor's colour | Approved |
| 2026-12-14 | VS16: New `store-primary` and `store-accent` colour tokens in `app/globals.css`, defaulting to Dwadie's colours. Each website's frame sets them to the vendor's colours, so components use them like any other colour (`bg-store-primary`). This adds tokens to approved code; no existing token changes | Approved |
| 2026-12-14 | VS17: Store website text uses the existing fonts (Plus Jakarta Sans for headings, Inter for the rest). Sizes, phone then desktop: hero heading 36px and 56px; page heading 32px and 40px; section heading 24px and 30px; product title 14px and 16px; body 16px (14px where space is tight); supporting text 13px | Approved |
| 2026-12-14 | VS18: Store websites get their own container, leaving the shared PageContainer (1280px) unchanged: at most 1320px wide, with 16px side padding on phones, 20px from 640px, 32px from 1024px and 48px from 1280px. Sections are 56px apart on phones and 80px on desktop; product cards have 16px gaps on phones and 24px on desktop. 1px borders, 12px card corners, the existing 10px control corners, and shadows only on menus and drawers | Approved |
| 2026-12-14 | VS19: Each website has one of nine business types, each with its own layout choices so stores do not look identical. Fashion: hero photo beside the text, tall 4 to 5 product photos, 4 columns. Restaurants and food: full width hero, wide 4 to 3 photos, 3 columns. Electronics: beside, square photos showing the whole item on white, 4 columns. Beauty and skincare: beside, tall, 4. Groceries: beside, square, 4. Furniture: full width, wide, 3. Appliances: beside, square whole item on white, 4. Arts and crafts: full width, square, 3. General merchandise: beside, square, 4. Vendors may choose differently in the dashboard later | Approved |
| 2026-12-14 | VS20: The roadmap grows to 41 tasks: 16.3 "Store colours" is replaced by four foundation tasks (16.3 Business types and styles, 16.4 Store colours and checks, 16.5 Store theme tokens, 16.6 Store layout and text styles), and every later task moves up by three (the frame starts at 16.7; "View storefront" is 16.41). The task numbers in the 16.1 code comments were updated to match. 16.3 and 16.4 will add a business type and colours to the 16.1 content type | Approved |
| 2026-12-14 | VSC5: Following VS9, the 16.1 credit reads "Powered by Dwadie" (was "Website by Dwadie"); it still links to the start selling page | Approved |
| 2026-12-14 | VSC1: 16.1 adds only what a website needs on top of the store's data (tagline, announcement, hero, promotion, highlights, featured categories and products by slug, story, contact details, FAQ and the four policies). The store's name, logo, products and categories still come from `lib/storefront.ts`, so nothing is kept twice | Approved |
| 2026-12-14 | VSC2: Buttons in the content name a page (`{ page: "collection", categorySlug }`), not an address, so 16.2 owns every address rule. Highlights name an icon by a plain word (delivery, handmade, whatsapp, quality), so the content never depends on an icon library | Approved |
| 2026-12-14 | VSC3: The contact details hold an example.com email and a neighbourhood only (Osu, Accra), never a phone number; the WhatsApp number stays in the store's data. FAQ entries reuse the existing `FaqEntry` type. Photos reuse the store's existing pictures, each with its own description | Approved |
| 2026-12-14 | VSC4: Checks: type check and lint pass; a Node check confirmed every featured category is active with products, every featured product and button target is published, the policies are four with unique keys, every photo exists and has a description, and the content has no dashes, no emojis, no test WhatsApp number, only example.com emails and no Dwadie mention outside the credit | Approved |
| 2026-12-14 | VSA1: The address helpers live in a new Addresses section of `lib/store-website.ts`: `storeShopHref`, `storeCollectionHref`, `storeSearchHref`, `storeWishlistHref`, `storeAboutHref`, `storeContactHref`, `storeFaqHref` and `storePolicyHref`, each taking the store like the existing helpers. They build on `storefrontHref`; the existing home, product and cart helpers in `lib/storefront.ts` are reused and unchanged | Approved |
| 2026-12-14 | VSA2: The search address carries the words in `?q=`, trimmed and encoded with `URLSearchParams` (so "&" and "?" are safe); with no words it is the plain search page. A policy's key is its address part | Approved |
| 2026-12-14 | VSA3: `destinationHref` turns a content destination (VSC2) into its address with one `switch`, one case per kind of page. With no `default`, adding a new kind of page without its case is a type error, so none can be forgotten | Approved |
| 2026-12-14 | VSA4: Checks: type check and lint pass; a Node test checked every helper, every kind of destination, the sample hero and promotion buttons, an empty and a spaces only search, and searches with "&", "?" and the cedi sign, including reading the words back from the address. The addresses do not open yet: their pages come in later tasks | Approved |
| 2026-12-14 | VSB1: The business types and their layout styles live in a new `lib/store-business-types.ts`: `businessTypeLabels` (names for people), `businessTypeStyles` (the VS19 table) and `layoutStyleFor`, which components ask, so a vendor's own choices can later be applied in one place | Approved |
| 2026-12-14 | VSB2: A layout style holds four plain choices: `heroLayout` (beside or full-width), `productPhotoShape` (tall 4 to 5, square, wide 4 to 3), `productPhotoFit` (fill, or whole-item on white) and `desktopColumns` (3 or 4). It holds no class names: the components that draw photos and the hero turn them into classes | Approved |
| 2026-12-14 | VSB3: `StoreWebsite` gains `businessType`, and Ama's Fashion is "fashion" (agreed in VS20) | Approved |
| 2026-12-14 | VSB4: Checks: type check and lint pass; a Node test compared all nine styles with the VS19 table typed out again by hand, checked every type has its own name, and that Ama's Fashion gets the fashion style (tall photos, 4 columns) | Approved |
| 2026-12-14 | BATCH8: The project owner approved 16.3 and tasks 16.4 to 16.41 in advance ("approve and code every component left", 2026-12-14). The choices below (VSD) were made by Claude Code following the Phase 16 briefs and the earlier decisions, and are recorded here for review; each task stays "Under code review" until the owner reviews the code | Approved in advance; under review |
| 2026-12-14 | VSD1: Store colours (16.4) live in `lib/store-colours.ts`. A vendor's primary colour is used only when it reaches 4.5 to 1 against white, the page background (#F7F8F2), the light grey (#EEF2ED) and its own pale tint, because reused parts put it as text on all four; an accent only when dark text on it reaches 4.5 to 1. Otherwise Dwadie's colour is used. Ama's Fashion: wine #9F1239 (8.0 to 1 on white, 7.0 to 1 on its tint) and gold #F4C152 (9.8 to 1 under dark text). `relativeLuminance` in `lib/settings.ts` is now exported (one word added to approved code) | Approved in advance; under review |
| 2026-12-14 | VSD2: The website's frame (StoreTheme, 16.5) sets the store tokens and also points the existing `primary`, `primary-hover` and `primary-soft` tokens at the vendor's primary colour inside the website only, so approved parts reused there (buttons, option pills, quantity control, cart, empty states) follow the vendor without being changed. Dwadie's lime accent token is left alone. The hover shade is mixed in CSS (85% with black); the pale tint (8% on white) is worked out in code, so the tint checked in VSD1 is the tint shown | Approved in advance; under review |
| 2026-12-14 | VSD3: The two WhatsApp green buttons (StoreWhatsAppButton, WhatsAppCheckoutButton) use a new `on-whatsapp` token (#113F36, the same forest green, 5.9 to 1) in place of `text-primary`: on a store website `primary` is the vendor's colour, and Ama's wine on WhatsApp green would be only 4.0 to 1. They look the same everywhere | Approved in advance; under review |
| 2026-12-14 | VSD4: Types widened for stores with less content: the contact email and the hero and story photos are optional (16.36), and a store category may say which marketplace category it belongs under (`VendorCategory.marketplaceCategory`; Bolga Weavers' Bags is Fashion and Home Goods is Home & Living) | Approved in advance; under review |
| 2026-12-14 | VSD5: The frame (16.13, `app/[storeSlug]/layout.tsx`) gives every store page the announcement bar, header, main area and footer. The tab reads the store's name on its homepage and "Page | Store" elsewhere, with no Dwadie. StoreNavbar and StoreFooter were taken out of ProductDetailsAssembly and CartPageAssembly (16.34), which now take their breadcrumbs from the page; the assembly also takes an optional extra part (the marketplace's "Sold by"). The Phase 10 StorefrontAssembly is no longer used by any page or preview; it was kept, to be removed only with the owner's agreement | Approved in advance; under review |
| 2026-12-14 | VSD6: Header (16.8 to 16.11): Collections is a button that opens a list of categories on click, not on hover; Escape closes it and returns focus to it, and so does clicking outside or choosing a link. The current page is marked with an underline in the store's colour and `aria-current`. Below 1024px the links are in the approved MobileSidebarDrawer. The search, wishlist and cart icons show counts ("99+" above 99) and their names say the count, e.g. "Cart, 3 items" | Approved in advance; under review |
| 2026-12-14 | VSD7: Homepage (16.14 to 16.20): the hero sits beside its photo or fills the width, by business type; the full width hero is used only with a photo, under a 65% dark layer so white words stay readable. At most four highlights. Featured products use the store's own grid and photo shape | Approved in advance; under review |
| 2026-12-14 | VSD8: Shop, category and search (16.21 to 16.24): sorting reuses the approved SortingControl and is kept on the page only. The search words are in the address (`?q=`), sent by the Next.js Form, and match a product's name, category and description whatever the capitals. The category links mark the current one. Sorting and matching live in a data free `lib/store-listing.ts`, so the browser never loads the stores' data. The search and wishlist pages ask search engines not to list them | Approved in advance; under review |
| 2026-12-14 | VSD9: Wishlist (16.26 to 16.28): one list per store in browser storage (`dwadie-wishlists`, version 1, at most 100 products a store, the oldest dropped), checked when read. The heart says "saved" or "removed" only when pressed, not when saved products load. A product taken out on the wishlist page stays there, with an empty heart, until the shopper leaves the page, so the card never vanishes under the finger, focus is not lost and a mistaken tap can be undone | Approved in advance; under review |
| 2026-12-14 | VSD10: Information pages (16.29 to 16.33) share a title band with breadcrumbs. Contact shows the area, delivery area and hours (or "Ask on WhatsApp when we are open"), the email when there is one and a WhatsApp button, and never prints the number. FAQ reuses the approved FaqGroup. Policies are at `/<store>/policies/<key>`, with the four listed beside the text and the date it last changed | Approved in advance; under review |
| 2026-12-14 | VSD11: Sample stores (16.35): the eight other marketplace businesses get store data in `lib/sample-stores.ts` (categories and products, using the marketplace's existing photos). Their slugs drop the dashes like `amasfashion` (`amaskitchen`, `bolgaweavers` ...). Hood Hub has no cover photo, to show a store without one. Only Ama's Fashion is managed in the dashboard | Approved in advance; under review |
| 2026-12-14 | VSD12: Default website (16.36): a store with no website content gets one built from its data: the business type from its category, the tagline "<type> in <town>", the hero from its cover or first product photo, two highlights, its first four categories, as many featured products as its grid has columns, About from its description, and a general FAQ and four general policies that promise nothing on the store's behalf (no prices, times or hours) | Approved in advance; under review |
| 2026-12-14 | VSD13: One source for products (16.37): the marketplace homepage names its products by store and product slug and builds the cards on the server from the stores' data (`lib/marketplace-listings.ts`); `/marketplace` lists every published product of every store, and its suggestions come from the stores. So prices and photos are the dashboard's: Ama's Adinkra Earrings shows its GH₵140 discount price, and the Kente Tunic shows as Ama's Fashion's, as in the dashboard (it was shown as Hood Hub's). `/marketplace` loses its invented stock counts and discounts (the dashboard records only in or out of stock, so only "Out of stock" shows), and Adjoa's Natural Hair & Beauty Studio and the "No photo" products no longer appear there, having no store data. The bag groups orders by store slug, and the WhatsApp numbers are keyed by store slug. The old hand typed lists remain only for the component previews | Approved in advance; under review |
| 2026-12-14 | VSD14: Cards (16.38, 16.40): a business card's name is a link stretched over the whole card to the store's website; "Visit store" is a second link to the same page, kept out of Tab and screen readers so it is not met twice. A product card's photo and name open its marketplace page and "By <store>" opens the store's website. The cards no longer type the business's name into the search | Approved in advance; under review |
| 2026-12-14 | VSD15: Marketplace product page (16.39, `/marketplace/<store>/<product>`): Dwadie's page in Dwadie's colours, with a plain bar (logo and "Browse the marketplace") and the approved site Footer. The full marketplace header was not used because its search needs a list to filter. It reuses ProductDetailsAssembly with breadcrumbs Marketplace, store, product and a "Sold by" panel leading to the store's website. The heart, the cart and the related products there are the store's, so they lead into its website | Approved in advance; under review |
| 2026-12-14 | VSD16: The dashboard's "View storefront" and "View store" open `/amasfashion` in this app (16.41), built from the store's slug so the dashboard's browser code does not load every store's data | Approved in advance; under review |
| 2026-12-14 | VSD17: Checks: type check, lint and production build pass. A Node test of 383 checks covered the colour checks and Ama's contrasts, the wishlist rules and stored data checks, every store's cards, categories, photos, featured items, policies and FAQ, no dashes, emojis or test number in any website's content, search and sorting, the marketplace lists, the businesses matching their stores and the sample stores' data. Headless Edge on the built app: every page of all nine stores answers; titles; vendor and default colours; the Collections menu by keyboard; saving, counting, listing and taking out wishlist products; sorting; the search form; contact, FAQ and policies; product breadcrumbs; the marketplace links, product page and "Sold by"; the dashboard link; no sideways scrolling at 375px on seven pages; the phone menu; and no console errors | Approved in advance; under review |
| 2026-12-14 | REFRESH1: After 16.41, the project owner sent a mockup of the Bolga Weavers website ("this is how individuals website or storefront should look like. very professional"). Claude Code proposed tasks 16.42 to 16.55 to match it, with four recommendations, and the owner approved them all ("approve", 2026-12-14): Fraunces as the heading font, the accent as a text colour, the look applied to every store website, and 16.3 to 16.41 committed first (`663dcea`) | Approved |
| 2026-12-14 | REFRESH2: Every store website uses one look (cream page, serif headings, the store's colour for the bar, hero and footer). What still differs by store: colours, logo, photos, words, the hero arrangement and the product photo shape and fit (VS19) | Approved |
| 2026-12-14 | REFRESH3: The heading font is set in a plain `@theme` block instead of `@theme inline`, so a section can point `--font-heading` elsewhere. Fraunces is loaded only in the store website layout, so Dwadie's own pages never download it, and StoreTheme points `--font-heading` at it. Every heading inside a store website (h1 to h6 and `font-heading`) is serif; buttons and body text stay Inter | Approved in advance; under review |
| 2026-12-14 | REFRESH4: The accent is a text colour now (prices). A vendor's accent is used only when it reaches 4.5 to 1 on white, cream (#FAF6EC) and the band (#F3EDE1); otherwise Dwadie's green is used. The primary is also checked on cream and the band. Ama's gold (#F4C152) fails as text and becomes ochre (#8A5A12, 5.1 to 1 on the band); Bolga Weavers uses green (#1E4D3D, 8.3 to 1 on the band) and terracotta (#A64B25, 4.9 to 1 on the band) | Approved in advance; under review |
| 2026-12-14 | REFRESH5: Two optional props on approved components, with defaults that keep every existing page the same: `ProductPrice` `priceColour` ("foreground" by default, "store-accent" on store cards) and `AddToCartButton` `showIcon` (true by default, false on store cards) | Approved in advance; under review |
| 2026-12-14 | REFRESH6: White buttons on dark backgrounds (hero, promotion) are plain links with shared styles (`lightButtonStyles`, `lightOutlineButtonStyles`), the same size and shape as ButtonLink, because ButtonLink's colours cannot be swapped without two background classes fighting | Approved in advance; under review |
| 2026-12-14 | REFRESH7: Contrast over photos: white words sit on at least 80% of a dark layer wherever they fall (the hero's solid colour on the left, 90% on phones; the collection tiles' bottom fade; the promotion's 85% layer), so they stay at 4.5 to 1 or more even on a white photo. The footer and announcement bar use solid white, and a white focus ring on the store's colour | Approved in advance; under review |
| 2026-12-14 | REFRESH8: The highlights strip shows titles only, so `StoreHighlight.text` was removed rather than kept unused; Ama's fourth title became "Real wax prints and Kente" and the default "Delivery or pickup from" the store's town. The footer's Help column drops About and Contact (both are in the header); the area line moves to the Contact column | Approved in advance; under review |
| 2026-12-14 | REFRESH9: Store photos are 480px wide. The full width hero keeps the photo to the right 60% from 1024px and the promotion's photo is mostly behind its dark layer, so the small files look less soft | Approved in advance; under review |
| 2026-12-14 | REFRESH10: Mid build, the project owner asked for product grids of 4 columns on laptops and 5 on desktops, and pointed out the heart was hiding (2026-12-14). Every store's grid is now 2 columns on phones, 3 from 768px, 4 from 1024px and 5 from 1280px, so the per business type column choice (VS19, 16.3) is removed. The homepage's featured products show one full row at each width (extra cards hidden at that width); the default website and Bolga Weavers feature five products. Ama's Fashion features her four products in stock, so her row has one free space from 1280px. The heart was hidden because the card added `absolute` to a button that is `relative`, and `relative` won, moving the heart 8px out of the card's corner; it now sits in a positioned wrapper | Requested by project owner; under review |
| 2026-12-14 | REFRESH11: Checks: type check, lint and production build pass. The Node test grew to 448 checks (new colour rules and contrasts, Bolga Weavers' website, announcements, second hero buttons, short highlights, promotion and story photos, five featured products). Headless Edge on the built app: all earlier checks, plus serif headings with Inter body text, the cream page, the store coloured footer, the bar's and the help bar's WhatsApp links, columns matching the width, one full featured row, the terracotta price, the heart inside its card and Bolga's two hero buttons. Screenshots at 1440, 1280, 1024 and 375px compared with the mockup | Approved in advance; under review |

## Open items

- Dashboard: Products, Categories and Settings now exist (Settings in Phase 12, with "Storefront" leading to its Branding tab, ST2). Subscription and Analytics now exist too (Phases 13 and 14). Help leads to `/help`, and the bell opens a notifications list of sample activity (17.4, 17.9). The dashboard is not behind a sign in yet.
- Phase 10 storefront: tasks 10.1 to 10.29 are approved (2026-12-14, BATCH2) and merged into `master` (`e40b52e`).
- Storefront addresses sit at the top level (`/amasfashion`, SV2). A future top-level page (for example `/pricing` or `/about`) takes priority over a store with the same name, so onboarding refuses those names (`siteSlugs` in `lib/onboarding.ts`, 17.3). Add every new top-level page there. The sample stores' names (`takenSlugs`) are typed by hand until the backend can check.
- Storefront: an unknown store, product, category, policy or marketplace product shows the not found page with a `noindex` tag, but the first answer's status is 200, not 404 (later visits get 404). With Cache Components the page starts streaming before the check runs, as the Next.js docs describe. A true 404 would need the check to run before streaming (for example in a proxy).
- Phase 11 cart: tasks 11.1 to 11.23 are approved (2026-12-14, BATCH3) and merged into `master` (`3033ef2`).
- Phase 12 settings: tasks 12.1 to 12.16 are approved (2026-12-14, BATCH4) and merged into `master` (`6c71206`).
- Phase 13 subscriptions: tasks 13.1 to 13.12 are approved (2026-12-14, BATCH5) and merged into `master` (`21fc4ee`).
- Phase 14 analytics: tasks 14.1 to 14.12 are approved (2026-12-14, BATCH6) and merged into `master` (`0959e0a`).
- Phase 15 super admin: tasks 15.1 to 15.30 are built on `phase-15-super-admin` and approved by the project owner (2026-12-14, BATCH7) and merged into `master` (`74aef6c`).
- Phase 16 vendor websites: on `phase-16-vendor-websites`. 16.1 to 16.3 are approved by the project owner (2026-12-14); 16.1 and 16.2 are committed (`9282bb9`, `1b84335`). 16.3 to 16.41 are committed (`663dcea`); 16.4 to 16.41 are built (BATCH8) and under code review. The design refresh 16.42 to 16.56 (REFRESH1 to REFRESH11) is built and under code review, not committed yet.
- Store photos are 480px wide (REFRESH9). Wide sections (the full width hero, the promotion, single collection tiles) stretch them and look soft on large screens; real vendor photos should be at least 1600px wide for those places.
- Marketplace and stores (VSD13): the marketplace now reads the stores' products. Still out of step: the super admin's sample businesses (`lib/admin.ts`) keep the old dashed ids (`amas-kitchen`), and the hand typed lists in `lib/sample-marketplace.ts` and `lib/search-suggestions.ts` remain for the component previews.
- The Phase 10 StorefrontAssembly is unused since 16.20 (VSD5) and can be removed when the owner agrees.
- Store website edits (17.10) are kept only in the vendor's own browser until the backend saves them, so shoppers still see the sample content. The browser keeps about 5 MB, so pictures are made smaller first. When the backend exists, `lib/website-storage.ts`, `lib/website-store.ts` and `useStoreWebsite` can go. The kind of business (its layout, VS19) can't be changed in the editor yet.
- Admin access (ADM4): nothing stops anyone from opening `/admin`. Before launch the server must check, for every admin page and every admin action, that the person is signed in as an administrator; a check in the browser alone would not be security.
- Admin actions are pretend (ADM6): suspending, restoring, plan changes and platform settings are lost on reload and change nothing for vendors or shoppers. Real versions need the backend, an audit record of who did what, and a decision on what suspension does to a store's page and its owner's dashboard.
- Admin figures, businesses, users and subscriptions are samples (ADM5), measured from a fixed date (ADT1). Real ones need the backend.
- Plans created or edited on the admin's Plans page show only there until it is reloaded (ADM6). Reaching the other pages needs the backend. Until then plans are changed in `lib/pricing.ts` (17.17), where the prices are still examples.
- Analytics figures are samples (AN2). Real counts need the backend to record storefront visits, product views, WhatsApp button presses and where each visit came from, and a privacy note for shoppers.
- Analytics can't tell which WhatsApp attempts became sales (AN4). A later "mark as sold" step for vendors could add that.
- The overview's figure card still says "WhatsApp clicks" and "Store visits"; the Analytics page says "WhatsApp checkout attempts" and "Storefront views" (as the brief asks). Making the overview match is a change to approved Phase 7 copy.
- Subscription prices and the yearly offer (ten months for a year) are invented (SUB2, SUB3). The owner confirms the real prices, whether yearly billing is offered, and the payment reference format.
- Plan changes are pretend (SUB4): nothing is charged, a reload goes back to Growth, and the overview's Subscription card (7.23) doesn't follow changes. Real payments (for example Mobile Money) need the backend, including whether a change waits for the end of the paid period and whether unused time is credited.
- Moving to a plan with fewer products than the store has is blocked (SUB6). What happens to the extra products on a real downgrade needs deciding.
- Settings other than the Branding tab (17.16, 17.18) are not saved anywhere (ST5): a reload goes back to Ama's Fashion's sample details, and the store page, marketplace and dashboard don't show changes made in settings. Saving needs the backend.
- The store link can't be changed in settings (ST7). Changing it later would need old links to keep working.
- In development mode only, the cart page (`/amasfashion/cart`, Phase 11) logs a Next.js notice about reading the address outside a loading boundary, and a Phase 10 cover preview on `/dev/components` logs a picture size hint. Neither shows in the production build.
- Cart prices are saved when an item is added (CT4). When prices come from a server, the cart page should compare them with the current prices before the order is sent.
- Carts are saved only in the shopper's browser on that device (CS3). Signing in and seeing the same cart on another device would need the backend.
- Cart notes: the brief asked for a 100px box; the approved Textarea's 120px is used (CU4). A smaller size would need a change to Textarea.
- Storefront: the sample store's description is invented copy, and its cover reuses the marketplace photo `biz-amas-fashion.jpg` (R10 applies). Real vendor content comes with the backend.
- Storefront: not yet seen in a real browser by the owner: the sticky navbar over the cover, the gallery buttons (only the preview has several photos) and the WhatsApp messages as they arrive in WhatsApp. The cart flow was checked in a headless browser (CUT4), but not on a phone.
- Phase 7 and the work after it (RV1 to RV19) are merged into `master` (`d883c84`, 2026-12-14). The project owner approved the RV fixes on 2026-12-14.
- Marketplace WhatsApp orders: the project owner's test number is set in `testWhatsAppNumber` in `lib/marketplace.ts` (2026-12-14, `a862da7`), so every sample shop's order button sends its order there (FX3). It must keep its country code (+233), because WhatsApp links don't accept a local "0..." number. Before launch, each shop needs its real number in its store's `whatsAppNumber`; `shopWhatsAppNumbers` was removed, so the marketplace and the store pages now read the same one (17.2).
- Category product counts are worked out once, when the app loads (RV14). Adding or archiving a product in the forms doesn't change them until products are saved somewhere.
- Not yet seen in a real browser: the bag grouped by shop (RV16), the phone location picker's spacing (RV17), the copy result and its announcement (RV8, RV9) and the greeting switching from "Hello" (RV15).
- Dashboard profile picture is 40px, not the brief's 36px, unless a 36px size is added to the approved Avatar (DH8).
- Next.js telemetry is still on. The project owner can turn it off with `npx next telemetry disable`.
- Phase 1 (tasks 1.1 to 1.9) is merged into `master` (commit `e8f3bf8`). Phase 2 tasks 2.0 to 2.8 are merged into `master` (commit `e440a4e`), and tasks 2.9 to 2.18 in the commit after it. Phase 2 work happened on the `phase-2-reusable-components` branch. Phase 3 (tasks 3.1 to 3.33) is merged into `master` from the `phase-3-landing-page` branch.
- Search description: waiting for the wording from the project owner (M2).
- Link previews (17.20): set `SITE_ADDRESS` to the site's domain where the site is built, once the domain is bought. The pictures show each store's original name, cover and colours: changes made in the dashboard stay in the vendor's browser until there is a backend. A store's logo is not on its picture yet.
- Homepage photos (17.23): six photos in `public/images/marketplace/` are AI generated, made by Codex (confirmed by the project owner, 2026-12-26): `discovery.webp`, `fashion-edit.webp`, `home-edit.webp`, `fashion.webp`, `beauty.webp` and `accessories.webp`. They are decoration only: they do not show real products or a real person, and must not be used as a product's or vendor's photo. Replace them when real photos arrive. Checked for logos, garbled text and odd hands or faces: none found. `accessories.webp` has no logo, but its earbuds and watch look very much like Apple's, so replace it first.
- A seventh, `electronics.webp`, was left out (17.23): its laptop showed a near copy of the Windows 11 wallpaper. The Electronics tile uses `electronics-desk.webp`, cut from the project's own `public/images/templates/tech/promo-productivity.jpg`. Generating or buying more images needs the project owner's yes first.
- Homepage places that still need a licensed photo (17.23): people wearing fashion for the "Your style. Your rules." banner (it shows three product photos), a lamp and sofa for the Home & Living tile (it shows a plant), and a woman shop owner for the vendor banner (it shows the project's photo of a man in a green apron).
- Homepage sample prices (17.23): the "before" prices of Wireless Earbuds, Shea Butter, Kente Cushion and Classic Leather Sneakers in `lib/sample-stores.ts` are invented for the deals row. Real prices come from vendors.
- Homepage footer (17.23): the design also lists Seller Guidelines, Success Stories, How to Order, Returns & Support, Support Local and Careers. They are left out until those pages exist. The social icons show once `officialSocialLinks` in `lib/footer.ts` has addresses.
- `npm install` shows an existing peer warning: `eslint-plugin-import` (inside `eslint-config-next`) lists eslint up to v9, and the project uses eslint 10. Linting works. Not caused by lucide-react.
- Button loading state: to be added as a later stage once Spinner (2.11) exists.
- Form field styles are now copied in Input, Textarea and Select (TAT2). A separate task could move them into one shared file.
- Optional (SET5): rewrite Input and Textarea in the readable, grouped-class style used by Select. No visual change.
- Real user photos will come from another domain. Avatar needs an `images.remotePatterns` setting in `next.config.ts` when the backend exists (AVT5).
- `public/placeholders/avatar-sample.svg`, `public/placeholders/hero-photo.svg`, `public/placeholders/category-photo.svg`, `public/placeholders/business-cover.svg` and `public/placeholders/benefits-photo.svg` are placeholders, but files in `public/` are served in production too. Remove or replace them before launch (the hero photo by swapping in the licensed photo, HV1; the category picture once every category has its own photo, CC4; the business cover once every business has its own, BU7; the benefits photo by swapping in its licensed photo, 3.19).
- Spinner status announcements: some screen readers only read a status area that existed before its text appeared. A page that must guarantee an announcement should keep its own status area (SPT4).
- Dropdown placement needs CSS anchor positioning (Baseline since January 2026). Browsers without it (e.g. some Safari 26 versions) show the menu centred on the screen instead (DDT2).
- Modal: in Safari, a long modal body may not scroll with the keyboard alone, because the scrolling body isn't focusable. Mouse, touch and trackpad scrolling work.
- Modal: on desktop browsers with always-visible scrollbars, the page may shift sideways by the scrollbar's width while a modal is open (the scroll lock hides the scrollbar).
- Breadcrumbs: search engine breadcrumb data (structured data) is left for the later SEO work (BC7).
- Phase 3 imagery (hero, categories, business covers, benefits section) needs real, licensed photos from the project owner. Until then, clearly marked placeholders are used. Hero: replace `src` and `alt` of `heroPhoto` in `components/landing/HeroVisual.tsx` (HV1); its `sizes` match the hero columns set in 3.13 (`components/landing/HeroSection.tsx`), so update them only if those columns change. Categories: change each category's `imageSrc` in `lib/categories.ts`, which all use `categoryPlaceholderImage` for now (CC4, CLT2); no alt text is needed, because the photo is decorative (CC5). Benefits: replace `src` and `alt` of `benefitsPhoto` in `components/landing/PlatformBenefitsSection.tsx`.
- Businesses: change each business's `coverImageSrc` (and add `logoSrc` for a logo) in `lib/businesses.ts`; covers all use `businessCoverPlaceholder` for now (BU7, BUT2). The four businesses in `sampleBusinesses` are invented samples for previews.
- Business card cover `sizes` (`businessCoverSizes` in `components/landing/BusinessCard.tsx`) match the featured business grid's columns (`gridStyles` in `components/landing/FeaturedBusinessGrid.tsx`: 1, 2 from 640px, 4 from 1024px). If either changes, change the other too (BUT6, FBT3).
- Categories: the 8 in `sampleCategories` (`lib/categories.ts`) are samples. The project owner confirms or replaces the names, order and addresses (CL6).
- Logo: the "dwadie." wordmark is placeholder text until the official logo file is supplied (LG2). Swapping it only changes the inside of `components/layout/Logo.tsx`.
- Category pages (`/categories/fashion` and so on) and business pages (`/businesses/hood-hub` and so on) don't exist; only components kept for `/dev/components` link to them (CC7, BUT2).
- "Skip to content" link: lets keyboard users jump past the navbar. It's a new component, so it needs its own task (DN5).
- Navbars and footer on other pages: the homepage uses its own LandingNavbar and LandingFooter (`app/_components/`, 3.36 and 3.43); the approved navbars and Footer will serve the other pages. When more pages exist, a shared layout (for example a route group's `layout.tsx`) can hold them once instead of each page.
- Approved components not on the homepage (R8): HeroSection, HeroBadge, HeroHeading, HeroDescription, HeroVisual, CategoryList, CategoryCard, FeaturedBusinessGrid, BusinessCard, PlatformBenefitsSection, FeatureItem, HowItWorksSection, StepCard, PricingGrid, PricingCard, RecommendedPlanBadge, FaqGroup, FaqItem, FinalCtaSection, SectionHeading, and Footer with its parts (FooterBrand, FooterLinkGroup, FooterSocialLinks, FooterCopyright). They are kept for later pages and shown in `/dev/components`. HeroActions is the only approved landing component the homepage still uses.
- Placeholder copy to confirm (3.19, 3.21, 3.26, 3.27, 3.28, 3.33): benefit and step wording, FAQ questions and answers (`lib/faqs.ts`), the final call to action, the footer description and the section headings.
- Mock pricing (3.24): `samplePricingPlans` in `lib/pricing.ts` are invented plans and prices. Replace them before launch, and keep the FAQ's pricing answer in step.
- Social links (3.30): add Dwadie's official accounts to `officialSocialLinks` in `lib/footer.ts` once they exist; until then the footer shows none. The homepage's light footer (`app/_components/LandingFooter.tsx`, 3.43) shows none either; FooterSocialLinks is coloured for the dark green footer, so the light footer will need icons coloured for a light background.
- Information pages (17.4): the words of `/about`, `/contact`, `/help`, `/terms`, `/privacy` and `/cookies` are placeholder copy in `lib/site-pages.ts`. The terms, privacy and cookie pages are plain summaries, not legal documents; the real texts are needed before launch, as are Dwadie's own contact details. Those three are not listed by search engines until then (`isDraft`).
- Copyright year: `copyrightYear` in `lib/footer.ts` is written out (2026). Update it each January.
- Landing page redesign (3.34 to 3.45): all fix tasks are done. Still open before launch: content claims to confirm (R9) and the source and licence of the 4 product photos in `public/images/landing/` (R10). The work is merged into `master` (commits `db3cf81` and `ecec642`, fast-forwarded on 2026-12-13 at the project owner's request); the `phase-3-landing-redesign` branch was then deleted. The follow-up tasks 3.46 to 3.48 (hero fixes, hero badge icon, one page gradient) are committed straight to `master` at the project owner's request. R9 so far: the hero's "5 minutes", "No coding needed", "African small businesses" and "zero transaction fees" (3.37); the pillars section's "Brand your store with your logo & colors", "Easy Add to Cart and instant checkout", "Manage products & inventory instantly from your phone or PC", "Receive automated order summaries on WhatsApp" and "Track store views and WhatsApp clicks" (3.38, PLT5; reworded in 3.49, PLR5); the How-it-works panel's "Sign up in 60 seconds" and "Upload photos, prices & stock" (3.39, JRT6); the final banner's "No credit card required" and "Free forever starter plan" (3.42, CTT4); the share section's printable QR code (3.51, SLR4); Pricing's "No transaction fees on any plan" (3.52, PRF1).
