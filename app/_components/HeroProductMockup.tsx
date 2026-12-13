import { HeroDashboardMockup } from "./HeroDashboardMockup";
import { HeroOrderToast } from "./HeroOrderToast";
import { HeroPhoneMockup } from "./HeroPhoneMockup";

// The hero's picture (3.37): three drawings that overlap. Server Component.
// This file only places them (HRT2); each drawing's look is in its own file:
//   HeroDashboardMockup → the seller dashboard in a browser window (at the back)
//   HeroPhoneMockup     → the example store on a phone (front left)
//   HeroOrderToast      → a WhatsApp order notification (front right)
//
// It's a picture of the product, not content: aria-hidden hides all of it from
// screen readers, and the photos inside have empty alt text.

// ── Styles: where each drawing sits ──────────────────────────
// Phones (below 640px): the drawings stack, overlapping a little.
// From 640px: the dashboard sits to the right, and the phone and the
// notification are pinned over its bottom-left and bottom-right corners.

// The frame all three sit in. relative: the phone and notification are
// positioned against it from 640px. Bottom padding leaves room for the parts
// that hang below the dashboard. Centred up to 630px wide; from 1024px it
// fills its column.
const frameStyles =
  "relative mx-auto w-full max-w-[630px] pt-2 pb-10 sm:pb-12 lg:mx-0 lg:max-w-none";

// Dashboard: full width on phones; from 640px, 56px in from the left, so the
// phone can overlap its left edge.
const dashboardPosition = "ml-0 sm:ml-14";

// Phone: on phones, pulled up 80px over the dashboard's bottom, 8px in,
// 178px wide. From 640px: pinned to the frame's bottom-left corner, 186px wide.
// z-10: above the dashboard.
const phonePosition =
  "relative z-10 -mt-20 ml-2 w-[178px] " +
  "sm:absolute sm:bottom-1 sm:left-0 sm:mt-0 sm:ml-0 sm:w-[186px]";

// Notification: on phones, 12px below the phone, on the right, 235px wide.
// From 640px: pinned near the frame's bottom-right corner, sticking out 8px,
// 244px wide. z-20: above the phone and the dashboard.
const toastPosition =
  "relative z-20 mt-3 ml-auto w-[235px] " +
  "sm:absolute sm:-right-2 sm:bottom-2 sm:mt-0 sm:w-[244px]";

export function HeroProductMockup() {
  // Code order = stacking order: the dashboard at the back, then the phone,
  // then the notification on top.
  return (
    <div aria-hidden="true" className={frameStyles}>
      <HeroDashboardMockup className={dashboardPosition} />
      <HeroPhoneMockup className={phonePosition} />
      <HeroOrderToast className={toastPosition} />
    </div>
  );
}
