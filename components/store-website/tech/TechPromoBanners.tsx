import { StoreContainer } from "@/components/store-website/StoreContainer";
import { TechBannerTile } from "@/components/store-website/tech/TechBannerTile";
import type { StoreBanner } from "@/lib/store-home";

// The campaign banners on a Tech homepage (17.34): the vendor's promotion on
// the store's main colour and, when there is a second one, that beside it on
// warm charcoal. One alone has the whole width.
//
// Server Component: no client state.

type TechPromoBannersProps = {
  first: StoreBanner;
  second?: StoreBanner;
};

export function TechPromoBanners({ first, second }: TechPromoBannersProps) {
  const columns = second === undefined ? "" : "md:grid-cols-2";

  return (
    <section aria-label="Promotions">
      <StoreContainer>
        <div className={`grid gap-3 lg:gap-4 ${columns}`}>
          <TechBannerTile banner={first} colour="main" />
          {second !== undefined && <TechBannerTile banner={second} colour="charcoal" />}
        </div>
      </StoreContainer>
    </section>
  );
}
