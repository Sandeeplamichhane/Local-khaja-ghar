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

// Nepali letters only, downloaded when Nepali text is on screen.
const rozha = localFont({
  src: "./fonts/rozha-one-devanagari-400-normal.woff2",
  weight: "400",
  variable: "--font-rozha",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0900-097F, U+1CD0-1CF9, U+200C-200D, U+20B9, U+25CC, U+A8E0-A8FF" }],
});

const mukta = localFont({
  src: [
    { path: "./fonts/mukta-devanagari-400-normal.woff2", weight: "400" },
    { path: "./fonts/mukta-devanagari-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-mukta",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0900-097F, U+1CD0-1CF9, U+200C-200D, U+20B9, U+25CC, U+A8E0-A8FF" }],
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
  themeColor: "#0e261b",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${youngSerif.variable} ${manrope.variable} ${rozha.variable} ${mukta.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
