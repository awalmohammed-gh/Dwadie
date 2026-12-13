import { authLinks } from "@/lib/navigation";
import type { PricingPlan } from "@/lib/types";

// Pricing plans for the landing page's pricing grid (3.24).

/** MOCK PRICING (3.24 brief: "mock pricing only"): plan names, prices and
    features are invented examples, not Dwadie's real prices. The project
    owner replaces them before launch.
    Every button goes to the sign-up page, which doesn't exist yet. */
export const samplePricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    description: "For trying Dwadie with a few products.",
    price: "GH₵0",
    period: "/ month",
    features: [
      "Up to 10 products",
      "Your own store link",
      "Orders on WhatsApp",
    ],
    actionLabel: "Start for free",
    actionHref: authLinks.startSelling.href,
  },
  {
    name: "Growth",
    description: "For businesses selling every week.",
    price: "GH₵49",
    period: "/ month",
    features: [
      "Up to 100 products",
      "Everything in Starter",
      "Featured in category listings",
      "Store visit insights",
    ],
    actionLabel: "Choose Growth",
    actionHref: authLinks.startSelling.href,
    recommended: true,
  },
  {
    name: "Business",
    description: "For established shops with a big range.",
    price: "GH₵129",
    period: "/ month",
    features: [
      "Unlimited products",
      "Everything in Growth",
      "Verified business badge",
      "Priority support",
    ],
    actionLabel: "Choose Business",
    actionHref: authLinks.startSelling.href,
  },
];
