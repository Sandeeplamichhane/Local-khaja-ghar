import type { MenuItem } from "@/types/menu";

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

/** Only published, available dishes with a real price can be ordered. */
export function isOrderable(item: MenuItem): item is PricedItem {
  return item.status === "published" && item.available && hasPrice(item);
}

export function matchesSearch(item: MenuItem, category: string, query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const text = `${item.name} ${item.description ?? ""} ${category}`.toLowerCase();
  return words.every((word) => text.includes(word));
}
