"use client";

import { MessageCircle, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/utils";
import { generalOrderUrl } from "@/lib/whatsapp";
import { useOrderPanels } from "./OrderProvider";

export function MobileOrderBar() {
  const { count, total } = useCart();
  const { openCart } = useOrderPanels();
  const whatsapp = "flex h-13 items-center justify-center gap-2.5 rounded-md bg-[#25d366] font-bold text-forest-deep";

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper px-4 pt-3 pb-[calc(0.7rem+env(safe-area-inset-bottom))] md:hidden">
      {count > 0 ? (
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={openCart}
            className="flex h-13 flex-1 items-center justify-between rounded-md bg-ember px-4 font-bold text-white"
          >
            <span className="flex items-center gap-2.5">
              <ShoppingBag size={20} aria-hidden />
              View order ({count})
            </span>
            <span className="tabular-nums">{formatPrice(total)}</span>
          </button>
          <a
            href={generalOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message us on WhatsApp"
            className={`${whatsapp} w-13 shrink-0`}
          >
            <MessageCircle size={22} />
          </a>
        </div>
      ) : (
        <a href={generalOrderUrl} target="_blank" rel="noopener noreferrer" className={whatsapp}>
          <MessageCircle size={22} aria-hidden />
          Order on WhatsApp
        </a>
      )}
    </div>
  );
}
