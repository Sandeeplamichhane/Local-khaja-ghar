"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { CartDrawer } from "./CartDrawer";

const OrderContext = createContext<() => void>(() => {});

/** Opens the customer's order. */
export const useOpenOrder = () => useContext(OrderContext);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const show = useCallback(() => setOpen(true), []);
  const hide = useCallback(() => setOpen(false), []);
  return (
    <OrderContext value={show}>
      {children}
      <CartDrawer open={open} onClose={hide} />
    </OrderContext>
  );
}
