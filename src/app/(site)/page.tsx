import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Location } from "@/components/Location";
import { MenuSection } from "@/components/MenuSection";
import { Offers } from "@/components/Offers";
import { StructuredData } from "@/components/StructuredData";
import { currentOffers, getContent } from "@/lib/content";

// Also refresh every half hour so finished offers disappear by themselves.
export const revalidate = 1800;

export default async function HomePage() {
  const content = await getContent();
  return (
    <>
      <StructuredData />
      <Hero />
      <Offers offers={currentOffers(content)} />
      <MenuSection />
      <Gallery own={content.gallery} />
      <Location />
    </>
  );
}
