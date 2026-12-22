import { photos } from "@/data/photos";
import { FoodImage } from "./FoodImage";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[21rem] items-end overflow-hidden bg-forest-deep text-cream md:min-h-[32rem]">
      <FoodImage
        photo={photos.hero}
        preload
        sizes="(min-width: 768px) 100vw, 140vw"
        className="!absolute inset-0 -z-20"
        imageClassName="!object-[100%_40%] md:!object-[50%_62%]"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(14_38_27/0.97)_14%,rgb(14_38_27/0.6)_50%,transparent_74%),linear-gradient(to_bottom,rgb(14_38_27/0.75),transparent_26%)] md:bg-[linear-gradient(to_right,rgb(14_38_27/0.93)_8%,rgb(14_38_27/0.72)_44%,transparent_74%),linear-gradient(to_bottom,rgb(14_38_27/0.7),transparent_24%)]" />
      <div className="shell pt-20 pb-6 md:pb-14">
        <h1 className="text-[clamp(1.5rem,7.6vw,2.6rem)] leading-[1.05] whitespace-nowrap uppercase md:text-[clamp(3rem,4.9vw,5rem)]">
          <span className="block">Good food.</span>
          <span className="block">Great taste.</span>
          <span className="block">Great moments.</span>
        </h1>
        <a href="#menu" className="btn btn-ember mt-7 hidden uppercase md:inline-flex">
          Explore our menu
        </a>
      </div>
    </section>
  );
}
