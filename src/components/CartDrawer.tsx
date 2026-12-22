"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/utils";
import { Dialog } from "./Dialog";
import { FoodImage } from "./FoodImage";
import { useOrderPanels } from "./OrderProvider";
import { QuantityStepper } from "./QuantityStepper";
import { Tapari } from "./Tapari";

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lines, total } = useCart();
  const { openCheckout } = useOrderPanels();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      labelledBy="cart-title"
      className="drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-md bg-paper text-charcoal"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between bg-forest py-4 pr-3 pl-5 text-cream">
          <h2 id="cart-title" className="text-2xl">
            Your order
          </h2>
          <button type="button" onClick={onClose} aria-label="Close cart" className="grid size-11 place-items-center">
            <X size={24} />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <Tapari className="w-44 text-forest/45" />
            <p className="mt-6 font-display text-3xl text-forest">Your cart is empty</p>
            <p className="mt-2 text-ash">Add a dish from the menu to start your order.</p>
            <Link href="/#menu" onClick={onClose} className="btn btn-ember mt-7">
              See the menu
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto overscroll-contain px-5">
              {lines.map(({ item, quantity }) => (
                <li key={item.id} className="flex gap-4 py-5">
                  <FoodImage photo={item.photo} sizes="6rem" className="size-22 shrink-0 rounded-md" />
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-3">
                      <h3 className="text-xl leading-tight text-forest">{item.name}</h3>
                      <p className="shrink-0 font-bold tabular-nums">{formatPrice(item.price * quantity)}</p>
                    </div>
                    <p className="mb-2 text-sm text-ash tabular-nums">{formatPrice(item.price)} each</p>
                    <QuantityStepper id={item.id} name={item.name} quantity={quantity} />
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-line bg-cream px-5 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
              <p className="flex items-baseline justify-between text-lg">
                Subtotal
                <span className="text-2xl font-bold text-forest tabular-nums">{formatPrice(total)}</span>
              </p>
              <button type="button" onClick={openCheckout} className="btn btn-ember mt-4 w-full">
                Continue to order
              </button>
            </div>
          </>
        )}
      </div>
    </Dialog>
  );
}
