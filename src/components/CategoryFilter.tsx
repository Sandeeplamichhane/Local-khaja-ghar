import { cn } from "@/lib/utils";
import type { Category } from "@/types/menu";

interface CategoryFilterProps {
  categories: Category[];
  selected: string;
  onSelect: (id: string) => void;
}

export function CategoryFilter({ categories, selected, onSelect }: CategoryFilterProps) {
  return (
    <div
      role="group"
      aria-label="Menu categories"
      className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 py-1.5 md:mx-0 md:px-1"
    >
      {[{ id: "", name: "All" }, ...categories].map((category) => {
        const active = selected === category.id;
        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={active}
            onClick={(event) => {
              onSelect(category.id);
              event.currentTarget.scrollIntoView({ inline: "center", block: "nearest" });
            }}
            className={cn(
              "min-h-11 shrink-0 rounded-md px-4 text-[0.95rem] font-bold transition-colors",
              active ? "bg-forest text-white" : "text-forest hover:bg-forest/10",
            )}
          >
            {category.name}
          </button>
        );
      })}
    </div>
  );
}
