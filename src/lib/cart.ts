import { useMemo, useSyncExternalStore } from "react";
import { useMenu } from "@/components/MenuProvider";
import { isOrderable, type PricedItem } from "./utils";

/**
 * The cart stores only dish ids and quantities. Names and prices are always
 * read from the menu, so an old cart can never carry an old price.
 */
type Quantities = Record<string, number>;

export interface CartLine {
  item: PricedItem;
  quantity: number;
}

const STORAGE_KEY = "local-khaja-ghar-cart";
export const MAX_QUANTITY = 50;
const EMPTY: Quantities = {};

let quantities: Quantities | null = null;
const listeners = new Set<() => void>();

function parse(raw: string | null): Quantities {
  try {
    const data: unknown = JSON.parse(raw ?? "{}");
    if (!data || typeof data !== "object") return {};
    return Object.fromEntries(
      Object.entries(data).filter(
        ([, n]) => Number.isInteger(n) && n > 0 && n <= MAX_QUANTITY,
      ),
    );
  } catch {
    return {};
  }
}

function read(): Quantities {
  if (quantities === null) {
    try {
      quantities = parse(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      quantities = {};
    }
  }
  return quantities;
}

function write(next: Quantities) {
  quantities = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Private browsing: the cart still works until the page is closed.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    quantities = parse(event.newValue);
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function setQuantity(id: string, quantity: number) {
  const next = { ...read() };
  if (quantity <= 0) delete next[id];
  else next[id] = Math.min(quantity, MAX_QUANTITY);
  write(next);
}

export function clearCart() {
  write({});
}

/** Only dishes that can be ordered right now ever come out of here. */
export function useCart() {
  const menu = useMenu();
  const stored = useSyncExternalStore(subscribe, read, () => EMPTY);
  return useMemo(() => {
    const lines: CartLine[] = menu
      .filter(isOrderable)
      .filter((item) => stored[item.id] > 0)
      .map((item) => ({ item, quantity: stored[item.id] }));
    return {
      lines,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      total: lines.reduce((sum, line) => sum + line.quantity * line.item.price, 0),
    };
  }, [menu, stored]);
}
