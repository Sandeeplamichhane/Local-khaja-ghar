"use client";

import { MessageCircle, Plus } from "lucide-react";
import { setQuantity, useCart } from "@/lib/cart";
import { hasPrice, isOrderable } from "@/lib/utils";
import { priceEnquiryUrl } from "@/lib/whatsapp";
import type { MenuItem } from "@/types/menu";
import { QuantityStepper } from "./QuantityStepper";

const style =
  "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md px-3 md:px-4 text-sm font-bold transition-colors";

/** Add to cart, change quantity, or ask for a price: whichever applies. */
export function OrderControl({ item }: { item: MenuItem }) {
  const { lines } = useCart();
  const quantity = lines.find((line) => line.item.id === item.id)?.quantity ?? 0;

  if (!item.available) return null;

  if (!hasPrice(item)) {
    return (
      <a
        href={priceEnquiryUrl(item.name)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ask the price of ${item.name} on WhatsApp`}
        className={`${style} border border-forest/45 text-forest hover:bg-forest hover:text-white`}
      >
        <MessageCircle size={16} aria-hidden />
        <span>Ask<span className="hidden md:inline"> price</span></span>
      </a>
    );
  }

  if (!isOrderable(item)) return null;

  if (quantity > 0) {
    return <QuantityStepper id={item.id} name={item.name} quantity={quantity} />;
  }

  return (
    <button
      type="button"
      onClick={() => setQuantity(item.id, 1)}
      aria-label={`Add ${item.name} to cart`}
      className={`${style} bg-ember text-white hover:bg-ember-deep`}
    >
      <Plus size={16} aria-hidden />
      Add
    </button>
  );
}
