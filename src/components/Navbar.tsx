"use client";

import { Menu, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/site";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";
import { useOrderPanels } from "./OrderProvider";
import { LogoMark } from "./Tapari";

export function Navbar() {
  const pathname = usePathname();
  const { count } = useCart();
  const { openCart } = useOrderPanels();
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpanded(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [expanded]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-30 text-cream transition-colors duration-300",
        scrolled || expanded ? "bg-forest-deep" : "bg-transparent",
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          onClick={() => setExpanded(false)}
          className="flex items-center gap-2.5 font-display text-xl leading-none"
        >
          <LogoMark className="size-8 text-amber" />
          {site.name}
        </Link>

        <div className="flex items-center gap-1 md:gap-8">
          <nav aria-label="Main" className="hidden gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className="border-b-2 border-transparent py-2 font-semibold transition-colors hover:border-amber aria-[current]:border-amber"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
            className="relative grid size-11 place-items-center"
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
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            aria-controls="mobile-nav"
            aria-label={expanded ? "Close navigation" : "Open navigation"}
            className="-mr-2 grid size-11 place-items-center md:hidden"
          >
            {expanded ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        inert={!expanded}
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-out-soft md:hidden",
          expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <nav aria-label="Mobile" className="overflow-hidden">
          <ul className="shell pt-3 pb-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setExpanded(false)}
                  className="block py-2.5 font-display text-4xl"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
