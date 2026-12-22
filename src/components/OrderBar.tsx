"use client";

import { useCart } from "@/lib/cart";
import { useLang } from "@/lib/i18n";
import { FoodImage } from "./FoodImage";
import { useOpenOrder } from "./OrderProvider";

/** Appears once something is in the order. */
export function OrderBar() {
  const { lines, count, total } = useCart();
  const { t } = useLang();
  const openOrder = useOpenOrder();
  if (count === 0) return null;
  return (
    <>
      <div aria-hidden className="h-[calc(5.5rem+env(safe-area-inset-bottom))] bg-forest" />
      <div className="order-bar fixed inset-x-0 bottom-0 z-30 mx-auto max-w-lg px-3 pb-[calc(0.8rem+env(safe-area-inset-bottom))]">
        <button
          type="button"
          onClick={openOrder}
          className="flex h-17 w-full items-center gap-3 rounded-full bg-cream pr-2 pl-3 text-forest-deep shadow-[0_10px_34px_-6px_rgb(0_0_0/0.75)]"
        >
          <span aria-hidden className="flex -space-x-4">
            {lines.slice(0, 3).map(({ item }) => (
              <FoodImage key={item.id} photo={item.photo} sizes="3rem" className="size-11 rounded-full border-2 border-cream" />
            ))}
          </span>
          <span className="flex-1 text-left leading-tight font-bold">
            {t.items(count)}
            {total !== null && <span className="block tabular-nums">{t.price(total)}</span>}
          </span>
          <span className="flex h-13 items-center rounded-full bg-ember px-5 font-bold text-white">
            {t.viewOrder}
          </span>
        </button>
      </div>
    </>
  );
}
