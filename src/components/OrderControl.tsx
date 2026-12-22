"use client";

import { Plus } from "lucide-react";
import { setQuantity, useCart } from "@/lib/cart";
import { useLang } from "@/lib/i18n";
import { QuantityStepper } from "./QuantityStepper";
import { WhatsAppLink } from "./WhatsAppLink";

/**
 * "Order" opens WhatsApp for this dish alone, and covers the whole card.
 * The gold plus collects several dishes into one order.
 */
export function OrderControl({ id, name }: { id: string; name: string }) {
  const { t } = useLang();
  const { lines } = useCart();
  const quantity = lines.find((line) => line.item.id === id)?.quantity ?? 0;

  return (
    <div className="flex items-center gap-2">
      {quantity === 0 && (
        <WhatsAppLink
          message={t.message.one(name)}
          aria-label={t.orderDish(name)}
          className="inline-flex h-11 items-center rounded-full bg-ember px-5 font-bold text-white transition-colors after:absolute after:inset-0 after:z-10 hover:bg-ember-deep"
        >
          {t.order}
        </WhatsAppLink>
      )}
      <div className="relative z-20">
        {quantity > 0 ? (
          <QuantityStepper id={id} name={name} quantity={quantity} />
        ) : (
          <button
            type="button"
            onClick={() => setQuantity(id, 1)}
            aria-label={t.add(name)}
            className="grid size-11 place-items-center rounded-full border border-amber text-amber transition-colors hover:bg-amber hover:text-forest-deep"
          >
            <Plus size={19} />
          </button>
        )}
      </div>
    </div>
  );
}
