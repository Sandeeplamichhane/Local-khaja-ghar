"use client";

import { Search, X } from "lucide-react";
import { useRef, useState } from "react";
import { categories } from "@/data/menu";
import { cn, matchesSearch } from "@/lib/utils";
import { MenuCard } from "./MenuCard";
import { useMenu } from "./MenuProvider";

export function MenuSection() {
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
        (item) => item.category === category.id && matchesSearch(item, category.name, query),
      ),
    }))
    .filter((group) => group.items.length > 0);
  const found = groups.reduce((sum, group) => sum + group.items.length, 0);

  function showFromTop() {
    const section = sectionRef.current;
    if (section && section.getBoundingClientRect().top < 0) section.scrollIntoView();
  }

  return (
    <section ref={sectionRef} id="menu" aria-label="Menu" className="scroll-mt-16">
      <div className="sticky top-16 z-20 border-b border-line bg-paper">
        <div className="shell flex flex-col gap-1.5 py-2.5 md:flex-row-reverse md:items-center md:justify-between md:gap-6">
          <div className="relative md:w-72">
            <Search size={18} aria-hidden className="absolute top-1/2 left-3.5 -translate-y-1/2 text-ash" />
            <input
              type="text"
              inputMode="search"
              enterKeyHint="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setSelected("");
                showFromTop();
              }}
              placeholder="Search for a dish"
              aria-label="Search the menu"
              className="h-11 w-full rounded-md border border-line bg-white pr-11 pl-10 text-base placeholder:text-ash"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-0 right-0 grid size-11 place-items-center text-ash"
              >
                <X size={18} />
              </button>
            )}
          </div>
          <div role="group" aria-label="Menu categories" className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 py-1 md:mx-0 md:px-1">
            {[{ id: "", name: "All" }, ...visible].map((category) => (
              <button
                key={category.id}
                type="button"
                aria-pressed={selected === category.id}
                onClick={(event) => {
                  setSelected(category.id);
                  setQuery("");
                  // Only move the page when the start of the list is hidden.
                  const button = event.currentTarget;
                  button.parentElement?.scrollTo({
                    left: button.offsetLeft - button.parentElement.clientWidth / 2,
                  });
                  showFromTop();
                }}
                className={cn(
                  "min-h-11 shrink-0 rounded-md px-3.5 font-bold transition-colors",
                  selected === category.id ? "bg-forest text-white" : "text-forest hover:bg-forest/10",
                )}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="shell min-h-[60svh] pt-5 pb-12 md:pt-9 md:pb-20">
        <p className="sr-only" role="status">
          {found} {found === 1 ? "dish" : "dishes"} shown
        </p>
        {found === 0 ? (
          <div className="py-10 text-center">
            <p className="font-display text-2xl text-forest">No dish matches your search</p>
            <button type="button" className="btn btn-ember mt-5" onClick={() => setQuery("")}>
              Show the full menu
            </button>
          </div>
        ) : (
          <div className={cn("space-y-7", groups.length > 1 ? "md:columns-2 md:gap-14 md:space-y-10" : "md:space-y-0")}>
            {groups.map(({ category, items }) => (
              <section key={category.id} aria-labelledby={`heading-${category.id}`} className="break-inside-avoid">
                <h2 id={`heading-${category.id}`} className="text-[1.75rem] leading-tight text-forest md:text-4xl">
                  {category.name}
                </h2>
                <ul className={cn(groups.length === 1 && "md:grid md:grid-cols-2 md:gap-x-14")}>
                  {items.map((item) => (
                    <MenuCard key={item.id} item={item} />
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
