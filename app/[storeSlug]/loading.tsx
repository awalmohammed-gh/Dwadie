import { StoreContainer } from "@/components/store-website/StoreContainer";
import { Skeleton } from "@/components/ui/Skeleton";

export default function StorePageLoading() {
  return (
    <StoreContainer className="py-8">
      <p role="status" className="sr-only">Loading store page…</p>
      <Skeleton shape="rect" className="h-72 w-full sm:h-96" />
    </StoreContainer>
  );
}
