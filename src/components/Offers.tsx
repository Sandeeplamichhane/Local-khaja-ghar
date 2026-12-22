"use client";

import { useLang } from "@/lib/i18n";
import { cn, offerItemId } from "@/lib/utils";
import type { Offer } from "@/types/menu";
import { FoodImage } from "./FoodImage";
import { OrderControl } from "./OrderControl";

/** Hidden until the owner posts an offer. */
export function Offers({ offers }: { offers: Offer[] }) {
  const { t } = useLang();
  if (offers.length === 0) return null;
  return (
    <section aria-label={t.offers} className="pb-6 md:pb-12">
      <ul className="shell no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto">
        {offers.map((offer) => (
          <li
            key={offer.id}
            className={cn(
              "relative flex shrink-0 snap-center items-center gap-4 rounded-xl border border-amber/60 bg-forest p-4 md:gap-9 md:p-6",
              offers.length > 1 ? "w-[90%] md:w-[calc(50%-0.5rem)]" : "w-full md:mx-auto md:max-w-3xl",
            )}
          >
            {offer.photo && (
              <FoodImage
                photo={{ src: offer.photo, alt: offer.title }}
                sizes="(min-width: 768px) 15rem, 8rem"
                className="arch mount aspect-[4/5] w-28 shrink-0 md:w-52"
              />
            )}
            <div className="min-w-0">
              <h2 className="text-2xl leading-tight break-words md:text-4xl">{offer.title}</h2>
              {offer.details && (
                <p className="mt-1 break-words whitespace-pre-line text-cream/85 md:text-lg">{offer.details}</p>
              )}
              {offer.until && <p className="mt-1 text-amber">{t.until(offer.until)}</p>}
              <div className="mt-3">
                <OrderControl id={offerItemId(offer)} name={offer.title} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
