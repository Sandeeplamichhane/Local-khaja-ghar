"use client";

import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/utils";
import { useOpenOrder } from "./OrderProvider";

/** Appears once something is in the order. */
export function OrderBar() {
  const { count, total } = useCart();
  const openOrder = useOpenOrder();
  if (count === 0) return null;
  return (
    <>
      <div aria-hidden className="h-[calc(5rem+env(safe-area-inset-bottom))] bg-forest" />
      <div className="order-bar fixed inset-x-0 bottom-0 z-30 mx-auto max-w-lg px-4 pb-[calc(0.9rem+env(safe-area-inset-bottom))]">
        <button
          type="button"
          onClick={openOrder}
          className="flex h-14 w-full items-center justify-between rounded-md bg-ember px-5 text-lg font-bold text-white shadow-[0_8px_28px_-6px_rgb(14_38_27/0.6)] hover:bg-ember-deep"
        >
          <span>
            {count} {count === 1 ? "item" : "items"}
            {total !== null && <span className="tabular-nums">, {formatPrice(total)}</span>}
          </span>
          <span>View order</span>
        </button>
      </div>
    </>
  );
}
