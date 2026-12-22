"use client";

import { photos } from "@/data/photos";
import { useLang } from "@/lib/i18n";
import { FoodImage } from "./FoodImage";
import { Tapari } from "./Tapari";

export function Hero() {
  const { lang, t } = useLang();
  return (
    <section className="relative isolate flex min-h-[27rem] items-end justify-center overflow-hidden text-center md:min-h-[42rem]">
      <FoodImage
        photo={photos.hero}
        preload
        sizes="(min-width: 768px) 100vw, 170vw"
        className="!absolute inset-0 -z-20"
        imageClassName="!object-[92%_50%] md:!object-[50%_60%]"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--color-forest-deep)_4%,rgb(14_38_27/0.82)_34%,rgb(14_38_27/0.25)_68%,rgb(14_38_27/0.7))]" />
      <Tapari className="turn absolute -bottom-52 left-1/2 -z-10 -ml-52 w-104 text-amber/45 md:-bottom-96 md:-ml-[26rem] md:w-[52rem]" />
      <div className="shell pt-24 pb-9 md:pb-20">
        <p lang={lang === "en" ? "ne" : "en"} className="font-display text-3xl text-amber md:text-4xl">
          {lang === "en" ? "लोकल खाजा घर" : "Local Khaja Ghar"}
        </p>
        <h1 className="mt-2 text-[clamp(1.6rem,8.4vw,2.9rem)] leading-[1.12] whitespace-nowrap uppercase md:mt-4 md:text-[clamp(3.4rem,5.6vw,5.6rem)]">
          {t.headline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
      </div>
    </section>
  );
}
