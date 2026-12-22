import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { MobileOrderBar } from "@/components/MobileOrderBar";
import { Navbar } from "@/components/Navbar";
import { OrderProvider } from "@/components/OrderProvider";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { site, siteUrl } from "@/data/site";
import "./globals.css";

const youngSerif = localFont({
  src: "./fonts/young-serif-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-young-serif",
  display: "swap",
});

const manrope = localFont({
  src: "./fonts/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-manrope",
  display: "swap",
});

const description =
  "Khaja, momo, chowmein, dal bhat and snacks at Zero, Pokhara. See the menu and order from Local Khaja Ghar on WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Local Khaja Ghar | Restaurant in Pokhara Zero, Nepal",
    template: "%s | Local Khaja Ghar",
  },
  description,
  keywords: [
    "Local Khaja Ghar Pokhara",
    "Khaja Ghar in Pokhara",
    "Restaurant in Pokhara Zero",
    "Food and snacks in Pokhara",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Local Khaja Ghar, Pokhara Zero",
    description,
    url: "/",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#17392a",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${youngSerif.variable} ${manrope.variable}`}
    >
      <body className="flex min-h-dvh flex-col pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:pb-0">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-3 focus:text-forest"
        >
          Skip to content
        </a>
        <OrderProvider>
          <Navbar />
          <main id="content" className="flex-1">
            {children}
          </main>
          <Footer />
          <MobileOrderBar />
          <WhatsAppButton />
        </OrderProvider>
      </body>
    </html>
  );
}
