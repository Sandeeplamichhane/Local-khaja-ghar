import type { MenuItem, Offer } from "@/types/menu";

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function formatPrice(amount: number) {
  return `NPR ${amount.toLocaleString("en-IN")}`;
}

export type PricedItem = MenuItem & { price: number };

export function hasPrice(item: MenuItem): item is PricedItem {
  return typeof item.price === "number" && item.price > 0;
}

/** A dish without a price can be ordered too: the restaurant confirms the price. */
export function isOrderable(item: MenuItem) {
  return item.status === "published" && item.available;
}

export function matchesSearch(item: MenuItem, category: string, query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const text = `${item.name} ${item.description ?? ""} ${category}`.toLowerCase();
  return words.every((word) => text.includes(word));
}

export const offerItemId = (offer: Offer) => `offer-${offer.id}`;

export interface CartLine {
  item: MenuItem;
  quantity: number;
}

/** Null when any dish has no price yet, so a wrong total is never shown. */
export function orderTotal(lines: CartLine[]) {
  let total = 0;
  for (const { item, quantity } of lines) {
    if (!hasPrice(item)) return null;
    total += item.price * quantity;
  }
  return total;
}
