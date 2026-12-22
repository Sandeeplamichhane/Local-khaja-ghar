import { cn, formatPrice, hasPrice } from "@/lib/utils";
import type { MenuItem } from "@/types/menu";

/** Shows nothing until a price is set. */
export function Price({ item, className }: { item: MenuItem; className?: string }) {
  if (!item.available) {
    return <p className={cn("text-sm font-semibold text-ember", className)}>Unavailable</p>;
  }
  if (!hasPrice(item)) return null;
  return (
    <p className={cn("text-lg font-bold text-forest tabular-nums", className)}>
      {formatPrice(item.price)}
    </p>
  );
}
