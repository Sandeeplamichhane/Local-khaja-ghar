"use client";

import { useLang } from "@/lib/i18n";
import { cn, hasPrice } from "@/lib/utils";
import type { MenuItem } from "@/types/menu";
import { FoodImage } from "./FoodImage";
import { OrderControl } from "./OrderControl";

/** `wide` fills a full row on phones, so an odd number of dishes leaves no gap. */
export function MenuCard({ item, wide, alone }: { item: MenuItem; wide: boolean; alone: boolean }) {
  const { lang, t, nameOf } = useLang();
  const name = nameOf(item);
  const second = lang === "en" ? item.nameNe : item.name;
  const description = (lang === "ne" && item.descriptionNe) || item.description;

  return (
    <li
      className={cn(
        "group relative flex flex-col items-center text-center",
        wide && "col-span-2",
        alone ? "md:col-span-3 md:flex-row md:gap-14 md:text-left" : "md:col-span-1",
      )}
    >
      <FoodImage
        photo={item.photo}
        sizes={wide ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 768px) 30vw, 50vw"}
        className={cn(
          "mount w-full",
          wide ? "aspect-[3/2] rounded-xl" : "arch aspect-[4/5]",
          alone ? "md:aspect-[2/1] md:w-[62%]" : "md:arch md:aspect-[4/5]",
        )}
        imageClassName={cn(
          "transition-transform duration-1000 ease-out-soft group-hover:scale-105",
          !item.available && "opacity-50 grayscale",
        )}
      />
      <div className={cn("flex flex-1 flex-col items-center pt-4", alone && "md:items-start md:pt-0")}>
        <h3 className={cn("leading-tight", wide ? "text-3xl" : "text-[1.35rem]", alone ? "md:text-5xl" : "md:text-3xl")}>
          {name}
        </h3>
        {second && (
          <p lang={lang === "en" ? "ne" : "en"} className={cn("name mt-0.5 font-display text-amber", wide ? "text-lg" : "text-base md:text-lg")}>
            {second}
          </p>
        )}
        {wide && description && <p className={cn("mt-1 text-cream/80", !alone && "md:hidden")}>{description}</p>}
        {hasPrice(item) && item.available && (
          <p className="mt-1.5 text-lg font-bold tabular-nums">{t.price(item.price)}</p>
        )}
        <div className="mt-auto pt-3">
          {item.available ? (
            <OrderControl id={item.id} name={name} />
          ) : (
            <p className="flex h-11 items-center text-cream/70">{t.unavailable}</p>
          )}
        </div>
      </div>
    </li>
  );
}
