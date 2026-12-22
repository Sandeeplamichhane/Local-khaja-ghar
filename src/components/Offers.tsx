import type { Offer } from "@/types/menu";
import { cn, offerItemId } from "@/lib/utils";
import { FoodImage } from "./FoodImage";
import { OrderControl } from "./OrderControl";

const formatDay = (day: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", timeZone: "UTC" }).format(
    new Date(`${day}T00:00:00Z`),
  );

/** Hidden until the owner posts an offer. */
export function Offers({ offers }: { offers: Offer[] }) {
  if (offers.length === 0) return null;
  return (
    <section aria-label="Offers" className="bg-forest text-cream">
      <ul className="shell no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto py-5 md:py-8">
        {offers.map((offer) => (
          <li
            key={offer.id}
            className={cn(
              "flex shrink-0 snap-center gap-4 md:gap-7",
              offers.length > 1 ? "w-[88%] md:w-[calc(50%-0.5rem)]" : "w-full",
            )}
          >
            {offer.photo && (
              <FoodImage
                photo={{ src: offer.photo, alt: offer.title }}
                sizes="(min-width: 768px) 13rem, 8rem"
                className="size-32 shrink-0 rounded-md md:size-52"
              />
            )}
            <div className="flex min-w-0 flex-col items-start justify-center">
              <h2 className="text-2xl leading-tight break-words md:text-4xl">{offer.title}</h2>
              {offer.details && (
                <p className="mt-1.5 break-words whitespace-pre-line md:text-lg">{offer.details}</p>
              )}
              {offer.until && (
                <p className="mt-1 text-sm font-bold text-amber">Until {formatDay(offer.until)}</p>
              )}
              <div className="mt-3">
                <OrderControl item={{ id: offerItemId(offer), name: offer.title, available: true }} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
