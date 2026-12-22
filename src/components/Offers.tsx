import type { Offer } from "@/types/menu";
import { cn } from "@/lib/utils";
import { offerUrl } from "@/lib/whatsapp";
import { FoodImage } from "./FoodImage";

const formatDay = (day: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", timeZone: "UTC" }).format(
    new Date(`${day}T00:00:00Z`),
  );

/** Hidden until the owner posts an offer. */
export function Offers({ offers }: { offers: Offer[] }) {
  if (offers.length === 0) return null;
  return (
    <section aria-label="Offers" className="bg-ember text-white">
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
                sizes="(min-width: 768px) 16rem, 8rem"
                className="size-32 shrink-0 rounded-md md:size-52"
              />
            )}
            <div className="flex min-w-0 flex-col items-start justify-center">
              <h2 className="text-2xl leading-tight break-words md:text-4xl">{offer.title}</h2>
              {offer.details && (
                <p className="mt-1.5 break-words whitespace-pre-line md:text-lg">{offer.details}</p>
              )}
              {offer.until && <p className="mt-1 text-sm font-bold">Until {formatDay(offer.until)}</p>}
              <a
                href={offerUrl(offer.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-11 items-center rounded-md bg-white px-5 font-bold text-ember-deep hover:bg-cream"
              >
                Get this offer
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
