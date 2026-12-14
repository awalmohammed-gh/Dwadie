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
// Phones (below 640px, HFT1): no dashboard; the phone on the left and the
// notification overlapping its lower right corner.
// From 640px: the dashboard sits to the right, and the phone and the
// notification are pinned over its bottom-left and bottom-right corners.

// The frame all three sit in. relative: the notification is positioned
// against it at every width, the phone from 640px. Bottom padding leaves
// room for the parts that hang below. Centred, up to 630px wide; from 1280px,
// beside the text, it fills its half.
const frameStyles =
  "relative mx-auto w-full max-w-[630px] pt-2 pb-10 sm:pb-12 xl:mx-0 xl:max-w-none";

// Dashboard: hidden on phones (HFT1); from 640px, 56px in from the left, so
// the phone can overlap its left edge.
const dashboardPosition = "hidden sm:ml-14 sm:block";

// Phone: on phones, on the left, 178px wide; its height sets the frame's.
// From 640px: pinned to the frame's bottom-left corner, 186px wide.
// z-10: above the dashboard.
const phonePosition =
  "relative z-10 w-[178px] " +
  "sm:absolute sm:bottom-1 sm:left-0 sm:w-[186px]";

// Notification: on phones, at the frame's right edge, 48px up from its
// bottom, 235px wide, so it overlaps the phone's lower right corner.
// From 640px: near the frame's bottom-right corner, sticking out 8px,
// 244px wide. z-20: above the phone and the dashboard.
const toastPosition =
  "absolute right-0 bottom-12 z-20 w-[235px] " +
  "sm:-right-2 sm:bottom-2 sm:w-[244px]";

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
