import { CategoryList } from "@/components/landing/CategoryList";
import { FaqGroup } from "@/components/landing/FaqGroup";
import { FeaturedBusinessGrid } from "@/components/landing/FeaturedBusinessGrid";
import { FinalCtaSection } from "@/components/landing/FinalCtaSection";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { PlatformBenefitsSection } from "@/components/landing/PlatformBenefitsSection";
import { PricingGrid } from "@/components/landing/PricingGrid";
import { DesktopNavbar } from "@/components/layout/DesktopNavbar";
import { Footer } from "@/components/layout/Footer";
import { MobileNavbar } from "@/components/layout/MobileNavbar";
import { PageContainer } from "@/components/layout/PageContainer";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sampleBusinesses } from "@/lib/businesses";
import { sampleCategories } from "@/lib/categories";
import { sampleFaqs } from "@/lib/faqs";
import { exploreBusinessesLink } from "@/lib/navigation";
import { samplePricingPlans } from "@/lib/pricing";

// The homepage (3.33): the approved components, arranged in order.
// No new components are made here. The four sections that have no container
// component of their own (categories, featured businesses, pricing, FAQ) are
// plain <section> elements: a background, spacing, a SectionHeading and the
// approved list or grid.
//
// SAMPLE CONTENT: categories, businesses, prices and questions are samples
// from lib/ (see each file), until the real data and backend exist.

// ── Section styles ───────────────────────────────────────────
// The sections alternate between white and cream, so each one reads as its
// own band. 64px above and below, 96px from 1024px.
const whiteSectionStyles = "bg-surface py-16 lg:py-24";
const creamSectionStyles = "bg-background py-16 lg:py-24";

// The space between a section heading and what it introduces.
const contentSpacing = "mt-8 lg:mt-10";

// The categories page, for the categories section's "View all" action.
// The same address as the "Categories" main link (lib/navigation.ts).
// Placeholder: the page doesn't exist yet, so it shows "page not found".
const categoriesPageHref = "/categories";

export default function HomePage() {
  // Order on the page (top to bottom):
  //   navbar (desktop or phone, one at a time) → hero → categories →
  //   featured businesses → benefits → how it works → pricing → FAQ →
  //   final call to action → footer.
  // The navbars and footer sit outside <main>, so screen readers find the
  // page's header, main content and footer as separate landmarks.
  return (
    <>
      <DesktopNavbar />
      <MobileNavbar />

      <main className="flex flex-1 flex-col">
        <HeroSection />

        {/* Categories (3.14, 3.15). CategoryList sits directly inside
            PageContainer, which its edge-to-edge row needs (CLT6). */}
        <section aria-labelledby="categories-heading" className={whiteSectionStyles}>
          <PageContainer>
            <SectionHeading
              title="Discover by category"
              headingId="categories-heading"
              action={
                <ButtonLink href={categoriesPageHref} variant="ghost">
                  View all categories
                </ButtonLink>
              }
            />
            <CategoryList categories={sampleCategories} className={contentSpacing} />
          </PageContainer>
        </section>

        {/* Featured businesses (3.16, 3.17) */}
        <section aria-labelledby="featured-heading" className={creamSectionStyles}>
          <PageContainer>
            <SectionHeading
              title="Featured businesses"
              description="Shops customers are ordering from on Dwadie."
              headingId="featured-heading"
              action={
                <ButtonLink href={exploreBusinessesLink.href} variant="ghost">
                  {exploreBusinessesLink.label}
                </ButtonLink>
              }
            />
            <FeaturedBusinessGrid businesses={sampleBusinesses} className={contentSpacing} />
          </PageContainer>
        </section>

        {/* Benefits (3.18, 3.19): white, with its own heading */}
        <PlatformBenefitsSection />

        {/* How it works (3.20, 3.21): cream, with its own heading */}
        <HowItWorksSection />

        {/* Pricing (3.22–3.24). Mock prices (lib/pricing.ts). */}
        <section aria-labelledby="pricing-heading" className={whiteSectionStyles}>
          <PageContainer>
            <SectionHeading
              title="Simple pricing"
              description="Start for free and upgrade as your business grows."
              headingId="pricing-heading"
            />
            <PricingGrid plans={samplePricingPlans} className={contentSpacing} />
          </PageContainer>
        </section>

        {/* FAQ (3.25, 3.26). The heading sits in the same 800px column as
            the questions, so their left edges line up. */}
        <section aria-labelledby="faq-heading" className={creamSectionStyles}>
          <PageContainer>
            <div className="mx-auto max-w-200">
              <SectionHeading
                title="Frequently asked questions"
                headingId="faq-heading"
              />
              <FaqGroup items={sampleFaqs} className={contentSpacing} />
            </div>
          </PageContainer>
        </section>

        {/* Final call to action (3.27): cream around a dark green panel */}
        <FinalCtaSection />
      </main>

      <Footer />
    </>
  );
}
