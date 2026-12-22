import { cn } from "@/lib/utils";
import type { MenuItem } from "@/types/menu";
import { FoodImage } from "./FoodImage";
import { OrderControl } from "./OrderControl";
import { Price } from "./Price";

export function MenuCard({ item, wide }: { item: MenuItem; wide?: boolean }) {
  return (
    <li
      className={cn(
        "group flex gap-4 border-t border-line pt-5 sm:border-0 sm:pt-0",
        wide ? "sm:col-span-full sm:items-center sm:gap-10" : "sm:flex-col sm:gap-0",
      )}
    >
      <FoodImage
        photo={item.photo}
        sizes={wide ? "(min-width: 640px) 56vw, 9rem" : "(min-width: 1024px) 26rem, (min-width: 640px) 46vw, 9rem"}
        className={cn(
          "aspect-[4/5] w-32 shrink-0 rounded-md",
          wide ? "sm:aspect-[16/9] sm:w-[58%]" : "sm:aspect-[4/3] sm:w-full",
        )}
        imageClassName={cn(
          "transition-transform duration-700 ease-out-soft group-hover:scale-105",
          !item.available && "opacity-60 grayscale",
        )}
      />
      <div className="flex min-w-0 flex-1 flex-col self-stretch sm:self-auto sm:pt-4">
        <h3 className={cn("text-[1.35rem] leading-tight text-forest", wide ? "sm:text-4xl" : "sm:text-2xl")}>{item.name}</h3>
        {item.description && <p className="mt-1 text-[0.95rem] text-ash">{item.description}</p>}
        <div className={cn("mt-auto flex flex-col items-start gap-2.5 pt-3 sm:min-h-14 sm:justify-between", wide ? "sm:mt-3" : "sm:flex-row sm:items-center")}>
          <Price item={item} />
          <OrderControl item={item} />
        </div>
      </div>
    </li>
  );
}
