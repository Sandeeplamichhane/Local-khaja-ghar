"use client";

import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/site";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";
import { useOpenOrder } from "./OrderProvider";
import { LogoMark } from "./Tapari";

export function Navbar() {
  const { count } = useCart();
  const openOrder = useOpenOrder();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-30 text-cream transition-colors duration-300",
        scrolled ? "bg-forest-deep" : "bg-transparent",
      )}
    >
      <div className="shell flex h-14 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-display text-xl leading-none">
          <LogoMark className="size-8 text-amber" />
          {site.name}
        </Link>
        <div className="flex items-center gap-8">
          <nav aria-label="Main" className="hidden gap-8 md:flex">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="py-2 font-semibold hover:text-amber">
                {link.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={openOrder}
            aria-label={`Your order, ${count} ${count === 1 ? "item" : "items"}`}
            className="relative -mr-2 grid size-11 place-items-center"
          >
            <ShoppingBag size={23} />
            {count > 0 && (
              <span
                key={count}
                className="bump absolute top-0 right-0 grid h-5 min-w-5 place-items-center rounded-full bg-ember px-1 text-xs font-bold text-white tabular-nums"
              >
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
