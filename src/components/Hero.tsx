import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { photos } from "@/data/photos";
import { generalOrderUrl } from "@/lib/whatsapp";
import { FoodImage } from "./FoodImage";
import { Tapari } from "./Tapari";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-4.75rem)] items-end overflow-hidden bg-forest-deep text-cream md:min-h-svh">
      <FoodImage
        photo={photos.hero}
        preload
        sizes="(min-width: 768px) 100vw, 190vw"
        className="!absolute inset-x-0 top-0 -z-20 h-[64%] md:h-full"
        imageClassName="!object-[88%_50%] md:!object-[50%_60%]"
      />
      <div className="absolute inset-x-0 top-0 -z-10 h-[64%] bg-[linear-gradient(to_top,var(--color-forest-deep)_1%,transparent_55%),linear-gradient(to_bottom,rgb(14_38_27/0.75),transparent_24%)] md:h-full md:bg-[linear-gradient(to_right,rgb(14_38_27/0.93)_8%,rgb(14_38_27/0.74)_48%,transparent_76%),linear-gradient(to_bottom,rgb(14_38_27/0.7),transparent_22%)]" />
      <Tapari className="turn absolute -bottom-44 -left-44 -z-10 w-[30rem] text-amber/25 md:-bottom-72 md:-left-60 md:w-[56rem]" />

      <div className="shell pt-24 pb-9 md:pb-20">
        <h1 className="text-[clamp(1.6rem,8.6vw,3.4rem)] leading-[1.04] whitespace-nowrap uppercase md:text-[clamp(3.2rem,5.5vw,6rem)] md:leading-[1.02]">
          <span className="block">Good food.</span>
          <span className="block">Great taste.</span>
          <span className="block">Great moments.</span>
        </h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-cream/90 md:mt-7 md:text-xl">
          Your local destination for delicious khaja, satisfying meals and unforgettable flavours
          in Pokhara.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row md:mt-9">
          <Link href="/menu" className="btn btn-ember uppercase">
            Explore our menu
          </Link>
          <a
            href={generalOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-glass uppercase"
          >
            <MessageCircle size={20} aria-hidden />
            Order on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
