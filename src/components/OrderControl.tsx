"use client";

import { Plus } from "lucide-react";
import { setQuantity, useCart } from "@/lib/cart";
import type { MenuItem } from "@/types/menu";
import { QuantityStepper } from "./QuantityStepper";

type Item = Pick<MenuItem, "id" | "name" | "available">;

/** Add button that turns into minus and plus once the dish is in the order. */
export function OrderControl({ item }: { item: Item }) {
  const { lines } = useCart();
  const quantity = lines.find((line) => line.item.id === item.id)?.quantity ?? 0;

  if (!item.available) return null;
  if (quantity > 0) {
    return <QuantityStepper id={item.id} name={item.name} quantity={quantity} />;
  }
  return (
    <button
      type="button"
      onClick={() => setQuantity(item.id, 1)}
      aria-label={`Add ${item.name}`}
      className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md border border-ember bg-white px-4 font-bold text-ember transition-colors hover:bg-ember hover:text-white"
    >
      <Plus size={18} aria-hidden />
      Add
    </button>
  );
}
