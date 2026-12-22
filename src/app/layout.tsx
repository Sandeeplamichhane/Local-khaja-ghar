import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${youngSerif.variable} ${manrope.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
