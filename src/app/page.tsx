import { About } from "@/components/About";
import { CategoryIndex } from "@/components/CategoryIndex";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Location } from "@/components/Location";
import { PopularItems } from "@/components/PopularItems";
import { StructuredData } from "@/components/StructuredData";
import { WhyChooseUs } from "@/components/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <Hero />
      <PopularItems />
      <CategoryIndex />
      <About />
      <WhyChooseUs />
      <Gallery />
      <Location />
    </>
  );
}
