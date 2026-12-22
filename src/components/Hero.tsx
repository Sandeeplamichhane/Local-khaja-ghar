import { photos } from "@/data/photos";
import { generalOrderUrl } from "@/lib/whatsapp";
import { FoodImage } from "./FoodImage";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[62svh] items-end overflow-hidden bg-forest-deep text-cream md:min-h-[66svh]">
      <FoodImage
        photo={photos.hero}
        preload
        sizes="(min-width: 768px) 100vw, 160vw"
        className="!absolute inset-x-0 top-0 -z-20 h-[70%] md:h-full"
        imageClassName="!object-[100%_60%] md:!object-[50%_62%]"
      />
      <div className="absolute inset-x-0 top-0 -z-10 h-[70%] bg-[linear-gradient(to_top,var(--color-forest-deep)_1%,rgb(14_38_27/0.6)_34%,transparent_62%),linear-gradient(to_bottom,rgb(14_38_27/0.75),transparent_26%)] md:h-full md:bg-[linear-gradient(to_right,rgb(14_38_27/0.93)_8%,rgb(14_38_27/0.72)_44%,transparent_74%),linear-gradient(to_bottom,rgb(14_38_27/0.7),transparent_24%)]" />
      <div className="shell pt-24 pb-6 md:pb-14">
        <h1 className="text-[clamp(1.6rem,8.6vw,3.2rem)] leading-[1.04] whitespace-nowrap uppercase md:text-[clamp(3rem,4.9vw,5rem)]">
          <span className="block">Good food.</span>
          <span className="block">Great taste.</span>
          <span className="block">Great moments.</span>
        </h1>
        <p className="mt-3 max-w-md text-cream/90 md:mt-5 md:text-lg">
          Your local destination for delicious khaja, satisfying meals and unforgettable flavours
          in Pokhara.
        </p>
        <div className="mt-5 flex gap-2.5 md:mt-7">
          <a href="#menu" className="btn btn-ember flex-1 px-3! text-sm uppercase sm:flex-none sm:px-7! sm:text-base">
            Explore our menu
          </a>
          <a
            href={generalOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-glass hidden uppercase md:inline-flex"
          >
            Order on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
