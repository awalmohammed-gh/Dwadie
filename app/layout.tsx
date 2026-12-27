import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { siteOpenGraph } from "@/lib/link-preview";
import { siteAddress } from "@/lib/site-address";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Dwadie",
    template: "%s | Dwadie",
  },
  // For pages without their own.
  description:
    "Shop from Ghanaian businesses in one place, and order from them directly on WhatsApp.",
  // Link previews (17.20). Turns the addresses in them into whole ones.
  metadataBase: siteAddress(),
  openGraph: siteOpenGraph(),
  // The wide picture on X, taken from openGraph.
  twitter: { card: "summary_large_image" },
  // The page's own address without anything after "?", so search engines
  // count a page once.
  alternates: { canonical: "./" },
  // Its name under the icon on an iPhone's home screen (17.53). Android reads
  // app/manifest.ts.
  appleWebApp: { title: "Dwadie" },
};

// Edge to edge on phones, so the bars at the bottom reach the end of the
// screen. They keep their buttons clear of the phone's own bar themselves.
export const viewport: Viewport = {
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior="smooth" (3.34): globals.css turns on smooth
    // scrolling for jump links. This attribute tells Next.js 16 to turn it off
    // while it changes pages, so a new page starts at the top straight away
    // instead of gliding there.
    // In development, extensions such as Tag Assistant can add attributes
    // directly to <html> before React hydrates.
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${plusJakartaSans.variable} h-full antialiased`}
      suppressHydrationWarning={process.env.NODE_ENV === "development"}
    >
      {/* Each page puts its own <main> inside the body (3.33), so the site
          header and footer can sit outside it, as their own landmarks. */}
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
