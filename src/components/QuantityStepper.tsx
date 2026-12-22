import { Minus, Plus } from "lucide-react";
import { MAX_QUANTITY, setQuantity } from "@/lib/cart";
import { useLang } from "@/lib/i18n";

/** Gold pill with minus and plus. */
export function QuantityStepper({ id, name, quantity }: { id: string; name: string; quantity: number }) {
  const { t } = useLang();
  const button = "grid size-11 place-items-center disabled:opacity-35";
  return (
    <div className="stepper inline-flex shrink-0 items-center rounded-full bg-amber text-forest-deep">
      <button
        type="button"
        className={button}
        onClick={() => setQuantity(id, quantity - 1)}
        aria-label={quantity === 1 ? t.remove(name) : t.less(name)}
      >
        <Minus size={17} strokeWidth={2.5} />
      </button>
      <span key={quantity} className="bump min-w-5 text-center font-bold tabular-nums" aria-live="polite">
        {t.number(quantity)}
      </span>
      <button
        type="button"
        className={button}
        onClick={() => setQuantity(id, quantity + 1)}
        disabled={quantity >= MAX_QUANTITY}
        aria-label={t.more(name)}
      >
        <Plus size={17} strokeWidth={2.5} />
      </button>
    </div>
  );
}
