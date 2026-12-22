import Link from "next/link";
import { publishedMenu } from "@/data/menu";
import { cn } from "@/lib/utils";
import { FoodImage } from "./FoodImage";
import { OrderControl } from "./OrderControl";
import { Price } from "./Price";

/** Dishes marked `popular: true` in data/menu.ts. */
export function PopularItems() {
  const items = publishedMenu.filter((item) => item.popular).slice(0, 4);
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="popular-heading" className="py-16 md:py-28">
      <div className="shell">
        <div className="flex items-end justify-between gap-6">
          <h2 id="popular-heading" className="text-[2.1rem] leading-tight text-forest md:text-6xl">
            Popular dishes
          </h2>
          <Link
            href="/menu"
            className="shrink-0 border-b-2 border-ember pb-1 font-bold text-forest hover:text-ember"
          >
            Full menu
          </Link>
        </div>
        <ul className="mt-8 grid gap-x-7 gap-y-10 md:mt-12 md:grid-cols-12 md:gap-y-14">
          {items.map((item, index) => {
            // Rows alternate wide-narrow, then narrow-wide.
            const wide = index === 0 || index === 3;
            return (
              <li key={item.id} className={cn("group", wide ? "md:col-span-7" : "md:col-span-5")}>
                <FoodImage
                  photo={item.photo}
                  sizes={wide ? "(min-width: 768px) 56vw, 100vw" : "(min-width: 768px) 40vw, 100vw"}
                  className="reveal aspect-[4/3] rounded-md md:aspect-auto md:h-[27rem]"
                  imageClassName="transition-transform duration-1000 ease-out-soft group-hover:scale-[1.04]"
                />
                <div className="mt-4 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl text-forest md:text-3xl">{item.name}</h3>
                    <Price item={item} className="mt-0.5" />
                  </div>
                  <OrderControl item={item} />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
