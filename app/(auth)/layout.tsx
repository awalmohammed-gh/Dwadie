import { AuthenticationLayout } from "@/components/auth/AuthenticationLayout";
import { MarketplacePhoneBar } from "@/components/marketplace/MarketplacePhoneBar";
import { cartShops } from "@/lib/storefront";

// The shared frame of the five authentication pages (5.16). The (auth)
// folder is a route group: its name is not part of the addresses, so the
// pages are /sign-in, /sign-up, /verify-email, /forgot-password and
// /reset-password.
//
// "Account" in the phone's bottom bar leads here, so the bar stays (17.53).
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <AuthenticationLayout>{children}</AuthenticationLayout>
      <MarketplacePhoneBar shops={cartShops()} activeItem="account" />
    </>
  );
}
