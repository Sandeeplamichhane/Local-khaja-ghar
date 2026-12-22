import Link from "next/link";
import { visibleCategories } from "@/data/menu";

export function CategoryIndex() {
  return (
    <nav aria-label="Browse the menu" className="bg-forest py-14 md:py-24">
      <ul className="shell flex flex-wrap gap-x-7 gap-y-1 md:gap-x-14 md:gap-y-3">
        {visibleCategories.map((category) => (
          <li key={category.id}>
            <Link
              href={`/menu#${category.id}`}
              className="block py-1 font-display text-[clamp(2.5rem,7.6vw,6.25rem)] leading-[1.1] text-cream decoration-amber decoration-2 underline-offset-[0.14em] transition-colors hover:text-amber hover:underline"
            >
              {category.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
