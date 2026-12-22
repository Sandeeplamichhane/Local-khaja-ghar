"use client";

import { Search, X } from "lucide-react";
import { useRef, useState } from "react";
import { categories } from "@/data/menu";
import { useLang } from "@/lib/i18n";
import { cn, matchesSearch } from "@/lib/utils";
import { MenuCard } from "./MenuCard";
import { useMenu } from "./MenuProvider";

export function MenuSection() {
  const { t, nameOf } = useLang();
  const menu = useMenu();
  const [selected, setSelected] = useState("");
  const [query, setQuery] = useState("");
  const sectionRef = useRef<HTMLElement>(null);

  const visible = categories.filter((c) => menu.some((item) => item.category === c.id));
  const groups = visible
    .filter((category) => !selected || category.id === selected)
    .map((category) => ({
      category,
      items: menu.filter(
        (item) => item.category === category.id && matchesSearch(item, category, query),
      ),
    }))
    .filter((group) => group.items.length > 0);
  const found = groups.reduce((sum, group) => sum + group.items.length, 0);

  function choose(id: string, button: HTMLButtonElement) {
    setSelected(id);
    setQuery("");
    const strip = button.parentElement;
    strip?.scrollTo({ left: button.offsetLeft - (strip.clientWidth - button.clientWidth) / 2 });
    // Only move the page when the start of the list is hidden.
    const section = sectionRef.current;
    if (section && section.getBoundingClientRect().top < 0) section.scrollIntoView();
  }

  return (
    <section ref={sectionRef} id="menu" aria-label={t.menu} className="scroll-mt-14">
      <div className="sticky top-14 z-25 bg-forest-deep">
        <div
          role="group"
          aria-label={t.categories}
          className="shell no-scrollbar relative flex gap-6 overflow-x-auto border-b border-amber/25 md:justify-center md:gap-10"
        >
          {[{ id: "", name: t.all }, ...visible].map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={selected === category.id}
              onClick={(event) => choose(category.id, event.currentTarget)}
              className={cn(
                "name min-h-13 shrink-0 border-b-2 font-display text-lg transition-colors md:text-xl",
                selected === category.id
                  ? "border-amber text-amber"
                  : "border-transparent text-cream/80 hover:text-cream",
              )}
            >
              {nameOf(category)}
            </button>
          ))}
        </div>
      </div>

      <div className="shell min-h-[60svh] pb-16 md:pb-28">
        <div className="relative mx-auto mt-6 max-w-md">
          <Search size={18} aria-hidden className="absolute top-1/2 left-4 -translate-y-1/2 text-amber" />
          <input
            type="text"
            inputMode="search"
            enterKeyHint="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelected("");
            }}
            placeholder={t.search}
            aria-label={t.search}
            className="h-12 w-full rounded-full border border-amber/45 bg-transparent pr-12 pl-11 text-base placeholder:text-cream/70"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={t.clearSearch}
              className="absolute top-0.5 right-1 grid size-11 place-items-center"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <p className="sr-only" role="status">
          {t.shown(found)}
        </p>
        {found === 0 ? (
          <div className="py-14 text-center">
            <p className="font-display text-2xl">{t.noMatch}</p>
            <button type="button" className="btn btn-ember mt-6 rounded-full" onClick={() => setQuery("")}>
              {t.fullMenu}
            </button>
          </div>
        ) : (
          groups.map(({ category, items }) => (
            <section key={category.id} aria-labelledby={`heading-${category.id}`} className="pt-10 md:pt-20">
              <h2
                id={`heading-${category.id}`}
                className="flex items-center gap-4 text-4xl text-amber before:h-px before:flex-1 before:bg-amber/35 after:h-px after:flex-1 after:bg-amber/35 md:text-6xl"
              >
                {nameOf(category)}
              </h2>
              <ul
                className={cn(
                  "mt-7 grid grid-cols-2 gap-x-4 gap-y-9 md:mt-12 md:gap-x-10 md:gap-y-14",
                  items.length === 2 ? "md:mx-auto md:max-w-3xl" : "md:grid-cols-3",
                )}
              >
                {items.map((item, index) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    wide={index === 0 && items.length % 2 === 1}
                    alone={items.length === 1}
                  />
                ))}
              </ul>
            </section>
          ))
        )}
      </div>
    </section>
  );
}
