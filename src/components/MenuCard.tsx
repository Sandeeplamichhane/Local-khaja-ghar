import { cn } from "@/lib/utils";
import type { MenuItem } from "@/types/menu";
import { FoodImage } from "./FoodImage";
import { OrderControl } from "./OrderControl";
import { Price } from "./Price";

export function MenuCard({ item }: { item: MenuItem }) {
  return (
    <li className="flex items-center gap-3.5 border-b border-line py-3 md:gap-5 md:py-4">
      <FoodImage
        photo={item.photo}
        sizes="(min-width: 768px) 8rem, 5.5rem"
        className="size-20 shrink-0 rounded-md md:size-30"
        imageClassName={cn(!item.available && "opacity-60 grayscale")}
      />
      <div className="min-w-0 flex-1">
        <h3 className="text-xl leading-tight text-forest md:text-2xl">{item.name}</h3>
        {item.description && (
          <p className="mt-0.5 hidden text-ash md:block">{item.description}</p>
        )}
        <Price item={item} className="mt-0.5" />
      </div>
      <OrderControl item={item} />
    </li>
  );
}
