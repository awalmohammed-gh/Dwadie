import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { HeroProductMockup } from "./HeroProductMockup";

export function LandingHeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-[linear-gradient(108deg,#fbf7ed_0%,#f7faf7_46%,#e3f3ec_100%)] py-11 sm:py-14 lg:py-18">
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Text Column */}
          <div className="lg:col-span-5">
            {/* Top pill badge */}
            <div className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-foreground shadow-2xs">
              <Star
                aria-hidden="true"
                className="size-3.5 shrink-0 fill-cta-gold text-cta-gold"
              />
              <span>Create your store in 5 minutes · No coding needed</span>
            </div>

            {/* Main Hero Heading */}
            <h1 className="mt-5 font-heading text-[2.15rem] font-extrabold leading-[1.1] tracking-[-0.025em] text-foreground sm:text-[2.65rem] lg:text-[2.85rem]">
              <span className="block">Create your online store.</span>
              <span className="block">Manage it easily.</span>
              <span className="block">Sell directly on WhatsApp.</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground sm:text-base">
              Dwadie gives African small businesses a fully-branded storefront
              and an all-in-one dashboard to manage products, track views, and
              receive direct WhatsApp orders — with zero transaction fees.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/sign-up"
                className="inline-flex h-11.5 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-surface shadow-xs transition-colors hover:bg-primary-hover"
              >
                Start selling free
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                href="/"
                className="inline-flex h-11.5 items-center justify-center rounded-xl border border-border bg-surface/85 px-5 text-sm font-semibold text-foreground shadow-2xs transition-colors hover:bg-surface"
              >
                Explore marketplace
              </Link>
            </div>
          </div>

          {/* Right Layered Product Visual */}
          <div className="lg:col-span-7">
            <HeroProductMockup />
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
