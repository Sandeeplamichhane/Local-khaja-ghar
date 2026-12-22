"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { CartDrawer } from "./CartDrawer";
import { CheckoutModal } from "./CheckoutModal";

type Panel = "cart" | "checkout" | null;

interface OrderPanels {
  openCart: () => void;
  openCheckout: () => void;
}

const OrderContext = createContext<OrderPanels | null>(null);

export function useOrderPanels() {
  const value = useContext(OrderContext);
  if (!value) throw new Error("useOrderPanels must be used inside OrderProvider");
  return value;
}

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [panel, setPanel] = useState<Panel>(null);
  const value = useMemo(
    () => ({
      openCart: () => setPanel("cart"),
      openCheckout: () => setPanel("checkout"),
    }),
    [],
  );
  // Closing one panel must not close the other when moving between them.
  const closeCart = useCallback(() => setPanel((p) => (p === "cart" ? null : p)), []);
  const closeCheckout = useCallback(() => setPanel((p) => (p === "checkout" ? null : p)), []);

  return (
    <OrderContext value={value}>
      {children}
      <CartDrawer open={panel === "cart"} onClose={closeCart} />
      <CheckoutModal open={panel === "checkout"} onClose={closeCheckout} />
    </OrderContext>
  );
}
