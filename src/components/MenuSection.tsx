"use client";

import { Search, X } from "lucide-react";
import { useRef, useState, useSyncExternalStore } from "react";
import { publishedMenu, visibleCategories } from "@/data/menu";
import { matchesSearch } from "@/lib/utils";
import { CategoryFilter } from "./CategoryFilter";
import { MenuCard } from "./MenuCard";
import { Tapari } from "./Tapari";

// The chosen category lives in the address (/menu#momo) so it can be shared.
function subscribe(listener: () => void) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}
const readHash = () => window.location.hash.slice(1);

export function MenuSection() {
  const hash = useSyncExternalStore(subscribe, readHash, () => "");
  const [query, setQuery] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const selected = visibleCategories.some((c) => c.id === hash) ? hash : "";

  function select(id: string) {
    window.history.replaceState(window.history.state, "", id ? `#${id}` : window.location.pathname);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    // When far down the list, bring the start of the new results into view.
    const list = listRef.current;
    if (list && list.getBoundingClientRect().top < 0) list.scrollIntoView();
  }

  const groups = visibleCategories
    .filter((category) => !selected || category.id === selected)
    .map((category) => ({
      category,
      items: publishedMenu.filter(
        (item) => item.category === category.id && matchesSearch(item, category.name, query),
      ),
    }))
    .filter((group) => group.items.length > 0);
  const found = groups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <>
      <div className="relative overflow-hidden bg-forest pt-28 pb-10 text-cream md:pt-36 md:pb-14">
        <Tapari className="turn absolute -top-24 -right-32 w-96 text-amber/30 md:-top-40 md:right-0 md:w-[34rem]" />
        <div className="shell relative flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <h1 className="text-6xl leading-none md:text-8xl">Menu</h1>
          <div className="relative w-full md:max-w-sm">
            <Search size={20} aria-hidden className="absolute top-1/2 left-4 -translate-y-1/2 text-ash" />
            <input
              type="text"
              inputMode="search"
              enterKeyHint="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search for a dish"
              aria-label="Search the menu"
              className="h-13 w-full rounded-md bg-paper pr-12 pl-12 text-base text-charcoal placeholder:text-ash"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-1 grid size-11 -translate-y-1/2 place-items-center text-ash"
              >
                <X size={20} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="sticky top-16 z-20 border-b border-line bg-paper/95 backdrop-blur-sm">
        <div className="shell">
          <CategoryFilter categories={visibleCategories} selected={selected} onSelect={select} />
        </div>
      </div>

      <div ref={listRef} className="shell scroll-mt-32 py-10 md:py-16">
        <p className="sr-only" role="status">
          {found} {found === 1 ? "dish" : "dishes"} shown
        </p>
        {groups.length === 0 ? (
          <div className="py-12 text-center">
            <p className="font-display text-3xl text-forest">No dish matches your search</p>
            <button
              type="button"
              className="btn btn-ember mt-6"
              onClick={() => {
                setQuery("");
                select("");
              }}
            >
              Show the full menu
            </button>
          </div>
        ) : (
          <div className="space-y-14 md:space-y-20">
            {groups.map(({ category, items }) => (
              <section key={category.id} aria-labelledby={`heading-${category.id}`}>
                <h2 id={`heading-${category.id}`} className="mb-5 text-4xl text-forest md:mb-7 md:text-5xl">
                  {category.name}
                </h2>
                <ul className="grid gap-5 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-11 lg:grid-cols-3">
                  {items.map((item) => (
                    <MenuCard key={item.id} item={item} wide={items.length === 1} />
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
