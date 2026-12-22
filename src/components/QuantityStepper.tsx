import { Minus, Plus, Trash2 } from "lucide-react";
import { MAX_QUANTITY, setQuantity } from "@/lib/cart";

export function QuantityStepper({ id, name, quantity }: { id: string; name: string; quantity: number }) {
  const button =
    "grid size-11 place-items-center rounded-[5px] text-forest transition-colors hover:bg-forest hover:text-white disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-forest";
  return (
    <div className="inline-flex shrink-0 items-center rounded-md border border-forest/45 bg-white">
      <button
        type="button"
        className={button}
        onClick={() => setQuantity(id, quantity - 1)}
        aria-label={quantity === 1 ? `Remove ${name}` : `One less ${name}`}
      >
        {quantity === 1 ? <Trash2 size={16} /> : <Minus size={16} />}
      </button>
      <span className="min-w-7 text-center font-bold text-charcoal tabular-nums" aria-live="polite">
        <span className="sr-only">{name} quantity </span>
        {quantity}
      </span>
      <button
        type="button"
        className={button}
        onClick={() => setQuantity(id, quantity + 1)}
        disabled={quantity >= MAX_QUANTITY}
        aria-label={`One more ${name}`}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
