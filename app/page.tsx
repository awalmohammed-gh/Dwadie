import { CustomerJourneySection } from "./_components/CustomerJourneySection";
import { FaqSection } from "./_components/FaqSection";
import { LandingCtaBanner } from "./_components/LandingCtaBanner";
import { LandingFooter } from "./_components/LandingFooter";
import { LandingHeroSection } from "./_components/LandingHeroSection";
import { LandingNavbar } from "./_components/LandingNavbar";
import { PricingSection } from "./_components/PricingSection";
import { ShareLinkSection } from "./_components/ShareLinkSection";
import { TwoCorePillarsSection } from "./_components/TwoCorePillarsSection";

export default function HomePage() {
  return (
    // The homepage's own background: the "Morning mint" gradient from
    // app/globals.css (3.45). It shows wherever a section has no background
    // of its own. Other pages keep the plain page background from <body>.
    <div className="flex min-h-full flex-col bg-morning-mint">
      <LandingNavbar />

      <main className="flex flex-1 flex-col">
        <LandingHeroSection />
        <TwoCorePillarsSection />
        <CustomerJourneySection />
        <ShareLinkSection />
        <PricingSection />
        <FaqSection />
        <LandingCtaBanner />
      </main>

      <LandingFooter />
    </div>
  );
}
