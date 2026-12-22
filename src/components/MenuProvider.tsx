"use client";

import { createContext, useContext } from "react";
import type { MenuItem } from "@/types/menu";

const MenuContext = createContext<MenuItem[]>([]);

export const useMenu = () => useContext(MenuContext);

export function MenuProvider({ menu, children }: { menu: MenuItem[]; children: React.ReactNode }) {
  return <MenuContext value={menu}>{children}</MenuContext>;
}
