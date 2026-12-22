import type { Metadata } from "next";
import { MenuSection } from "@/components/MenuSection";

const title = "Menu: khaja, momo, snacks and meals in Pokhara";
const description =
  "The Local Khaja Ghar menu at Zero, Pokhara: khaja sets, momo, chatpat, chowmein, fried rice, dal bhat, tea and coffee.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/menu" },
  openGraph: { title, description, url: "/menu", type: "website" },
};

export default function MenuPage() {
  return <MenuSection />;
}
